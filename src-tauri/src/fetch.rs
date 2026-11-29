//! Téléchargement d'un fichier de questionnaires (`.qcm` ou GIFT) dont l'adresse a été collée dans
//! Administration › Importer.
//!
//! La requête part du code Rust, comme pour les mises à jour : l'interface web n'a toujours besoin
//! d'aucune connexion sortante (CSP inchangée) et l'application ne se connecte que sur demande.
//!
//! Adresses acceptées : `https://` partout ; `http://` seulement sur le réseau local (localhost,
//! adresses privées 10/8, 172.16/12, 192.168/16, lien local, IPv6 locales), qu'on désigne le serveur
//! par son adresse IP ou par un nom résolu vers une adresse locale. Les redirections sont suivies
//! une à une (5 au plus) et chaque étape est contrôlée : un `https://` ne peut pas rediriger vers
//! un `http://` public. Taille plafonnée, délai de 60 s.
//!
//! Les erreurs sont des codes (`invalid`, `scheme`, `local_only`, `status:404`, `network`,
//! `too_big`, `redirects`) traduits par l'interface.

use std::io::Read;
use std::net::{IpAddr, ToSocketAddrs};
use std::time::Duration;
use tauri::Url;

/// Taille maximale téléchargée (le paquet est ensuite contrôlé décompressé, 200 Mo au plus).
pub const MAX_PACKAGE: u64 = 64 * 1024 * 1024;
const MAX_REDIRECTS: usize = 5;

/// Adresse collée par l'utilisateur : `http` ou `https`, sans identifiants ; le fragment est ignoré.
pub fn package_url(input: &str) -> Result<Url, String> {
    let mut url = Url::parse(input.trim()).map_err(|_| "invalid".to_string())?;
    if !url.username().is_empty() || url.password().is_some() || url.host_str().is_none() {
        return Err("invalid".into());
    }
    url.set_fragment(None);
    match url.scheme() {
        "https" | "http" => Ok(url),
        _ => Err("scheme".into()),
    }
}

/// Adresse du réseau local : bouclage, privée, lien local (IPv4 ou IPv6).
pub fn is_local_ip(ip: IpAddr) -> bool {
    match ip {
        IpAddr::V4(v4) => v4.is_loopback() || v4.is_private() || v4.is_link_local(),
        IpAddr::V6(v6) => {
            let first = v6.segments()[0];
            v6.is_loopback()
                || (first & 0xfe00) == 0xfc00 // adresses locales uniques fc00::/7
                || (first & 0xffc0) == 0xfe80 // lien local fe80::/10
                || v6.to_ipv4_mapped().is_some_and(|v4| is_local_ip(IpAddr::V4(v4)))
        }
    }
}

/// `https://` toujours ; `http://` seulement si le serveur est sur le réseau local. Pour un nom,
/// toutes les adresses obtenues par `resolve` doivent être locales.
fn allowed(url: &Url, resolve: impl Fn(&str, u16) -> Vec<IpAddr>) -> Result<(), String> {
    match url.scheme() {
        "https" => return Ok(()),
        "http" => {}
        _ => return Err("scheme".into()),
    }
    let host = url.host_str().unwrap_or_default();
    let literal = host.trim_start_matches('[').trim_end_matches(']');
    let local = if let Ok(ip) = literal.parse::<IpAddr>() {
        is_local_ip(ip)
    } else if host.eq_ignore_ascii_case("localhost") {
        true
    } else {
        let ips = resolve(host, url.port_or_known_default().unwrap_or(80));
        !ips.is_empty() && ips.into_iter().all(is_local_ip)
    };
    if local {
        Ok(())
    } else {
        Err("local_only".into())
    }
}

fn system_resolve(host: &str, port: u16) -> Vec<IpAddr> {
    (host, port)
        .to_socket_addrs()
        .map(|it| it.map(|a| a.ip()).collect())
        .unwrap_or_default()
}

fn download(mut url: Url) -> Result<Vec<u8>, String> {
    let agent = ureq::AgentBuilder::new()
        .timeout(Duration::from_secs(60))
        .redirects(0)
        .user_agent(concat!("Abbon/", env!("CARGO_PKG_VERSION")))
        .build();
    for _ in 0..=MAX_REDIRECTS {
        allowed(&url, system_resolve)?;
        let resp = match agent.get(url.as_str()).call() {
            Ok(r) => r,
            Err(ureq::Error::Status(code, _)) => return Err(format!("status:{code}")),
            Err(_) => return Err("network".into()),
        };
        if (300..400).contains(&resp.status()) {
            let next = resp
                .header("location")
                .ok_or_else(|| format!("status:{}", resp.status()))?;
            url = url.join(next).map_err(|_| "invalid".to_string())?;
            url.set_fragment(None);
            continue;
        }
        if resp
            .header("content-length")
            .and_then(|l| l.parse::<u64>().ok())
            .is_some_and(|l| l > MAX_PACKAGE)
        {
            return Err("too_big".into());
        }
        let mut body = Vec::new();
        resp.into_reader()
            .take(MAX_PACKAGE + 1)
            .read_to_end(&mut body)
            .map_err(|_| "network".to_string())?;
        if body.len() as u64 > MAX_PACKAGE {
            return Err("too_big".into());
        }
        return Ok(body);
    }
    Err("redirects".into())
}

/// Télécharge le fichier ; les octets reviennent tels quels (sans passer par du JSON).
#[tauri::command]
pub async fn fetch_package(url: String) -> Result<tauri::ipc::Response, String> {
    let start = package_url(&url)?;
    let bytes = tauri::async_runtime::spawn_blocking(move || download(start))
        .await
        .map_err(|_| "network".to_string())??;
    Ok(tauri::ipc::Response::new(bytes))
}

#[cfg(test)]
mod tests {
    use super::*;

    fn no_dns(_: &str, _: u16) -> Vec<IpAddr> {
        vec![]
    }

    #[test]
    fn parses_pasted_addresses() {
        assert_eq!(
            package_url("  https://exemple.fr/a/b.qcm#x ")
                .unwrap()
                .as_str(),
            "https://exemple.fr/a/b.qcm"
        );
        assert!(package_url("https://exemple.fr/f.qcm?jeton=1").is_ok());
        assert_eq!(package_url("ftp://exemple.fr/b.qcm").unwrap_err(), "scheme");
        assert_eq!(package_url("file:///tmp/b.qcm").unwrap_err(), "invalid");
        assert_eq!(
            package_url("https://moi:secret@exemple.fr/b.qcm").unwrap_err(),
            "invalid"
        );
        assert_eq!(package_url("pas une adresse").unwrap_err(), "invalid");
    }

    #[test]
    fn https_everywhere_http_only_on_local_network() {
        let ok = |s: &str| allowed(&package_url(s).unwrap(), no_dns);
        assert!(ok("https://fhoudebert.github.io/abbon/x.qcm").is_ok());
        for local in [
            "http://localhost:8080/x.qcm",
            "http://127.0.0.1/x.qcm",
            "http://10.1.2.3/x.qcm",
            "http://172.16.0.5/x.qcm",
            "http://192.168.1.20/qcm/x.qcm",
            "http://169.254.10.1/x.qcm",
            "http://[::1]/x.qcm",
            "http://[fd12:3456::1]/x.qcm",
            "http://[fe80::1]/x.qcm",
        ] {
            assert!(ok(local).is_ok(), "{local}");
        }
        for public in [
            "http://8.8.8.8/x.qcm",
            "http://172.32.0.1/x.qcm",
            "http://[2001:db8::1]/x.qcm",
            "http://exemple.fr/x.qcm",
        ] {
            assert_eq!(ok(public).unwrap_err(), "local_only", "{public}");
        }
    }

    #[test]
    fn http_names_must_resolve_to_local_addresses_only() {
        let url = package_url("http://serveur.lycee/x.qcm").unwrap();
        let local = |_: &str, _: u16| vec!["192.168.0.10".parse().unwrap()];
        let mixed = |_: &str, _: u16| {
            vec![
                "192.168.0.10".parse().unwrap(),
                "93.184.216.34".parse().unwrap(),
            ]
        };
        assert!(allowed(&url, local).is_ok());
        assert_eq!(allowed(&url, mixed).unwrap_err(), "local_only");
        assert_eq!(allowed(&url, no_dns).unwrap_err(), "local_only");
    }

    /// Petit serveur HTTP local : répond une fois par réponse fournie, dans l'ordre.
    fn serve(responses: Vec<String>) -> String {
        use std::io::Write;
        let listener = std::net::TcpListener::bind("127.0.0.1:0").unwrap();
        let addr = listener.local_addr().unwrap();
        std::thread::spawn(move || {
            for r in responses {
                let (mut stream, _) = listener.accept().unwrap();
                let mut buf = [0u8; 2048];
                let _ = stream.read(&mut buf);
                stream.write_all(r.as_bytes()).unwrap();
            }
        });
        format!("http://{addr}")
    }

    #[test]
    fn downloads_and_follows_local_redirects() {
        let base = serve(vec![
            "HTTP/1.1 302 Found\r\nLocation: /b.qcm\r\nContent-Length: 0\r\n\r\n".into(),
            "HTTP/1.1 200 OK\r\nContent-Length: 4\r\n\r\nPK\x03\x04".into(),
        ]);
        let bytes = download(package_url(&format!("{base}/a.qcm")).unwrap()).unwrap();
        assert_eq!(bytes, b"PK\x03\x04");
    }

    #[test]
    fn refuses_redirect_to_public_http_and_reports_status() {
        let base = serve(vec![
            "HTTP/1.1 301 Moved\r\nLocation: http://8.8.8.8/x.qcm\r\nContent-Length: 0\r\n\r\n"
                .into(),
        ]);
        assert_eq!(
            download(package_url(&format!("{base}/a.qcm")).unwrap()).unwrap_err(),
            "local_only"
        );
        let base = serve(vec![
            "HTTP/1.1 404 Not Found\r\nContent-Length: 0\r\n\r\n".into(),
        ]);
        assert_eq!(
            download(package_url(&format!("{base}/a.qcm")).unwrap()).unwrap_err(),
            "status:404"
        );
    }

    #[test]
    fn refuses_announced_oversized_files() {
        let base = serve(vec![format!(
            "HTTP/1.1 200 OK\r\nContent-Length: {}\r\n\r\n",
            MAX_PACKAGE + 1
        )]);
        assert_eq!(
            download(package_url(&format!("{base}/a.qcm")).unwrap()).unwrap_err(),
            "too_big"
        );
    }
}

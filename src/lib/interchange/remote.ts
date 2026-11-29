/**
 * Import par adresse (Administration › Importer) : l'utilisateur colle l'adresse d'un fichier `.qcm` ou
 * GIFT. Le téléchargement se fait côté Rust (commande `fetch_package`, src-tauri/src/fetch.rs) : la CSP de
 * l'interface n'autorise aucune connexion sortante, et l'application ne se connecte que sur demande.
 * `https://` partout, `http://` sur le réseau local seulement ; 64 Mo au plus.
 */

/** Codes d'erreur renvoyés par la commande Rust (le statut HTTP est traité à part). */
export type RemoteErrorCode =
  | "invalid"
  | "scheme"
  | "local_only"
  | "network"
  | "too_big"
  | "redirects"
  | "status";

export class RemoteError extends Error {
  constructor(
    readonly code: RemoteErrorCode,
    readonly status?: number,
  ) {
    super(status ? `${code}:${status}` : code);
  }
}

/**
 * Corrige les adresses de page GitHub, erreur de copier-coller la plus fréquente :
 * `https://github.com/o/d/blob/branche/chemin` (ou `/raw/`) → `https://raw.githubusercontent.com/o/d/branche/chemin`.
 * Les autres adresses sont seulement débarrassées des espaces.
 */
export function normalizePackageUrl(input: string): string {
  const s = input.trim();
  const m =
    /^https:\/\/github\.com\/([^/]+)\/([^/]+)\/(?:blob|raw)\/(.+)$/i.exec(s);
  if (!m) return s;
  const path = m[3].replace(/[?#].*$/, "");
  return `https://raw.githubusercontent.com/${m[1]}/${m[2]}/${path}`;
}

/** Nom du fichier, tiré du dernier segment de l'adresse (« fichier.qcm » à défaut). */
export function fileNameFromUrl(url: string): string {
  try {
    const last = new URL(url).pathname.split("/").filter(Boolean).pop();
    return last ? decodeURIComponent(last) : "fichier.qcm";
  } catch {
    return "fichier.qcm";
  }
}

/** Erreur de la commande Rust → `RemoteError`. */
export function remoteError(raw: unknown): RemoteError {
  const s = String(raw);
  const status = /^status:(\d{3})$/.exec(s);
  if (status) return new RemoteError("status", Number(status[1]));
  const known: RemoteErrorCode[] = [
    "invalid",
    "scheme",
    "local_only",
    "network",
    "too_big",
    "redirects",
  ];
  return new RemoteError(
    known.includes(s as RemoteErrorCode) ? (s as RemoteErrorCode) : "network",
  );
}

/** Télécharge le fichier (application de bureau ou mobile seulement). */
export async function fetchPackage(url: string): Promise<Uint8Array> {
  const { invoke } = await import("@tauri-apps/api/core");
  try {
    const data = await invoke<ArrayBuffer | number[]>("fetch_package", { url });
    return data instanceof ArrayBuffer
      ? new Uint8Array(data)
      : Uint8Array.from(data);
  } catch (e) {
    throw remoteError(e);
  }
}

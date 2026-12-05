## Trois certifications, trois styles

| | LPIC-1 | CompTIA Linux+ | RHCSA |
| --- | --- | --- | --- |
| Organisme | Linux Professional Institute | CompTIA | Red Hat |
| Format | 2 examens QCM | 1 examen, QCM et mises en situation | 1 examen entièrement pratique |
| Distributions | Debian et Red Hat | toutes | RHEL 10 |
| Validité | 5 ans | 3 ans | 3 ans |

## Linux+ (XK0-006)

- **Conteneurs** : image (modèle) et conteneur (instance) ; Podman sans démon, rootless ; `podman ps`, `pull`, `build`, `exec` ; volumes `-v`, ports `-p`.
- **Automatisation** : Git (`add`, `commit`, `push`, `pull`) ; Ansible par SSH, sans agent, playbooks YAML, idempotence ; secrets hors du dépôt.
- **Dépannage** : `systemd-analyze blame` ; charge moyenne comparée au nombre de cœurs ; `vmstat`, `iostat` ; OOM killer dans `dmesg`.

## RHCSA (EX200)

| Domaine | Gestes |
| --- | --- |
| SELinux | `getenforce`, `setenforce 0/1`, `/etc/selinux/config` ; `ls -Z`, `restorecon -Rv`, `semanage fcontext`, `semanage port -a -t`, `setsebool -P` |
| Pare-feu | `firewall-cmd --permanent --add-service=http`, `--add-port=8090/tcp`, `--reload`, `--list-all` |
| Stockage | `pvcreate` → `vgcreate` → `lvcreate` → `mkfs` ; `lvextend -r` ; `/etc/fstab` par UUID |
| Réseau | `nmcli con mod … ipv4.method manual`, `nmcli con up` |
| Démarrage | `rd.break`, `/sysroot`, `chroot`, `passwd`, `touch /.autorelabel` ; `systemctl enable --now` |
| Conteneurs | Quadlet : fichier `.container`, `daemon-reload`, `loginctl enable-linger` |
| Système | `tuned-adm`, `chrony.conf`, journal persistant `/var/log/journal`, ACL `setfacl` |

Règle d'or du RHCSA : tout doit survivre au redémarrage.

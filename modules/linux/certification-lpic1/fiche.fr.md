## L'examen LPIC-1

Certification du Linux Professional Institute (LPI), programme 5.0. Deux examens de 60 questions (QCM et saisies courtes), 90 minutes chacun : **101-500** (thèmes 101 à 104) et **102-500** (thèmes 105 à 110). Il faut réussir les deux pour obtenir la certification, valable cinq ans. Les questions couvrent Debian et Red Hat.

## Examen 101-500

| Thème | À retenir |
| --- | --- |
| 101 Architecture | `lspci`, `lsusb`, `lsmod`, `modprobe` ; `/proc`, `/sys`, `/dev`, udev ; BIOS/UEFI → GRUB → noyau + initramfs → systemd (PID 1) ; `dmesg`, `journalctl -k` ; cibles `multi-user` (3) et `graphical` (5), `systemctl set-default` / `isolate` ; `shutdown -h +10`, `wall` |
| 102 Installation, paquets | `/home`, `/var`, ESP, swap (`mkswap`, `swapon`), LVM ; `grub-mkconfig -o /boot/grub/grub.cfg` ; `ldd`, `ldconfig`, `LD_LIBRARY_PATH` ; `dpkg -i/-L/-S/-l`, `apt-cache search` ; `rpm -qf/-ql/-qi`, `dnf provides`, `zypper` ; conteneur, VM, `machine-id`, cloud-init |
| 103 Commandes | `export`, `PATH`, `env` ; `cut`, `sort`, `uniq`, `wc`, `tr`, `sed`, `nl`, `od` ; `tar czf/xzf/tzf` ; `> f 2>&1`, `tee`, `xargs` ; `nohup`, `tmux`, `screen` ; `kill` (TERM 15, KILL 9), `nice` -20 à 19, `renice` ; `grep -E`, `^ $ [ ] { }` ; vi : `i`, Échap, `:wq`, `:q!`, `dd`, `yy`, `p` |
| 104 Disques, fichiers | MBR (4 primaires, 2 Tio) et GPT ; `fdisk`, `gdisk`, `parted`, `mkfs.*` ; `e2fsck`, `tune2fs`, `xfs_repair` ; `/etc/fstab` (UUID, `blkid`, champs dump et ordre fsck), `mount`, `umount` ; `umask` 022 → 644 ; SUID 4000, SGID 2000, sticky 1000 ; liens physiques et symboliques ; FHS ; `find`, `locate`/`updatedb`, `whereis`, `which` |

## Examen 102-500

| Thème | À retenir |
| --- | --- |
| 105 Shell, scripts | `/etc/profile`, `~/.bash_profile` (connexion), `~/.bashrc` ; `source` ; fonctions ; `$0 $1 $# "$@" $? $$` ; `[ -f ]`, `-eq -gt`, `=` ; `for`, `while`, `case … esac`, `if … fi` ; `$(cmd)`, `$(( ))` ; `read -p` ; `#!/bin/bash`, `exit 1` |
| 106 Interfaces | X11 (serveur X, `DISPLAY`) et Wayland (compositeur, XWayland) ; GDM, SDDM, LightDM ; VNC, RDP ; accessibilité : Orca, loupe, touches rémanentes, BRLTTY |
| 107 Administration | `/etc/passwd`, `/etc/shadow`, `/etc/group` ; `useradd -m -G`, `usermod -aG`, `userdel -r`, `chage -d 0`, `id` ; cron (min h j m js), `at`, `atq`, timers ; `LANG`, `LC_ALL`, `locale`, `iconv` ; `timedatectl set-timezone`, `/etc/localtime` |
| 108 Services | `hwclock --systohc/--hctosys`, horloge matérielle en UTC ; chrony, NTP (UDP 123) ; rsyslog `catégorie.gravité destination`, `logger`, `logrotate`, `journalctl -u -p -b -f` ; MTA : Postfix, Exim, Sendmail, `/etc/aliases`, `newaliases`, `mailq` ; CUPS : `lp -d -n`, `lpq`, `lprm`, `lpstat`, port 631 |
| 109 Réseau | `/24` = 254 hôtes ; plages privées 10/8, 172.16/12, 192.168/16 ; IPv6 128 bits, `::1` ; ports 22, 25, 53, 80, 123, 443… ; `ip a`, `ip route`, `nmcli`, `hostnamectl` ; `ping`, `traceroute`, `ss -tulpn` ; `/etc/hosts`, `resolv.conf`, `nsswitch.conf`, `dig`, `host`, `getent` |
| 110 Sécurité | `find / -perm -4000` ; `visudo`, `sudo -l` ; `last`, `lastb`, `who`, `w` ; `ss`, `lsof -i`, `nmap` ; `ulimit`, `limits.conf` ; `/etc/nologin` ; `authorized_keys`, `known_hosts`, `ssh-agent`, `ssh -L` ; `gpg --encrypt/--sign/--verify` |

## Pour aller plus loin

**CompTIA Linux+** (XK0-006, depuis juillet 2025) : jusqu'à 90 questions, 90 minutes, réussite à 720/900 ; plus d'automatisation, de conteneurs et de dépannage. **RHCSA** (EX200, Red Hat, RHEL 10) : examen entièrement pratique, sur machine, centré sur RHEL (`dnf`, SELinux, `firewalld`, LVM, Podman).

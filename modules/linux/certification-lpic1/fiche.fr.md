## L'examen LPIC-1

Certification du Linux Professional Institute (LPI), programme 5.0. Deux examens de 60 questions (QCM et saisies courtes), 90 minutes chacun : **101-500** (thèmes 101 à 104) et **102-500** (thèmes 105 à 110). Il faut réussir les deux pour obtenir la certification, valable cinq ans. Les questions couvrent Debian et Red Hat.

## Examen 101-500

| Thème | À retenir |
| --- | --- |
| 101 Architecture | `lspci`, `lsusb`, `lsmod`, `modprobe` ; `/proc`, `/sys`, `/dev`, udev ; BIOS/UEFI → GRUB → noyau + initramfs → systemd (PID 1) ; `dmesg`, `journalctl -k` ; cibles `multi-user` (3) et `graphical` (5), `systemctl set-default` / `isolate` ; `shutdown -h +10`, `wall` |
| 102 Installation, paquets | `/home`, `/var`, ESP, swap (`mkswap`, `swapon`), LVM ; `grub-mkconfig -o /boot/grub/grub.cfg` ; `ldd`, `ldconfig`, `LD_LIBRARY_PATH` ; `dpkg -i/-L/-S/-l`, `apt-cache search` ; `rpm -qf/-ql/-qi`, `dnf provides`, `zypper` ; conteneur, VM, `machine-id`, cloud-init |
| 103 Commandes | `export`, `PATH`, `env` ; `cut`, `sort`, `uniq`, `wc`, `tr`, `sed`, `nl`, `od` ; `tar czf/xzf/tzf` ; `> f 2>&1`, `tee`, `xargs` ; `nohup`, `tmux`, `screen` ; `kill` (TERM 15, KILL 9), `nice` -20 à 19, `renice` ; `grep -E`, `^ $ [ ] { }` ; vi : `i`, Échap, `:wq`, `:q!`, `dd`, `yy`, `p` |
| 104 Disques, fichiers | MBR (4 primaires, 2 Tio) et GPT ; `fdisk`, `gdisk`, `parted`, `mkfs.*` ; `e2fsck`, `tune2fs`, `xfs_repair` ; `/etc/fstab` (UUID, `blkid`, champs dump et ordre fsck), `mount`, `umount` ; `umask` 022 → 644 ; SUID 4000, SGID 2000, sticky 1000 ; liens physiques et symboliques ; FHS ; `find`, `locate`/`updatedb`, `whereis`, `which` |

## Pour aller plus loin

**CompTIA Linux+** (XK0-006, depuis juillet 2025) : jusqu'à 90 questions, 90 minutes, réussite à 720/900 ; plus d'automatisation, de conteneurs et de dépannage. **RHCSA** (EX200, Red Hat, RHEL 10) : examen entièrement pratique, sur machine, centré sur RHEL (`dnf`, SELinux, `firewalld`, LVM, Podman).

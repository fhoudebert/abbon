## Raccourcis du terminal

| Touche | Effet |
| --- | --- |
| Tab, Tab Tab | compléter, lister les choix |
| Ctrl+R | chercher dans l'historique |
| `!!`, `sudo !!` | relancer la dernière commande (en administrateur) |
| Ctrl+Maj+C / V | copier / coller |
| Ctrl+C | interrompre |
| Ctrl+Z, `fg`, `bg` | suspendre, reprendre, passer en arrière-plan |
| `cd -` | revenir au dossier précédent |

## Commandes utiles

| Commande | Effet |
| --- | --- |
| `grep -ri mot dossier` | chercher du texte dans des fichiers |
| `find ~ -name "*.pdf"` | chercher des fichiers par nom |
| `less f`, `tail -f f` | lire page par page, suivre en direct |
| `journalctl -b -p err` | erreurs depuis le démarrage |
| `df -h`, `du -sh * \| sort -h` | place libre, place occupée |
| `free -h`, `htop` | mémoire, processus |
| `kill PID`, `kill -9 PID` | demander l'arrêt, forcer l'arrêt |
| `lsblk` | disques et partitions |
| `which`, `uname -r`, `/etc/os-release` | chemin d'une commande, noyau, distribution |

## Entretien

- **Debian, Ubuntu, Mint** : `sudo apt update && sudo apt upgrade`, puis `sudo apt autoremove`.
- **Arch et dérivées** : toujours `sudo pacman -Syu`, jamais de mise à jour partielle.
- **Timeshift** protège le système ; les données se sauvegardent à part (Déjà Dup, `rsync -a src/ dest/`). Règle 3-2-1.
- **Écran figé** : Ctrl+Alt+F3, connexion, `htop` ou `sudo reboot`.
- **SSH** : `ssh-keygen -t ed25519`, puis `ssh-copy-id utilisateur@serveur`.
- **AppImage** : `chmod +x appli.AppImage` puis lancer ; ni mises à jour système ni bac à sable.
- **Script** : `#!/bin/bash` en tête, `chmod +x`, lancer avec `./script.sh`.
- **cron** : minute, heure, jour, mois, jour de la semaine.

## Se repérer

| Chemin | Rôle |
| --- | --- |
| `/` | racine de toute l'arborescence |
| `/home/nom` (`~`) | dossier personnel |
| `/etc` | configuration du système |
| `.nom` | fichier caché (`ls -a`, Ctrl+H) |

## Commandes de base

| Commande | Effet |
| --- | --- |
| `ls -la` | lister, fichiers cachés et droits compris |
| `man cmd`, `cmd --help` | aide (quitter `man` avec `q`) |
| `chmod 755 f` | droits rwx (4+2+1) pour propriétaire, groupe, autres |
| `sudo cmd` | lancer en administrateur |
| `a \| b` | tube : la sortie de `a` entre dans `b` |
| `> f`, `>> f` | rediriger vers un fichier (écraser, ajouter) |
| `ps`, `top`, `kill` | voir et arrêter des processus |
| `sudo apt install p` | installer un paquet (Debian, Ubuntu, Mint) |
| `systemctl status s` | état d'un service (systemd) |

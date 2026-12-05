---
id: linuxplus-01
title: { fr: "CompTIA Linux+ : conteneurs, automatisation et dépannage" }
description: { fr: "Compléments pour l'examen XK0-006 : images et conteneurs, Podman et Docker, volumes ; Git ; Ansible et YAML ; secrets ; démarrage lent, charge et mémoire ; format de l'examen" }
level: expert
tags: [linux, "Linux+", conteneurs, automatisation]
---

## image-conteneur · single
Quelle est la différence entre une image et un conteneur ?

- [x] L'image est un modèle en lecture seule ; le conteneur est une instance en cours d'exécution créée à partir d'elle
- [ ] Le conteneur est le modèle en lecture seule ; l'image est la copie qui tourne en mémoire sur le serveur
- [ ] L'image contient un noyau Linux complet ; le conteneur contient seulement les données de l'utilisateur
- [ ] Ce sont deux noms du même objet : Docker dit « image », Podman dit « conteneur », sans autre différence

> On peut lancer plusieurs conteneurs à partir d'une même image ; chacun ajoute une couche modifiable, perdue à sa suppression. Les images viennent d'un registre (Docker Hub, Quay) et se construisent à partir d'un `Containerfile` ou `Dockerfile` (`FROM`, `RUN`, `COPY`, `CMD`).

## podman · single
Qu'est-ce qui distingue Podman de Docker ?

- [x] Il fonctionne sans démon central et peut tourner sans droits root (mode « rootless »)
- [ ] Il ne sait lancer que des machines virtuelles complètes, avec leur propre noyau
- [ ] Il utilise un format d'image incompatible avec celui de Docker et des registres
- [ ] Il est réservé à Windows, alors que Docker n'existe que pour les systèmes Linux

> Les commandes sont presque identiques (`podman run`, `podman ps`, `podman images`) ; les deux suivent le format OCI. Podman est l'outil par défaut de Red Hat. Le mode rootless réduit les risques : un conteneur compromis n'a que les droits de l'utilisateur qui l'a lancé.

## volume · single
Une base de données tourne dans un conteneur. Comment éviter de perdre ses données quand le conteneur est supprimé ?

- [x] Monter un volume ou un dossier de l'hôte, par exemple `-v donnees:/var/lib/mysql`
- [ ] Lancer le conteneur avec `--restart always`, qui sauvegarde ses données en continu
- [ ] Augmenter la mémoire du conteneur avec `--memory`, pour qu'il garde tout en RAM
- [ ] Rien : les données d'un conteneur sont toujours conservées après sa suppression

> Les volumes vivent hors du conteneur : on peut le recréer avec une nouvelle version de l'image sans perdre les données. `-p 8080:80` publie le port 80 du conteneur sur le port 8080 de l'hôte. Avec SELinux, l'option `:Z` donne le bon contexte au dossier monté.

## git · single
Quelle suite de commandes Git enregistre localement une modification du fichier `config.yml` ?

- [x] `git add config.yml` puis `git commit -m "Message"`
- [ ] `git commit config.yml` puis `git add -m "Message"`
- [ ] `git push config.yml` puis `git pull -m "Message"`
- [ ] `git clone config.yml` puis `git merge -m "Message"`

> `git status` montre l'état, `git diff` les changements, `git log` l'historique. `git push` envoie les commits vers le dépôt distant, `git pull` récupère ceux des autres. `git branch` et `git switch` gèrent les branches, `git merge` les fusionne. Un fichier `.gitignore` liste ce qu'il ne faut pas suivre.

## ansible · single
Quelle caractéristique d'Ansible est exacte ?

- [x] Il pilote les serveurs par SSH, sans agent à installer, avec des playbooks en YAML
- [ ] Il exige un agent sur chaque serveur, qui interroge le maître toutes les trente minutes
- [ ] Il remplace le noyau Linux par une version optimisée pour l'automatisation des tâches
- [ ] Il ne fonctionne que dans le cloud, par l'interface web d'un fournisseur commercial

> Un playbook décrit l'état voulu (paquet installé, service démarré) plutôt que les commandes à taper : relancé, il ne refait que ce qui manque. C'est l'idempotence. Puppet, Chef et SaltStack sont d'autres outils de gestion de configuration ; Terraform et OpenTofu décrivent l'infrastructure elle-même.

## yaml · single
Dans un fichier YAML, comme un playbook Ansible, qu'est-ce qui indique qu'un élément appartient à un autre ?

- [x] L'indentation par des espaces ; les tabulations sont interdites
- [ ] Les accolades `{ }`, obligatoires autour de chaque bloc
- [ ] Les points-virgules à la fin de chaque ligne du fichier
- [ ] Les numéros de ligne, écrits au début de chaque élément

> Une liste s'écrit avec des tirets `- élément`, un dictionnaire avec `clé: valeur`. Une seule erreur d'indentation change le sens du fichier ou le rend invalide : on vérifie avec un outil (`yamllint`, `ansible-playbook --syntax-check`). JSON est un autre format au programme.

## secrets · single
Un script d'automatisation a besoin d'un mot de passe de base de données. Quelle pratique est recommandée ?

- [x] Le garder hors du dépôt Git, dans un coffre de secrets ou une variable d'environnement protégée
- [ ] L'écrire en clair dans le script, pour que toute l'équipe le retrouve facilement dans Git
- [ ] Le coder en Base64 dans le script, ce qui suffit à le rendre illisible pour un attaquant
- [ ] Le mettre dans le nom du fichier, que les outils de recherche du dépôt ne lisent jamais

> Base64 est un encodage, pas un chiffrement. Outils : Ansible Vault, HashiCorp Vault ou OpenBao, secrets de Kubernetes ou de la plateforme d'intégration continue. Un secret publié par erreur dans Git reste dans l'historique : il faut le changer, pas seulement supprimer le fichier.

## demarrage-lent · single
Le serveur met longtemps à démarrer. Quelle commande montre quels services ont pris le plus de temps ?

- [x] `systemd-analyze blame`
- [ ] `systemctl list-jobs --slow`
- [ ] `journalctl --boot-time`
- [ ] `uptime --services`

> `systemd-analyze` seul donne la durée totale (micrologiciel, noyau, espace utilisateur) ; `systemd-analyze critical-chain` montre la chaîne de dépendances qui a retardé la cible finale. On peut ensuite désactiver ou retarder un service inutile.

## charge · single
`uptime` affiche `load average: 7.80, 4.10, 2.00` sur une machine à 4 cœurs. Comment l'interpréter ?

- [x] La charge monte : sur la dernière minute, il y a eu en moyenne près de deux fois plus de tâches prêtes que de cœurs
- [ ] La charge baisse : la machine utilisait 7,8 % de son processeur il y a quinze minutes, et 2 % maintenant
- [ ] La mémoire est pleine : 7,8 Go sont utilisés sur les 8 Go disponibles, il faut redémarrer le serveur
- [ ] Le disque est saturé : 7,8 opérations d'écriture par seconde, contre 2 en temps normal sur ce disque

> Les trois nombres sont les moyennes sur 1, 5 et 15 minutes du nombre de processus en cours d'exécution ou en attente (y compris d'entrées-sorties disque). On les compare au nombre de cœurs (`nproc`). `top`, `vmstat` et `iostat` disent ensuite si le goulot est le processeur, la mémoire ou le disque.

## oom · single
Un processus a disparu et le journal du noyau contient « Out of memory: Killed process ». Que s'est-il passé ?

- [x] Faute de mémoire, le noyau a tué un processus choisi par l'OOM killer pour sauver le système
- [ ] Un administrateur a tapé `kill -9` sur ce processus, ce que le noyau consigne de cette façon
- [ ] Le disque était plein : le processus n'a pas pu écrire et s'est arrêté de lui-même proprement
- [ ] Le processus a dépassé sa durée maximale d'exécution, fixée par défaut à vingt-quatre heures

> On le confirme avec `dmesg` ou `journalctl -k`. Pistes : trouver le programme gourmand, ajouter de la mémoire ou du swap, limiter la mémoire d'un service (`MemoryMax=` dans son unité systemd) ou d'un conteneur (`--memory`).

## examen · single
Quelle affirmation sur l'examen CompTIA Linux+ XK0-006, lancé en juillet 2025, est exacte ?

- [x] Un seul examen, jusqu'à 90 questions en 90 minutes, dont des mises en situation pratiques ; réussite à 720 sur 900
- [ ] Deux examens obligatoires de 60 questions, comme la LPIC-1, à passer dans un délai de cinq ans maximum
- [ ] Un examen entièrement pratique de quatre heures, sur une machine Red Hat Enterprise Linux réelle
- [ ] Un examen oral devant un jury, suivi d'un projet d'administration à rendre dans un délai d'un mois

> Linux+ couvre administration, services, sécurité, automatisation (scripts, Ansible, Git, conteneurs) et dépannage, sans privilégier une distribution. Ses questions « basées sur la performance » simulent un terminal ou une configuration. La certification se renouvelle tous les trois ans.

## conteneurs-cloze · cloze
Complétez.

= Pour lister les conteneurs en cours, on tape {`podman ps` ~`podman images` ~`podman pull`}. Pour télécharger une image depuis un registre, on tape {`podman pull` ~`podman push` ~`podman ps`}. Le fichier qui décrit la construction d'une image s'appelle {`Containerfile` ~`Makefile` ~`crontab`} (ou `Dockerfile`).

> `podman build -t nom .` construit une image ; `podman logs` affiche la sortie d'un conteneur ; `podman exec -it nom bash` ouvre un shell dedans. Kubernetes orchestre des conteneurs sur plusieurs machines, en groupes appelés pods.

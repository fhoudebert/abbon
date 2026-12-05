---
id: decouvrir-01
title: { fr: "Pourquoi passer à Linux ? Les questions qu'on se pose" }
description: { fr: "Logiciel libre, noyau et distribution, vieux PC et fin de Windows 10, essayer sans risque, double démarrage, logiciels, jeux, virus, mises à jour, aide, Linux chez les pros" }
level: bases
tags: [linux, débutant, FAQ]
---

## libre · single
Linux est un logiciel libre. Qu'est-ce que cela veut dire ?

- [x] Chacun peut l'utiliser, étudier son code, le modifier et le redistribuer : c'est une question de liberté, pas seulement de prix
- [ ] Il est gratuit pendant une période d'essai, puis il faut acheter une licence pour continuer à l'utiliser
- [ ] Il n'appartient à personne et n'a aucune règle : chacun peut le revendre sous son nom sans rien publier
- [ ] Il est financé par la publicité, affichée dans le menu et dans le navigateur, comme une application gratuite

> La plupart des distributions sont gratuites, mais « libre » renvoie aux quatre libertés du logiciel libre. La licence GNU GPL du noyau oblige ceux qui distribuent une version modifiée à en publier le code : ce qui est libre le reste. Des entreprises vivent de Linux en vendant du support et des services.

## noyau-distribution · single
Quand on parle de « Linux » pour un ordinateur de bureau, de quoi s'agit-il exactement ?

- [x] D'une distribution : le noyau Linux, assemblé avec des outils, un bureau et des logiciels
- [ ] D'un seul logiciel, vendu par une entreprise finlandaise, comme Windows l'est par Microsoft
- [ ] D'une version gratuite de macOS, adaptée aux PC par des passionnés et des étudiants
- [ ] D'un simple terminal, sans fenêtres ni souris, réservé aux programmeurs chevronnés

> Le noyau, créé par Linus Torvalds en 1991, gère le matériel, la mémoire et les programmes. Autour, il faut les outils du projet GNU, un environnement de bureau et des applications : une distribution (Linux Mint, Ubuntu, Fedora, Debian…) assemble et met à jour tout cela. Il en existe des centaines, mais quelques-unes suffisent pour débuter.

## vieux-pc · single
Votre PC fonctionne bien, mais Windows 11 refuse de s'y installer depuis la fin du support de Windows 10 (octobre 2025). Que peut apporter Linux ?

- [x] Un système à jour et sûr sur le même matériel : beaucoup de distributions tournent bien sur un PC de plus de dix ans
- [ ] Rien : Linux exige lui aussi un processeur récent et une puce TPM 2.0, comme Windows 11
- [ ] Une solution provisoire : Linux cesse aussi d'être mis à jour sur les PC de plus de cinq ans
- [ ] Il faut d'abord changer le disque dur, car Linux ne sait pas lire les disques formatés sous Windows

> Linux n'impose pas de puce TPM ni de génération de processeur. Avec un bureau léger comme Xfce (Linux Mint Xfce, MX Linux), même une machine modeste reste agréable ; un SSD à la place d'un vieux disque dur change tout. On évite ainsi de jeter un ordinateur qui marche.

## sans-risque · single
Peut-on essayer Linux sans rien installer ni toucher à Windows ?

- [x] Oui : on démarre l'ordinateur sur une clé USB « live », qui ne modifie pas le disque
- [ ] Non : il faut d'abord effacer le disque, car les deux systèmes ne peuvent pas cohabiter
- [ ] Oui, mais seulement en achetant une licence d'essai valable trente jours sur le site
- [ ] Non : Linux ne fonctionne que sur des ordinateurs vendus avec Linux déjà préinstallé

> On télécharge l'image de la distribution (un fichier ISO), on la copie sur une clé avec un outil comme Ventoy, Balena Etcher ou l'utilitaire de la distribution, puis on démarre dessus (touche F12, F2 ou Échap selon le PC). On teste le Wi-Fi, le son, l'écran : si tout marche, l'installation se lance depuis la même clé. On peut aussi essayer dans une machine virtuelle.

## double-demarrage · single
Je veux installer Linux mais garder Windows pour un logiciel. Est-ce possible ?

- [x] Oui : l'installateur partage le disque, et un menu au démarrage permet de choisir
- [ ] Non : installer Linux efface toujours Windows et tous ses fichiers, sans exception
- [ ] Oui, mais il faut deux ordinateurs reliés entre eux par un câble réseau dédié
- [ ] Oui, mais Windows ne pourra plus jamais recevoir ses mises à jour de sécurité

> La plupart des installateurs proposent « installer à côté de Windows ». Précautions : sauvegarder ses données avant, et désactiver le démarrage rapide de Windows, qui laisse le disque dans un état « en veille ». Une autre solution est de garder Windows dans une machine virtuelle, ou de dédier un second disque à Linux.

## logiciels · single
Comment installe-t-on un logiciel sur une distribution pour débutants, comme Linux Mint ?

- [x] Depuis la logithèque, sorte de magasin d'applications gratuit : on cherche et on clique
- [ ] En téléchargeant un fichier « setup.exe » sur le site de l'éditeur, comme sous Windows
- [ ] En tapant obligatoirement de longues commandes dans le terminal, seule méthode possible
- [ ] En copiant le logiciel depuis un CD, car Linux n'accède pas aux sites de téléchargement

> Les logiciels viennent des dépôts de la distribution, vérifiés et signés, et de Flathub (format Flatpak), qui propose des applications récentes pour toutes les distributions. On évite les fichiers téléchargés au hasard. Le terminal reste possible, souvent plus rapide, mais n'est pas obligatoire.

## equivalents · single
Je travaille avec Word, Photoshop et Outlook. Que trouverai-je sous Linux ?

- [x] Des équivalents libres : LibreOffice, Thunderbird ; GIMP, Krita, ou PhotoCraft, jeune et très actif, face à Photoshop
- [ ] Exactement les mêmes logiciels, car tous les programmes Windows fonctionnent tels quels sous Linux
- [ ] Rien d'équivalent : Linux ne sert ni à la bureautique, ni à la photo, ni au courrier électronique
- [ ] Les mêmes logiciels, mais seulement en anglais, sans mises à jour et dans des versions anciennes

> Photoshop n'existe pas sous Linux. PhotoCraft (suite ArtCraft, 2026) vise justement à le remplacer et ouvre les PSD ; encore en alpha, il progresse très vite. Avant de passer, on liste ses logiciels indispensables. Microsoft 365 marche dans le navigateur ; Firefox, VLC, Zoom ou Steam existent sous Linux. Sinon : Wine (ou Bottles), double démarrage, ou version web.

## jeux · single
Peut-on jouer sur Linux ?

- [x] Oui : grâce à Proton, intégré à Steam, la plupart des jeux Windows fonctionnent, sauf certains anti-triche
- [ ] Non : aucun jeu ne fonctionne sous Linux, en dehors des jeux d'échecs, de cartes et de réflexion
- [ ] Oui, mais seulement les jeux conçus spécialement pour Linux, qui restent extrêmement peu nombreux
- [ ] Oui, mais il faut racheter une seconde fois, en version Linux, chaque jeu déjà acheté sous Windows

> La console portable Steam Deck tourne sous SteamOS, un Linux. En 2026, Linux représente selon les mois environ 4 à 5 % des joueurs Steam, un record. Le site ProtonDB indique, jeu par jeu, s'il fonctionne bien. Des distributions sont pensées pour le jeu : Bazzite, CachyOS, Pop!_OS.

## virus · single
Faut-il un antivirus sous Linux ?

- [x] Rarement sur un poste personnel : logiciels vérifiés, droits séparés ; mais Linux n'est pas invulnérable
- [ ] Oui, obligatoirement : Linux est de loin le système de bureau le plus attaqué au monde, devant Windows
- [ ] Non, jamais : il est techniquement impossible d'écrire un virus capable d'infecter un système Linux
- [ ] Oui, mais seulement si l'on se connecte à Internet par le Wi-Fi au lieu d'un câble réseau Ethernet

> Les bonnes pratiques valent partout : mises à jour régulières, logiciels venant des dépôts ou de Flathub, méfiance envers les scripts copiés sur Internet et l'hameçonnage. Les serveurs Linux sont, eux, très attaqués, et leurs administrateurs s'en protègent sérieusement.

## mises-a-jour · single
Comment se passent les mises à jour sous Linux Mint ou Ubuntu ?

- [x] Un gestionnaire met à jour d'un coup le système et les applications, sans redémarrage forcé
- [ ] Chaque logiciel se met à jour séparément, en téléchargeant un nouvel installateur sur son site
- [ ] Il faut réinstaller tout le système chaque année pour obtenir les derniers correctifs de sécurité
- [ ] Il n'y a jamais de mises à jour : la version installée reste la même jusqu'au changement de PC

> On choisit quand installer ; un redémarrage n'est demandé que pour le noyau ou des éléments essentiels. Les versions « LTS » (support à long terme) d'Ubuntu et de Mint reçoivent des correctifs pendant cinq ans. Le passage à une nouvelle version majeure se fait quand on veut.

## aide · single
Je débute et je bloque sur un problème. Où trouver de l'aide ?

- [x] Il suffit de demander : à une IA, qui répond aussitôt, ou sur les forums et wikis, souvent en français
- [ ] Nulle part : sans contrat de support payant, il faut résoudre tous ses problèmes entièrement seul
- [ ] Uniquement auprès de Linus Torvalds, qui répond lui-même aux questions des nouveaux utilisateurs
- [ ] Seulement dans des livres en anglais, car Linux n'a pas vraiment de communauté francophone active

> Un assistant d'IA explique un message d'erreur et propose une solution en quelques secondes ; on lit quand même chaque commande avant de la lancer, surtout avec `sudo`. Les forums d'Ubuntu-fr, de Linux Mint ou de Fedora et l'ArchWiki restent des références. Dans tous les cas, indiquer sa distribution, sa version et le message exact. On peut tout apprendre progressivement.

## pros · single
Pourquoi apprendre Linux peut-il servir professionnellement ?

- [x] Il fait tourner la plupart des serveurs, le cloud, les supercalculateurs et l'IA ; Android repose sur lui
- [ ] Il est imposé par la loi dans toutes les administrations françaises depuis 2010, à la place de Windows
- [ ] Il ne sert à rien en entreprise, où seuls Windows et macOS sont utilisés, sur les postes comme les serveurs
- [ ] Il n'est utilisé que dans les universités, pour l'enseignement de la programmation et des systèmes

> Depuis novembre 2017, les 500 superordinateurs les plus puissants du monde tournent tous sous Linux. Les sites web, les conteneurs (Docker, Kubernetes), les serveurs des grands services en ligne et l'entraînement des intelligences artificielles reposent massivement sur lui. Les certifications LPIC-1, CompTIA Linux+ et RHCSA attestent ces compétences.

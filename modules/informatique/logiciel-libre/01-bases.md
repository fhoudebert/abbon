---
id: logiciel-libre-01
title: { fr: "Logiciel libre et standards : les bases" }
description: { fr: "Libertés du logiciel libre, licences, Git, formats ouverts, standards" }
level: bases
tags: [logiciel-libre, git, licences]
---

## libertes · single
Lesquelles de ces libertés définissent un logiciel libre ?

- [x] Utiliser, étudier, modifier et redistribuer le logiciel, modifié ou non
- [ ] L'utiliser gratuitement, sans pouvoir voir son code
- [ ] L'utiliser sans publicité
- [ ] L'utiliser sans connexion Internet

> Ce sont les quatre libertés définies par la Free Software Foundation ; étudier et modifier supposent l'accès au code source. « Libre » ne veut pas dire « gratuit » : un gratuiciel fermé n'est pas libre, et un logiciel libre peut se vendre.

## copyleft · single
Qu'impose une licence à *copyleft*, comme la GPL ?

- [x] Que les versions modifiées et redistribuées restent sous la même licence libre
- [ ] Que le logiciel ne soit jamais vendu, ni ses versions dérivées
- [ ] Que le code des versions modifiées reste secret
- [ ] Que l'on cite l'auteur, sans aucune autre obligation

> Le copyleft protège les libertés des utilisateurs suivants : qui distribue une version modifiée doit en fournir le code sous la même licence. Les licences permissives (MIT, BSD, Apache) demandent surtout de conserver la mention de l'auteur et de la licence, et autorisent les versions fermées.

## open-source-gratuit · single
Un logiciel gratuit, dont le code n'est pas publié, est-il un logiciel libre ?

- [x] Non : sans accès au code, on ne peut ni l'étudier ni le modifier
- [ ] Oui : il est gratuit
- [ ] Oui, s'il est téléchargé depuis un site officiel
- [ ] Oui, s'il ne contient pas de publicité

> La gratuité n'est pas le critère : c'est un gratuiciel (*freeware*). À l'inverse, un logiciel libre peut être payant, ou fourni dans le cadre d'un service payant.

## creative-commons · single
Que signifie la mention CC BY-SA sur un contenu ?

- [x] Réutilisation et modification permises, en citant l'auteur et en partageant les dérivés à l'identique
- [ ] Toute réutilisation est interdite sans l'accord écrit de l'auteur
- [ ] Réutilisation et modification permises, sans avoir à citer l'auteur
- [ ] Réutilisation permise uniquement à des fins commerciales

> Les licences Creative Commons s'appliquent aux contenus (textes, images, cours). BY : attribution ; SA : partage dans les mêmes conditions ; NC : pas d'usage commercial ; ND : pas de modification. Wikipédia est sous CC BY-SA.

## git-commit · single
Dans Git, qu'est-ce qu'un *commit* ?

- [x] Un instantané des fichiers suivis, avec un message, un auteur et un lien vers l'état précédent
- [ ] L'envoi des fichiers modifiés sur le serveur distant
- [ ] La copie d'un dépôt distant sur sa machine, avec son historique
- [ ] Une branche créée pour une nouvelle fonctionnalité

> Les commits forment l'historique du projet ; chacun est identifié par une empreinte (SHA). `git commit` enregistre localement ; c'est `git push` qui envoie vers un dépôt distant, et `git clone` qui copie un dépôt.

## git-branche · single
À quoi sert une branche Git ?

- [x] À développer une modification à part, sans toucher à la ligne principale, puis à l'y fusionner
- [ ] À sauvegarder le dépôt sur une clé USB ou un serveur
- [ ] À supprimer l'historique des anciennes versions
- [ ] À compiler le programme pour une autre plateforme

> On crée une branche pour une fonctionnalité ou une correction (`git switch -c nouvelle-fonction`), on y fait ses commits, puis on la fusionne (`git merge`), souvent après relecture dans une demande de fusion (*pull request*).

## git-status · short
Quelle commande Git affiche les fichiers modifiés, non encore enregistrés dans un commit ? Écrivez la commande complète.

= git status

> `git status` indique la branche courante, les fichiers modifiés, ceux prêts à être enregistrés (`git add`) et ceux que Git ne suit pas. `git diff` montre le détail des modifications.

## format-ouvert · single
Qu'est-ce qu'un format ouvert ?

- [x] Un format dont la spécification est publique et libre d'usage, comme ODF, PNG ou CSV
- [ ] Un format que tout le monde peut modifier à sa guise, sans règle commune
- [ ] Un format qui ne peut être lu que par un seul logiciel, gratuit
- [ ] Un fichier non protégé par mot de passe, lisible par tous

> N'importe qui peut écrire un logiciel qui lit et écrit un format ouvert : les données ne dépendent pas d'un éditeur et restent lisibles dans le temps. En France, la loi pour une République numérique encourage les administrations à les utiliser.

## w3c · single
Quel organisme publie les standards du Web, comme HTML, CSS ou SVG ?

- [x] Le W3C, avec le WHATWG pour HTML
- [ ] Microsoft
- [ ] L'ANSSI
- [ ] L'ISO seul

> Le W3C (World Wide Web Consortium) et le WHATWG élaborent ces standards avec les éditeurs de navigateurs et le public. L'IETF publie ceux d'Internet (TCP/IP, HTTP), sous forme de RFC.

## licence-projet · single
Vous publiez un logiciel sur un dépôt public sans fichier de licence. Que peuvent légalement en faire les autres ?

- [x] Le lire, mais pas le copier, le modifier ni le redistribuer : le droit d'auteur s'applique par défaut
- [ ] Tout ce qu'ils veulent : ce qui est publié en ligne est libre de droits
- [ ] L'utiliser à des fins commerciales seulement, en citant l'auteur
- [ ] Rien, pas même le lire : le dépôt est privé de fait

> Sans licence, l'auteur garde tous ses droits. Pour faire un logiciel libre, il faut choisir une licence (MIT, GPL, Apache…) et la joindre au dépôt dans un fichier `LICENSE`.

---
id: windows-android-02
title: { fr: "Android libre et mobiles alternatifs" }
description: { fr: "AOSP et services Google, déverrouillage et systèmes alternatifs, CyanogenMod et LineageOS, GrapheneOS, /e/OS et microG, F-Droid, vérification des développeurs, Play Integrity, Fairphone, Linux sur téléphone" }
level: approfondissement
tags: [informatique, Android, logiciel libre, mobile, "v:2026-12"]
---

## aosp · single
Android est-il un logiciel libre ?

- [x] Sa base, AOSP, est sous licence libre ; les services Google (Play, Maps…) sont propriétaires
- [ ] Entièrement : chaque application installée sur un téléphone Android est un logiciel libre
- [ ] Pas du tout : Google n'a jamais publié la moindre ligne du code source d'Android
- [ ] Seulement sur les Pixel, Google réservant le code source aux téléphones de sa marque

> AOSP (Android Open Source Project) est surtout sous licence Apache 2.0, avec un noyau Linux sous GPL. Les fabricants ajoutent les Google Mobile Services, sous contrat, et leurs propres couches. C'est ce qui permet à d'autres de construire des systèmes alternatifs à partir d'AOSP.

## rom · single
Que faut-il en général faire avant d'installer un système alternatif sur un téléphone Android ?

- [x] Déverrouiller le chargeur d'amorçage (bootloader), ce qui efface les données du téléphone
- [ ] Acheter une licence auprès de Google, qui donne le droit de changer de système
- [ ] Remplacer la carte SIM par une carte spéciale, compatible avec les systèmes libres
- [ ] Rien : chaque téléphone accepte n'importe quel système, comme un PC sous Windows

> Le déverrouillage est proposé par certains fabricants (Google, Fairphone, OnePlus…) et refusé par d'autres, ou par certains opérateurs. On sauvegarde avant, on suit le guide propre au modèle, et l'on peut, sur les meilleurs appareils, reverrouiller ensuite avec le nouveau système, pour garder le démarrage vérifié.

## cyanogen · single
Que sont devenus CyanogenMod, système alternatif très populaire des années 2010, et son successeur ?

- [x] Après l'arrêt de Cyanogen Inc. fin 2016, la communauté a repris le code sous le nom de LineageOS
- [ ] CyanogenMod a été racheté par Google, qui l'a intégré à Android sous le nom d'Android One
- [ ] CyanogenMod est devenu iOS, après le rachat de toute son équipe de développeurs par Apple en 2014
- [ ] CyanogenMod existe toujours sous ce nom, sans avoir jamais changé d'équipe, de logo ni de licence

> Lancé en 2009, CyanogenMod a équipé des millions d'appareils. Une société créée autour du projet a échoué, et ses serveurs ont fermé ; le code étant libre, la communauté a « forké ». LineageOS sert aujourd'hui de base à beaucoup d'autres systèmes, dont /e/OS.

## lineage · single
Pourquoi installer LineageOS sur un téléphone de cinq ans ?

- [x] Pour continuer à recevoir des mises à jour de sécurité après la fin du suivi par le fabricant
- [ ] Pour doubler la vitesse du processeur, que LineageOS débloque en supprimant ses limites
- [ ] Pour accéder gratuitement aux applications payantes du Google Play Store, sans compte
- [ ] Pour transformer le téléphone en ordinateur portable, avec clavier et écran détachables

> Beaucoup de téléphones ne reçoivent plus de correctifs après deux à cinq ans, alors que le matériel fonctionne encore. Un système maintenu par la communauté prolonge leur vie, et évite des déchets électroniques. Les correctifs des pilotes propriétaires du fabricant, eux, ne peuvent pas toujours suivre.

## grapheneos · single
Qu'est-ce qui caractérise GrapheneOS ?

- [x] Un Android renforcé pour la sécurité et la vie privée, longtemps réservé aux Pixel
- [ ] Un système de Google, réservé aux entreprises, qui remplace Android sur les Pixel
- [ ] Une application qui bloque les publicités dans Chrome, sans modifier le système
- [ ] Un système pour téléphones à clapet, sans écran tactile ni accès à Internet

> Ses développeurs exigent des mises à jour rapides et une puce de sécurité dédiée. Les services Google peuvent y être installés comme une application ordinaire, dans un bac à sable, sans droits privilégiés. En mars 2026, Motorola a annoncé un partenariat de long terme : des téléphones de la marque devraient l'accepter à partir de 2027. Ce choix tenait aux protections matérielles des Pixel.

## e-os · single
Qui a lancé /e/OS, système Android « sans Google » ?

- [x] Gaël Duval, créateur de Mandrake Linux, en 2018 ; sa société française Murena le vend préinstallé
- [ ] Linus Torvalds, créateur du noyau Linux, pour concurrencer Android avec la fondation Linux
- [ ] La Commission européenne, qui l'impose depuis 2020 sur les téléphones de ses fonctionnaires
- [ ] Samsung, qui l'installe sur ses téléphones vendus en Europe pour respecter le droit européen

> Basé sur LineageOS, /e/OS remplace les services Google par microG et propose ses propres applications et un espace en ligne. Il fonctionne sur plus de 270 modèles, dont les Fairphone. La version 4.0 est sortie en 2026. Un argument de souveraineté numérique européenne.

## microg · single
À quoi sert microG, intégré à /e/OS et disponible pour LineageOS ?

- [x] À réimplémenter librement une partie des services Google, pour que beaucoup d'applications fonctionnent sans eux
- [ ] À réduire la taille des applications installées, en les compressant automatiquement pendant la nuit
- [ ] À augmenter la portée du GPS en captant les satellites des autres pays, comme Galileo et GLONASS
- [ ] À installer les applications Windows sur Android, comme le fait Wine sur un ordinateur Linux

> Beaucoup d'applications dépendent des services Google (notifications, localisation, connexion). microG en offre des équivalents, en limitant les données envoyées. Certaines fonctions manquent, et des applications, notamment bancaires, peuvent refuser de fonctionner.

## f-droid · single
Qu'est-ce que F-Droid ?

- [x] Un catalogue d'applications libres pour Android, compilées à partir de leur code source
- [ ] La boutique officielle de Google, réservée aux applications vérifiées par son équipe
- [ ] Un antivirus qui supprime toutes les applications téléchargées hors du Play Store
- [ ] Un téléphone Android libre, fabriqué en France par une coopérative d'ingénieurs

> F-Droid signale aussi les « anti-fonctionnalités » d'une application : publicité, pistage, dépendance à des services non libres. Il fonctionne sur tout Android. On y trouve par exemple CoMaps, LocalSend, Kiwix ou Ente.

## verification · single
Pourquoi F-Droid et de nombreux développeurs se sont-ils opposés, en 2026, à la « vérification des développeurs » voulue par Google ?

- [x] Tout développeur doit s'enregistrer chez Google pour que son application s'installe sur un Android certifié
- [ ] Elle oblige les utilisateurs à montrer une pièce d'identité à chaque installation d'une application gratuite
- [ ] Elle interdit de publier une application libre sur le Play Store, désormais réservé aux logiciels payants
- [ ] Elle impose que toutes les applications soient écrites en Kotlin, le langage de programmation de Google

> Annoncée en 2025 pour une mise en place progressive à partir de septembre 2026, elle concerne aussi les applications installées directement ou par un autre catalogue. Ses opposants y voient la fin d'un Android ouvert ; Google promet un parcours pour utilisateurs avertis. Les systèmes comme GrapheneOS ou /e/OS ne sont pas des Android certifiés. Cela vaut même hors du Play Store.

## play-integrity · single
Pourquoi certaines applications bancaires refusent-elles de fonctionner sur un système Android alternatif ?

- [x] Elles interrogent Play Integrity, un service de Google qui ne reconnaît que les systèmes certifiés par lui
- [ ] Parce que les systèmes alternatifs ne savent pas afficher les chiffres et les montants en euros
- [ ] Parce que la loi interdit l'accès à un compte bancaire depuis un téléphone au système modifié
- [ ] Parce que les systèmes alternatifs effacent automatiquement les applications bancaires à l'installation

> Ce n'est pas une mesure de sécurité objective : GrapheneOS, plus sûr à bien des égards qu'un Android ordinaire, est rejeté. Certaines banques vérifient autrement et acceptent ces systèmes. C'est l'un des principaux freins pratiques, avec certaines applications de paiement sans contact.

## fairphone · single
Quelle est la démarche de Fairphone, fabricant néerlandais ?

- [x] Des téléphones réparables par l'utilisateur, aux matériaux plus équitables, suivis de nombreuses années
- [ ] Des téléphones jetables à bas prix, conçus pour être remplacés chaque année sans réparation
- [ ] Des téléphones sans écran, uniquement vocaux, pour lutter contre l'addiction aux réseaux sociaux
- [ ] Des téléphones vendus uniquement en location, et récupérés par le fabricant au bout de deux ans

> Batterie, écran ou caméra se changent avec un simple tournevis. Le Fairphone 6, sorti en 2025, est livré avec Android ou avec /e/OS selon les offres, et son chargeur d'amorçage peut être déverrouillé. Durée de vie et réparabilité réduisent fortement l'impact environnemental d'un téléphone.

## linux-mobile · cloze
Complétez.

= Plusieurs systèmes visent à faire tourner un vrai Linux sur téléphone, sans Android : {postmarketOS ~LineageOS ~GrapheneOS}, basé sur Alpine Linux, et {Ubuntu Touch ~Windows Phone ~iOS}, entretenu par la communauté UBports. Pour échanger des fichiers entre téléphone et PC sans cloud, on peut utiliser {LocalSend ~F-Droid ~microG}.

> Ces systèmes restent réservés aux curieux : appareils compatibles peu nombreux, applications limitées. Ils montrent pourtant qu'un téléphone peut fonctionner comme un petit ordinateur libre, mis à jour sur la durée.

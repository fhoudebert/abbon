---
id: web-05
title: { fr: "Du web à l'application : Tauri et les applications multiplateformes" }
description: { fr: "Tauri (Rust et WebView du système), Electron, moteurs WebView selon les systèmes, permissions de Tauri 2, applications mobiles, Flutter, React Native, applications web progressives (PWA) ; l'exemple d'Abbon" }
level: approfondissement
tags: [informatique, web, Tauri, Rust, mobile]
---

## tauri · single
Comment Tauri transforme-t-il une interface web (HTML, CSS, JavaScript) en application de bureau ?

- [x] Il affiche l'interface dans le moteur web déjà fourni par le système, et confie le reste à un cœur écrit en Rust
- [ ] Il convertit automatiquement le code JavaScript en langage machine, sans aucun moteur web à l'exécution
- [ ] Il embarque une copie complète du navigateur Chrome dans chaque application, avec son propre Node.js
- [ ] Il ouvre l'application dans un onglet du navigateur par défaut, relié à un serveur distant

> Le cœur Rust gère fichiers, base de données, fenêtres et menus ; l'interface l'appelle par des « commandes ». Comme le moteur web n'est pas embarqué, une application Tauri pèse souvent quelques mégaoctets, contre une centaine pour Electron. Abbon est construit ainsi, avec Svelte pour l'interface.

## electron · single
Quel choix différent fait Electron, la technologie de VS Code, Discord ou Slack ?

- [x] Il embarque Chromium et Node.js dans chaque application : rendu identique partout, mais fichiers lourds et mémoire gourmande
- [ ] Il n'utilise aucun moteur web : chaque bouton est dessiné par le système, comme une application native classique
- [ ] Il fonctionne uniquement dans le navigateur, sans jamais pouvoir s'installer comme une application de bureau
- [ ] Il est réservé aux téléphones Android, sur lesquels il remplace le langage Kotlin de Google

> Electron, lancé par GitHub en 2013, a popularisé l'idée d'applications de bureau en technologies web. Son avantage : un seul moteur, donc les mêmes résultats sur Windows, macOS et Linux. Tauri parie sur l'inverse : léger, mais chaque système apporte son propre moteur.

## webviews · single
Une application Tauri s'affiche avec un petit décalage sous Linux, et pas sous Windows. Quelle explication est la plus probable ?

- [x] Le moteur web diffère selon le système : WebView2 (Chromium) sous Windows, WebKit sous macOS et Linux
- [ ] Linux n'affiche pas les polices de caractères, remplacées par des carrés vides dans toutes les applications
- [ ] Tauri utilise un langage différent sur chaque système : Rust sous Windows, Python sous Linux
- [ ] Les écrans branchés sur Linux ont une résolution plus faible, fixée par le noyau du système

> Sous Linux, c'est WebKitGTK ; sur macOS et iOS, WKWebView ; sur Android, la WebView système. Les standards du web réduisent les écarts, mais il faut tester sur chaque plateforme, comme on teste un site sur plusieurs navigateurs. C'est le prix de la légèreté.

## permissions · single
Dans Tauri 2, que fixe un fichier de « capacités » (capabilities), comme celui d'Abbon ?

- [x] La liste des fonctions du système que l'interface peut appeler (fichiers, base SQL, dialogues)
- [ ] La liste des langues dans lesquelles l'application peut être traduite et publiée
- [ ] La taille des fenêtres et la couleur du thème, fixées une fois pour toutes
- [ ] Le nombre d'utilisateurs autorisés à l'installer, au-delà duquel il faut une licence

> C'est le principe du moindre privilège : si l'interface web est piégée (contenu malveillant, faille JavaScript), elle ne peut pas tout faire sur l'ordinateur. Le fichier d'Abbon n'autorise par exemple que la base SQLite, « Enregistrer sous » et quelques opérations de fichiers pour les sauvegardes.

## tauri-mobile · single
Qu'a apporté Tauri 2.0, sorti en octobre 2024 ?

- [x] La prise en charge d'Android et d'iOS : une même base de code pour le bureau et le mobile
- [ ] L'abandon de Rust, remplacé par Go pour simplifier l'écriture des applications
- [ ] L'obligation d'un abonnement payant pour publier une application commerciale
- [ ] La fin de Linux, devenu trop difficile à prendre en charge pour l'équipe du projet

> Le cœur Rust est compilé pour le téléphone, l'interface s'affiche dans la WebView du système, et des extensions donnent accès à la caméra, aux notifications ou à la biométrie. La version 2 a aussi introduit le système de permissions par capacités. Tauri est un projet libre (MIT et Apache 2.0).

## flutter · single
Flutter, de Google, est une autre manière de viser plusieurs plateformes. Comment fonctionne-t-il ?

- [x] On écrit en Dart, et Flutter dessine lui-même chaque pixel de l'interface avec son propre moteur de rendu
- [ ] On écrit en HTML et CSS, et Flutter affiche les pages dans la WebView du système, comme Tauri
- [ ] On écrit séparément en Kotlin pour Android et en Swift pour iOS, Flutter réunissant les deux fichiers
- [ ] On dessine l'interface à la main sur papier, et Flutter la reconnaît à partir d'une photo

> Comme il ne dépend ni des composants du système ni d'un moteur web, le rendu est identique partout. LocalSend, cité dans le module Pépites, est écrit avec Flutter.

## react-native · single
Quelle est la particularité de React Native, créé par Meta ?

- [x] Du JavaScript qui pilote les vrais composants natifs d'Android et d'iOS, sans moteur web pour l'interface
- [ ] Une WebView qui affiche des pages HTML à l'identique sur tous les systèmes, comme dans Tauri
- [ ] Un langage compilé réservé à iOS, qui remplace Swift dans les applications de l'App Store
- [ ] Un émulateur qui fait tourner les applications Android sur iPhone, sans les modifier

> On écrit ses écrans en JavaScript ou TypeScript, avec la bibliothèque React ; ils deviennent de vrais boutons et listes natifs. C'est le choix d'applications comme Instagram ou Discord sur mobile. Kotlin Multiplatform et .NET MAUI proposent d'autres voies pour partager du code entre plateformes.

## pwa · single
Qu'est-ce qu'une application web progressive (PWA) ?

- [x] Un site web qui s'installe depuis le navigateur, garde une icône, et fonctionne hors ligne grâce à un service worker
- [ ] Une application payante, vendue uniquement dans les magasins d'Apple et de Google, sans version web
- [ ] Un site web qui se met à jour progressivement, une page par jour, pour économiser la bande passante
- [ ] Une application qui ne fonctionne que si l'on reste connecté en permanence à un réseau Wi-Fi rapide

> Le service worker est un script qui met en cache les fichiers et répond même sans réseau. C'est la solution la plus légère : pas de magasin, pas d'installation lourde, mais un accès plus limité au matériel, surtout sur iPhone.

## choisir · single
Une association veut une application de quiz pour PC et téléphones, légère, qui garde les données sur l'appareil. Quel choix est cohérent ?

- [x] Une interface web avec Tauri, ou une PWA si l'accès aux fichiers et à la base locale suffit
- [ ] Une application Electron par plateforme, pour bénéficier d'une copie de Chrome dans chacune
- [ ] Trois applications natives écrites séparément, sans partager une seule ligne de code entre elles
- [ ] Un serveur central obligatoire, pour que les réponses ne soient jamais stockées sur les appareils

> Il n'y a pas de solution unique : Electron rassure par son rendu identique, Flutter par ses performances graphiques, le natif par l'intégration au système. Pour un outil léger, local et libre, une interface web, avec Tauri ou en PWA, donne beaucoup pour peu de code : Abbon a choisi Tauri.

## cloze-multi · cloze
Complétez.

= Tauri associe une interface web à un cœur écrit en {Rust ~Dart ~Java}. Electron embarque {Chromium ~WebKitGTK ~Gecko} et Node.js. Flutter utilise le langage {Dart ~Rust ~Swift}. Le script qui permet à une PWA de fonctionner hors ligne s'appelle un {service worker ~cookie ~bootloader}.

> Ces technologies montrent une tendance : écrire une seule fois une interface, souvent en technologies web, puis la porter sur bureau, mobile et navigateur. Le cœur, lui, peut être confié à un langage plus sûr ou plus rapide, comme Rust.

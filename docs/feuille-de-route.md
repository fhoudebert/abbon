# Feuille de route des modules

Idées retenues, pas encore réalisées. Ce qui est fait est décrit dans le `module.yaml` de chaque module
(historique des versions en commentaire) ; l'historique de cette feuille reste dans Git.

Dernière revue : 7 décembre 2026. Retirés à cette date, car terminés : Linux (plan achevé avec la 0.5.0 :
LPIC-1, CompTIA Linux+ et RHCSA), le troisième QCM « Un projet, une idée » de Pépites (0.4.0), le plan en
douze QCM de Futurs plausibles (0.4.0), les schémas du Corps humain (0.16.0), la publication de
`withIntrinsicSize` (Abbon 1.1.8) et celle de la Boucherie sur le site (catalogue produit par
`npm run module:questionnaires`).

## Revues périodiques

- **Juin 2027** : Pépites (projets abandonnés, renommés ou passés sous une licence non libre : ils sortent du
  module, en version mineure ; licence, dernier commit et versions revérifiés sur chaque dépôt).
- **Juin ou décembre 2027** : Futurs plausibles (arbitrage Próspera, application du règlement européen sur
  l'IA, records de la fusion et des supraconducteurs, programmes de la DARPA) ; chaque chiffre reste daté
  dans son explication.
- **Janvier, chaque année** : Corps humain (bilan démographique de l'Insee pour l'espérance de vie ;
  recommandations EFSA, AASM, EFS).

## « Pépites du logiciel libre » (`pepites`)

- Niveau « Les incontournables » (bases) : les logiciels libres confirmés, pour qui découvre le libre
  (Audacity, Moodle, Home Assistant, JupyterLab, FreeCAD, OpenSCAD, Kdenlive, darktable, Anki, Syncthing,
  Rclone, Restic, Excalidraw, Penpot, Mermaid, draw.io, Joplin, Logseq, Paperless-ngx…). Le module actuel
  garde les projets récents ou peu visibles.
- Candidats restants pour un prochain « Un projet, une idée » (les autres de la liste du 4 décembre 2026 sont
  dans la 0.4.0) : Graphite, Bevy, Ghostty, Radicle ; licence et activité à revérifier.

Règles à garder pour toute nouvelle question : une question porte sur une idée ou un usage, le projet sert
d'exemple ; tout est daté ; licence libre reconnue (OSI) et activité vérifiées sur le dépôt au moment de
l'écriture ; pas de leurre au nom d'un vrai projet sans que l'affirmation soit fausse pour lui ; une question
de sécurité par QCM (serveurs MCP, extensions, binaires). Sources de veille : AppImageHub, GitHub Trending,
sujets `local-first` et `mcp-server`, Awesome Selfhosted.

## FabLab (`fablab`)

- Schémas du brochage : Arduino Uno, GPIO du Raspberry Pi (broches 3,3 V, 5 V, masse).
- Découpe au fil chaud ; électronique de puissance (relais, transistor, alimentation des moteurs).
- Règles de sécurité vérifiées sur des sources officielles (fabricants, chartes des fablabs, Éduscol).

## « Le corps humain, une machine étonnante » (`corps-humain`)

État au 7 décembre 2026 (0.16.0) : 14 catégories, 22 QCM, 262 questions, 49 images (dont 6 molécules), une
fiche par catégorie ; 21 QCM « bases », 1 « approfondissement ».

**Schémas : la série est complète.** Chaque catégorie qui s'y prête a au moins un schéma ou une molécule ;
la 0.16.0 a ajouté le seul manque net, « De l'ADN à la protéine » (catégorie `genes`). Les catégories
`energie` (molécules SMILES) et `synthese` (QCM de révision) n'en demandent pas d'autre. Les pistes notées
auparavant ne sont plus nécessaires : la moelle épinière en coupe figure dans le schéma du réflexe,
l'oreille interne (cochlée, canaux semi-circulaires) dans celui de l'oreille, les grands os dans celui du
squelette ; les petits os des mains et des pieds relèveraient d'un QCM d'anatomie, hors de l'esprit du
module. Nouveau schéma seulement avec un nouveau QCM.

Reste à faire, par ordre de priorité :

1. *Vérification à l'écran* : schémas en thème sombre et sur téléphone (≈ 330 px de large) ; les figures
   larges (réflexe, hypnogramme, filières, espérance de vie) ont des textes de 13 à 15 px réduits de moitié :
   agrandir les textes ou simplifier si besoin.
2. *Approfondissement* : un deuxième niveau pour les catégories qui n'ont qu'un QCM de « bases » (cellule,
   gènes, énergie, immunité, sang, sommeil, équilibres) : 7 QCM d'une douzaine de questions, proches du
   programme de SVT de terminale et de première année de licence (mécanismes, expériences historiques,
   lecture de graphiques et de documents).
3. *Recoupements* : Culture générale (os, dents, foie) et SVT (réflexe, muscle, stress, génétique) traitent
   des sujets voisins ; garder des angles différents, ou renvoyer d'un module à l'autre dans les fiches.
4. *Entretien* : relire les textes alternatifs des 49 images (qu'ils décrivent sans donner la réponse) ;
   version anglaise éventuelle.

Rappels : pas de conseil médical ni de dosage ; chiffres vérifiés sur des sources de référence (plusieurs
chiffres populaires sont faux, comme les « dix bactéries pour une cellule humaine »).

## « Futurs plausibles » (`futurs`)

- Schéma du cône des futurs (possible, plausible, probable, souhaitable), pour l'Atelier d'intrigues.
- Niveau « approfondissement ».

Règle à garder : une bonne réponse repose sur un fait vérifiable (résultat publié, programme public, loi
physique) ou sur une contrainte posée dans l'énoncé ; le scénario va dans l'explication, la fiche et
l'atelier. Sujets politiques : arguments des partisans et des critiques, sans trancher ; militaire : aucun
détail technique ni opérationnel.

## Boucherie (`boucherie`, rubrique cuisine)

- Faire valider par l'auteur le schéma du porc (zone 12 en double de l'image d'origine, limites de la
  poitrine et des côtelettes).
- Relecture des usages (questions de cuisson) ; noms régionaux des morceaux.
- Image cliquable dans l'application : relier chaque réponse d'une question `single` à une zone `z-…` du SVG
  (les anciennes versions gardent les lettres).
- Autres animaux : veau, agneau, volaille.

## Latin (`latin`, rubrique langues)

- Suites possibles : le subjonctif (*sit*, *vivat*, *requiescat in pace*), les participes, l'adjectif
  verbal ; le relatif *qui, quae, quod*, *ipse*, les pronoms personnels complets.
- Éviter les doublons avec le module Étymologie (salaire, calcul, copain, sincère, toponymes latins).

## Grec ancien (`grec-ancien`, rubrique langues)

- Suites possibles : un court texte suivi (fable d'Ésope), les verbes contractes.
- Vérifier l'affichage des caractères grecs (accents, esprits) sur téléphone et dans les anciennes versions
  de l'application.

## Petits élevages (`elevage`, rubrique jardin)

- Le QCM « La vie de la ruche » compte 16 questions : le scinder en deux (la colonie ; ennemis et récolte),
  en ajoutant quelques questions (piégeage de printemps des fondatrices, harpes électriques, muselières
  d'entrée).

---
id: arduino-01
title: { fr: "Arduino" }
description: { fr: "Microcontrôleur et carte Arduino Uno, setup et loop, entrées et sorties numériques, analogRead (0 à 1023), PWM avec analogWrite, résistance d'une LED, courant maximal d'une broche, plaque d'essai, résistance de tirage, moniteur série, servomoteur, alimentation, cartes en 3,3 V" }
level: bases
tags: [fablab, Arduino, électronique, programmation]
---

## microcontroleur · single
Qu'est-ce qu'une carte Arduino Uno ?

- [x] Une petite carte libre à microcontrôleur, qui exécute un programme pour capteurs et moteurs
- [ ] Un ordinateur complet sous Linux, avec bureau graphique, navigateur web et suite bureautique
- [ ] Une imprimante 3D miniature, vendue en kit pour fabriquer des pièces électroniques
- [ ] Un téléphone sans écran, qui sert de modem pour relier un ordinateur à Internet

> L'Uno R3 repose sur un ATmega328P à 16 MHz, avec 32 Ko de mémoire pour le programme et 2 Ko de mémoire vive : très peu, mais il démarre instantanément et réagit en temps réel. On le programme depuis l'ordinateur, en C/C++ simplifié, avec l'environnement Arduino, puis il fonctionne seul.

## setup-loop · single
Que font les deux fonctions obligatoires d'un programme Arduino ?

- [x] `setup()` s'exécute une fois au démarrage ; `loop()` se répète ensuite sans fin
- [ ] `setup()` installe le programme sur l'ordinateur ; `loop()` l'envoie par USB à la carte
- [ ] `setup()` règle l'heure de la carte ; `loop()` compte le nombre de redémarrages
- [ ] `setup()` s'exécute à chaque tour ; `loop()` ne s'exécute qu'une fois, à l'arrêt

> Dans `setup()`, on déclare par exemple `pinMode(13, OUTPUT)`. Dans `loop()`, on lit les capteurs, on décide, on agit. L'exemple classique « Blink » allume et éteint la LED de la broche 13 avec `digitalWrite` et `delay(1000)`.

## clignoter · cloze
Complétez ce programme qui fait clignoter une LED branchée sur la broche 8, une seconde allumée, une seconde éteinte.

= Dans setup(), on déclare la broche en sortie : pinMode(8, {OUTPUT ~INPUT ~HIGH}). Dans loop(), digitalWrite(8, HIGH) allume la LED, puis delay({1000 ~1 ~60}) attend une seconde ; digitalWrite(8, {LOW ~OUTPUT ~1000}) l'éteint, et un second delay(1000) attend encore.

> `delay` attend un nombre de millisecondes : 1000 ms = 1 s. Pendant `delay`, la carte ne fait rien d'autre ; pour faire plusieurs choses à la fois, on compare plutôt l'heure donnée par `millis()`.

## analogread · single
Que renvoie `analogRead(A0)` sur un Arduino Uno, quand la broche reçoit une tension entre 0 et 5 V ?

- [x] Un entier de 0 à 1023, proportionnel à la tension (convertisseur 10 bits)
- [ ] Un nombre décimal de 0,0 à 5,0, égal à la tension mesurée en volts
- [ ] Seulement 0 ou 1, selon que la tension dépasse ou non 2,5 volts
- [ ] Un entier entre 0 et 255, comme les niveaux de couleur d'une image

> 10 bits donnent 2¹⁰ = 1024 valeurs : chaque pas vaut environ 4,9 mV. Pour retrouver la tension : `tension = valeur * 5.0 / 1023`. On y branche un potentiomètre, une photorésistance (en pont diviseur) ou un capteur de température analogique.

## pwm · single
Comment faire varier la luminosité d'une LED avec `analogWrite(9, 128)` ?

- [x] La broche alterne très vite entre 0 et 5 V (PWM) ; 128 sur 255 l'allume environ la moitié du temps
- [ ] La broche délivre exactement 2,5 V en continu, grâce à un convertisseur intégré au microcontrôleur
- [ ] La LED reçoit 128 milliampères, ce qui correspond à la moitié de sa luminosité maximale
- [ ] La carte allume 128 LED à la suite sur la broche 9, l'une après l'autre

> La modulation de largeur d'impulsion (PWM) va de 0 (toujours éteint) à 255 (toujours allumé). L'œil fait la moyenne et perçoit une luminosité intermédiaire ; un moteur ralentit. Sur l'Uno, seules les broches 3, 5, 6, 9, 10 et 11 (marquées ~) le permettent.

## resistance-led · numeric
Une LED rouge (tension de 2 V à ses bornes) doit être alimentée sous 5 V avec un courant de 15 mA. Quelle résistance mettre en série, en ohms ?

= 200 ± 5 Ω

> Loi d'Ohm : R = (5 − 2) / 0,015 = 200 Ω. On choisit la valeur normalisée immédiatement supérieure, 220 Ω, très courante dans les kits. Sans résistance, le courant n'est plus limité : la LED et la broche risquent d'être détruites.

## courant-broche · single
Peut-on brancher directement un petit moteur à courant continu sur une broche de l'Arduino Uno ?

- [x] Non : une broche fournit au plus 40 mA (20 conseillés) ; il faut un transistor ou un module
- [ ] Oui : chaque broche peut fournir jusqu'à 10 ampères, assez pour un moteur de voiture électrique miniature
- [ ] Oui, à condition de brancher le moteur sur la broche 13, la seule prévue pour la puissance
- [ ] Non, car les moteurs ne fonctionnent qu'en courant alternatif, que l'Arduino ne sait pas produire

> Un moteur demande souvent des centaines de milliampères, et produit des pics de tension à l'arrêt. On utilise un transistor avec une diode de protection, ou un module « pont en H » qui permet aussi de changer de sens. Le moteur a souvent son alimentation propre, avec une masse commune.

## plaque-essai · single
Sur une plaque d'essai (breadboard), comment les trous sont-ils reliés entre eux ?

- [x] Par colonnes de cinq au centre, de part et d'autre d'une rainure ; les bords servent à l'alimentation
- [ ] Tous les trous sont reliés entre eux, ce qui permet de brancher les composants n'importe où
- [ ] Aucun trou n'est relié : il faut souder chaque composant sur la plaque avec un fer à souder
- [ ] Seuls les trous de la même couleur sont reliés, la couleur dépendant de la tension utilisée

> La rainure centrale accueille les circuits intégrés à cheval. On repère les lignes + et − sur les bords. Une erreur de rangée est la cause la plus fréquente d'un montage qui « ne marche pas ».

## bouton-pullup · single
Un bouton est branché entre la broche 2 et la masse. Pourquoi écrire `pinMode(2, INPUT_PULLUP)` ?

- [x] Une résistance interne tire la broche à 5 V : HIGH au repos, LOW à l'appui, sans valeur flottante
- [ ] Pour que le bouton s'allume en vert quand on appuie dessus, grâce à une LED interne à la carte
- [ ] Pour que le bouton reste enfoncé après l'appui, jusqu'à ce qu'on appuie de nouveau dessus
- [ ] Pour transformer le bouton en capteur de température, grâce à la chaleur du doigt qui appuie

> Une entrée non reliée « flotte » et lit des valeurs au hasard. La logique est inversée : `digitalRead(2) == LOW` signifie « appuyé ». Les contacts mécaniques rebondissent quelques millisecondes : on filtre par logiciel (anti-rebond).

## moniteur-serie · single
À quoi sert `Serial.println(valeur)` dans un programme Arduino ?

- [x] À envoyer la valeur à l'ordinateur par le câble USB, pour l'afficher dans le moniteur série et déboguer
- [ ] À imprimer la valeur sur l'imprimante du fablab, reliée à la carte par le réseau Wi-Fi
- [ ] À enregistrer la valeur dans un fichier de la carte SD intégrée à toutes les cartes Arduino
- [ ] À afficher la valeur sur l'écran LCD qui équipe chaque carte Arduino Uno d'origine

> On démarre la liaison dans `setup()` avec `Serial.begin(9600)`, et le moniteur série doit être réglé à la même vitesse. Le traceur série dessine les valeurs en courbe : pratique pour un capteur. C'est l'outil de débogage le plus simple.

## servo · single
Comment commande-t-on la position d'un servomoteur de modélisme avec Arduino ?

- [x] Avec la bibliothèque Servo : `monServo.write(90)` place le bras à 90°, grâce à des impulsions répétées
- [ ] En lui envoyant un courant de 90 milliampères, qui le fait tourner de 90 degrés exactement
- [ ] En le branchant entre deux broches, la carte inversant le courant à chaque demi-tour
- [ ] En écrivant `analogRead(90)`, qui lit puis impose la position voulue du bras du servomoteur

> Un servomoteur contient un moteur, un réducteur et un capteur de position : il va de lui-même à l'angle demandé, souvent entre 0 et 180°. Sa largeur d'impulsion, entre 1 et 2 ms environ, code l'angle. Plusieurs servos s'alimentent de préférence à part, masses reliées.

## cartes-3v3 · single
Un capteur prévu pour 5 V est branché sur une carte ESP32, qui fonctionne en 3,3 V. Quel risque ?

- [x] 5 V sur une entrée prévue pour 3,3 V peut la détruire : adaptateur de niveau ou pont diviseur
- [ ] Aucun risque : toutes les cartes compatibles Arduino acceptent indifféremment 3,3 V et 5 V
- [ ] Le capteur fonctionnera deux fois plus vite, ce qui fausse seulement un peu ses mesures
- [ ] La carte ESP32 se mettra automatiquement à 5 V, au détriment de sa connexion Wi-Fi

> L'ESP32 (avec Wi-Fi et Bluetooth), le Raspberry Pi Pico ou beaucoup de cartes récentes fonctionnent en 3,3 V. On vérifie toujours la tension de fonctionnement des cartes et des modules avant de câbler. Le Raspberry Pi suit la même règle.

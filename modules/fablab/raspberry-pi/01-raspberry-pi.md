---
id: raspberry-pi-01
title: { fr: "Raspberry Pi" }
description: { fr: "Un ordinateur sous Linux, carte microSD et Raspberry Pi Imager, alimentation, broches GPIO en 3,3 V, adaptateur de niveau, numérotation BCM et physique, Python avec gpiozero, accès à distance par SSH, Raspberry Pi Pico et MicroPython, choisir entre Arduino, Pico et Raspberry Pi" }
level: bases
tags: [fablab, Raspberry Pi, Linux, Python, électronique]
---

## ordinateur · single
Qu'est-ce qui distingue un Raspberry Pi d'une carte Arduino Uno ?

- [x] C'est un ordinateur sous Linux ; l'Arduino exécute un seul programme, sans système
- [ ] C'est une carte Arduino plus petite, qui exécute le même type de programme avec `setup()` et `loop()`
- [ ] C'est un écran tactile qui s'ajoute à une carte Arduino pour afficher les mesures des capteurs
- [ ] C'est un modèle de découpeuse laser miniature, piloté par une carte électronique intégrée

> Créé en 2012 par une fondation britannique pour l'enseignement de l'informatique, le Raspberry Pi fait tourner Raspberry Pi OS (dérivé de Debian), Python, un navigateur, un serveur web. Il démarre en quelques secondes et peut planter comme un PC ; l'Arduino, lui, démarre instantanément et réagit en temps réel.

## microsd · single
Comment installe-t-on le système d'un Raspberry Pi classique ?

- [x] En écrivant une image du système sur une carte microSD, par exemple avec l'outil Raspberry Pi Imager
- [ ] En branchant le Raspberry Pi à une prise réseau : il télécharge Windows automatiquement
- [ ] En copiant un programme Arduino sur la carte, qui se transforme en système d'exploitation
- [ ] Il n'y a rien à installer : le système est gravé dans le processeur et ne change jamais

> Imager permet de régler à l'avance le nom de la machine, le Wi-Fi, un compte et l'accès SSH. Une carte de bonne qualité compte beaucoup pour la fiabilité. Les modèles récents peuvent aussi démarrer sur un SSD.

## gpio-3v3 · single
Quelle règle est essentielle avant de câbler sur les broches GPIO d'un Raspberry Pi ?

- [x] Elles fonctionnent en 3,3 V et ne tolèrent pas le 5 V : une tension de 5 V sur une broche peut détruire la puce
- [ ] Elles fonctionnent en 230 V, comme une prise de courant : il faut toujours porter des gants isolants
- [ ] Elles acceptent n'importe quelle tension entre 0 et 12 V, grâce à une protection intégrée
- [ ] Elles ne servent qu'à l'alimentation du ventilateur, et ne peuvent recevoir aucun capteur

> Les deux broches 5 V du connecteur servent à alimenter des périphériques, jamais à envoyer un signal sur une broche GPIO. Pour relier un capteur en 5 V ou un Arduino, on utilise un adaptateur de niveau logique. Et l'on ne relie jamais une broche d'alimentation à la masse, même un instant.

## alimentation · single
Le Raspberry Pi redémarre seul et affiche un symbole d'éclair. Quelle est la cause la plus probable ?

- [x] Une alimentation insuffisante : il faut un bloc adapté, à tension stable sous la charge
- [ ] Un orage en cours : le Raspberry Pi détecte la foudre et redémarre par sécurité
- [ ] Une carte microSD trop grande : au-delà de 8 Go, le Raspberry Pi redémarre en boucle
- [ ] Une connexion Wi-Fi trop rapide, qui surcharge le processeur pendant les téléchargements

> Un chargeur de téléphone quelconque ne suffit souvent pas, surtout avec des disques ou des périphériques USB. Les sous-tensions provoquent ralentissements, plantages et cartes SD corrompues. On éteint proprement (`sudo shutdown -h now`) avant de débrancher.

## numerotation · single
Dans le code Python `LED(17)`, que désigne le nombre 17 ?

- [x] Le numéro GPIO 17 de la puce (numérotation BCM), différent de la broche physique n° 17
- [ ] La broche physique n° 17 du connecteur, qui fournit en réalité une tension de 3,3 V
- [ ] La luminosité de la LED, réglée à 17 % de sa valeur maximale par la bibliothèque
- [ ] Le nombre de LED à allumer à la suite, branchées sur la même broche du Raspberry Pi

> Le GPIO 17 est sur la broche physique 11. La commande `pinout`, dans le terminal, affiche le plan des broches. Confondre les deux numérotations est une erreur classique de câblage.

## gpiozero · cloze
Complétez ce programme Python qui allume une LED quand on appuie sur un bouton.

= On importe les classes avec from gpiozero import LED, {Button ~Servo ~Camera}. On crée led = LED(17) et bouton = Button(2). Puis bouton.when_pressed = led.{on ~off ~blink} et bouton.when_released = led.{off ~on ~pulse}.

> La bibliothèque gpiozero, conçue pour l'enseignement, cache les détails : résistance de tirage interne activée par défaut pour `Button`, gestion des événements. `led.blink()` fait clignoter, `PWMLED` fait varier la luminosité. Le programme se lance avec `python3`, dans le terminal ou l'éditeur Thonny.

## ssh · single
Comment piloter un Raspberry Pi sans écran ni clavier, depuis le PC de la salle ?

- [x] Par SSH, sur le réseau local : `ssh eleve@nom-du-pi.local`, après l'avoir activé à l'installation
- [ ] Par Bluetooth uniquement, en appairant le Raspberry Pi comme un casque audio sans fil
- [ ] En branchant la sortie HDMI du Raspberry Pi sur un port USB du PC, qui affiche alors son écran
- [ ] C'est impossible : un Raspberry Pi exige toujours son propre écran et son propre clavier

> On travaille alors en ligne de commande, comme sur un serveur : c'est l'occasion de réutiliser les commandes du module Linux. Pour un bureau graphique à distance, Raspberry Pi Connect ou VNC existent. On change le mot de passe par défaut et l'on garde le système à jour.

## pico · single
Qu'est-ce qu'un Raspberry Pi Pico ?

- [x] Une petite carte à microcontrôleur, proche d'un Arduino, programmable en MicroPython ou en C
- [ ] Le plus puissant des Raspberry Pi, prévu pour remplacer un ordinateur de bureau avec deux écrans
- [ ] Un écran miniature pour Raspberry Pi, de la taille d'une pièce de deux euros
- [ ] Une caméra pour Raspberry Pi, capable de photographier dans l'obscurité totale

> Lancé en 2021 avec la puce RP2040 conçue par Raspberry Pi, puis le Pico 2 (RP2350) en 2024, il coûte quelques euros, démarre instantanément et n'a pas de système d'exploitation. Ses broches fonctionnent aussi en 3,3 V. Thonny permet d'y écrire et d'y envoyer du MicroPython très simplement.

## choisir · single
Un projet doit mesurer la température d'une serre toutes les minutes et publier une page web de suivi. Quelle carte convient le mieux ?

- [x] Un Raspberry Pi, qui peut lire le capteur, stocker les mesures et faire tourner un serveur web
- [ ] Un Arduino Uno seul, qui héberge facilement un site web avec base de données sans module
- [ ] Une découpeuse laser, dont la carte de commande peut aussi servir de thermomètre
- [ ] Aucune carte : un simple thermomètre à alcool suffit pour publier une page web

> Un Pico W ou un ESP32 suffirait pour envoyer les mesures à un serveur, en consommant très peu ; un Arduino Uno convient pour lire le capteur et piloter une ventilation. On choisit selon le besoin : temps réel et sobriété (microcontrôleur) ou calcul, stockage et réseau (ordinateur).

## python-linux · single
Pourquoi le Raspberry Pi est-il souvent utilisé pour apprendre à la fois Linux et Python ?

- [x] Raspberry Pi OS fournit Python et un terminal, sur un ordinateur bon marché qu'on ose bricoler
- [ ] Parce que Python ne fonctionne que sur Raspberry Pi, les autres ordinateurs ne pouvant pas l'installer
- [ ] Parce que Linux est interdit sur les ordinateurs ordinaires, et n'existe que sur ces petites cartes
- [ ] Parce que les programmes Python y tournent sans aucune erreur possible, grâce à un correcteur intégré

> Réinstaller la carte microSD efface tout en quelques minutes : on ose expérimenter. Projets courants : station météo, caméra de surveillance d'un nid, serveur de fichiers, console de jeux rétro, robot. Le module Linux d'Abbon prolonge cette découverte.

## Raspberry Pi en bref

- **Ordinateur** sous Linux (Raspberry Pi OS, dérivé de Debian), créé en 2012 pour l'enseignement.
- **Système** sur carte microSD, écrit avec Raspberry Pi Imager (Wi-Fi, compte, SSH réglés d'avance).
- **Alimentation** adaptée au modèle (éclair = sous-tension) ; éteindre avec `sudo shutdown -h now`.

## Broches GPIO

- **3,3 V, pas de 5 V** sur une broche GPIO ; adaptateur de niveau pour les modules en 5 V.
- Ne jamais relier une broche d'alimentation à la masse.
- Numérotation **BCM** (GPIO 17) ≠ broche **physique** (11) ; commande `pinout`.

## Programmer

Python avec **gpiozero** : `LED(17)`, `Button(2)`, `when_pressed`, `blink()`, `PWMLED`. Éditeur Thonny. Accès à distance par **SSH** (`ssh eleve@nom.local`).

## Choisir

| Carte | Type | Pour |
| --- | --- | --- |
| Arduino Uno | microcontrôleur 5 V | capteurs et moteurs, temps réel, simplicité |
| Raspberry Pi Pico (RP2040, RP2350) | microcontrôleur 3,3 V, MicroPython | idem, à petit prix ; Pico W avec Wi-Fi |
| ESP32 | microcontrôleur 3,3 V, Wi-Fi, Bluetooth | objets connectés sobres |
| Raspberry Pi | ordinateur Linux | serveur web, stockage, caméra, calcul |

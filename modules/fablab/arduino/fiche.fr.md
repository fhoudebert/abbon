## Arduino Uno en bref

ATmega328P, 16 MHz, 5 V ; 14 broches numériques (PWM sur 3, 5, 6, 9, 10, 11) ; 6 entrées analogiques A0 à A5 ; 40 mA au maximum par broche (20 mA conseillés).

## Le programme

| Instruction | Rôle |
| --- | --- |
| `setup()`, `loop()` | une fois au démarrage ; en boucle |
| `pinMode(b, OUTPUT / INPUT / INPUT_PULLUP)` | configurer une broche |
| `digitalWrite(b, HIGH / LOW)`, `digitalRead(b)` | sortie et entrée numériques |
| `analogRead(A0)` | 0 à 1023 (10 bits, ~4,9 mV par pas) |
| `analogWrite(b, 0..255)` | PWM |
| `delay(ms)`, `millis()` | attendre ; temps écoulé |
| `Serial.begin(9600)`, `Serial.println(x)` | moniteur série |

## Électronique

- **LED** : R = (5 − 2) / 0,015 = 200 Ω → 220 Ω.
- **Bouton** avec `INPUT_PULLUP` : LOW = appuyé ; anti-rebond.
- **Moteur** : jamais directement sur une broche ; transistor et diode, ou pont en H.
- **Servo** : bibliothèque Servo, `write(angle)`.
- **Cartes en 3,3 V** (ESP32, Pico) : pas de 5 V sur leurs entrées.

#!/usr/bin/env bash
# Icônes du lanceur Android : copie assets/res dans le projet Gradle généré (src-tauri/gen/android).
#
# « tauri android init » crée le projet avec les icônes par défaut de Tauri, sans reprendre celles du
# dépôt : sans cette étape, l'APK porte le logo Tauri. On retire toutes les ressources ic_launcher* du
# modèle (des .png, qui feraient doublon avec nos .webp de même nom), puis on copie les nôtres :
#   mipmap-anydpi-v26/   icône adaptative (Android 8+) : fond, avant-plan, version monochrome (Android 13+)
#   mipmap-*dpi/         avant-plan de l'icône adaptative, et icônes carrée et ronde des Android 7
#   drawable/            fond de l'icône adaptative
# À lancer après « tauri android init » ; sans effet de bord si on le relance.
set -euo pipefail

root=$(cd "$(dirname "$0")/../.." && pwd)
src="$root/assets/res"
res="$root/src-tauri/gen/android/app/src/main/res"
[ -d "$res" ] || { echo "Projet Android absent ($res) : lancer d'abord « npx tauri android init »." >&2; exit 1; }

find "$res" -name 'ic_launcher*' -type f -delete
cp -R "$src"/. "$res"/
echo "Icônes du lanceur installées depuis assets/res :"
(cd "$res" && find . -name 'ic_launcher*' -type f | sort | sed 's/^/  /')

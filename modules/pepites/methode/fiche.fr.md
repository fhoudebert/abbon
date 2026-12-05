## Grille pour juger un projet libre

1. **Sources** publiées, sur le dépôt officiel (vérifier l'organisation, se méfier des imitations).
2. **Licence** reconnue par l'OSI ou la FSF, lue dans le fichier `LICENSE`, sans clause ajoutée.
3. **Modèle** : tout libre, ou open core (dossiers `ee`, `proprietary`) ?
4. **Vitalité** : commits et versions récents, plusieurs contributeurs, tickets suivis. Les étoiles ne prouvent rien.
5. **Forge** : le dépôt est-il figé parce que le projet a déménagé (Codeberg, GitLab, forge propre) ?
6. **Apport** : comble-t-il un manque, ou refait-il un outil libre mûr ?
7. **Sécurité** : binaires officiels et sommes de contrôle ; serveurs MCP et extensions avec le moins de droits possible.

Les grands catalogues (AppImageHub, près de 5 000 AppImage, Flathub, listes « Awesome ») signalent des noms sans les juger : on filtre par domaine, puis on applique la grille.

## Les familles de licences

| Famille | Exemples | Règle |
| --- | --- | --- |
| Permissives | MIT, BSD, Apache 2.0 | réutilisation libre, même dans un produit fermé |
| Réciprocité faible | MPL 2.0, LGPL | fichiers ou bibliothèque modifiés restent libres |
| Réciprocité forte | GPL, AGPL | œuvre dérivée libre ; AGPL : aussi pour un service en ligne |
| Non libres, source disponible | Sustainable Use (fair-code), BSL, licences de modèles comme Llama | restrictions d'usage |

Code libre ne veut pas dire marque libre : un fork change de nom (Iceweasel pour Firefox).

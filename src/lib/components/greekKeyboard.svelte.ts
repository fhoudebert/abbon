/**
 * Clavier grec à l'écran : ouvert ou masqué. Le choix vaut pour toute la session (questions suivantes,
 * révision) ; tant que le clavier est ouvert, les champs grecs n'ouvrent pas le clavier du système.
 */
export const greekKeyboard = $state({ open: true });

/** Mode de saisie d'un champ qui peut recevoir le clavier grec. */
export function greekInputMode(greek: boolean): 'none' | 'text' {
  return greek && greekKeyboard.open ? 'none' : 'text';
}

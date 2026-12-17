import { getContext, setContext } from 'svelte';
import type { Script } from '$lib/domain/han';

/** Écriture (chinoise ou japonaise) du QCM affiché, transmise aux composants de texte. */
const KEY = Symbol('script');

export const provideScript = (get: () => Script | undefined) => setContext(KEY, get);
/** À appeler à l'initialisation d'un composant ; la fonction renvoyée donne l'écriture courante. */
export const useScript = (): (() => Script | undefined) => getContext<(() => Script | undefined) | undefined>(KEY) ?? (() => undefined);

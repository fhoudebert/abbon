<script lang="ts">
  import { applyAccent, LATIN_ACCENTS, LATIN_DIRECT, LATIN_MORE, LATIN_PUNCT, LATIN_ROWS, upperOf } from '$lib/domain/latin';
  import { t } from '$lib/i18n/index.svelte';
  import { greekKeyboard as keyboard } from './greek-keyboard-state.svelte';

  /**
   * Clavier latin à l'écran, proche d'un AZERTY : les 26 lettres, é è à ù ç œ ñ ¿ ¡ « » en touches directes, et dix
   * touches d'accent (grave, aigu, circonflexe, tréma, tilde, caron, rond, cédille, ogonek, macron) qui se posent sur
   * la lettre qui précède. ⇧ met la prochaine lettre en majuscule. Il partage avec les autres claviers l'état ouvert
   * ou masqué ; en mode complet (outil de copie), une rangée de plus : æ ø å ß ł € et symboles. Une rangée de ponctuation
   * courante (’ , . ? ! - : ;) est toujours là, pour pouvoir saisir une phrase sans clavier du système.
   */
  const ACCENT_LABELS = ['kb.latin.accent.0', 'kb.latin.accent.1', 'kb.latin.accent.2', 'kb.latin.accent.3', 'kb.latin.accent.4', 'kb.latin.accent.5', 'kb.latin.accent.6', 'kb.latin.accent.7', 'kb.latin.accent.8', 'kb.latin.accent.9'] as const;

  let {
    target,
    full = false,
    toggle = true,
  }: {
    /** Champ où écrire (null : clavier inactif). */
    target: HTMLInputElement | HTMLTextAreaElement | null;
    /** Mode complet : æ ø å ß ł €, points de suspension, tirets. */
    full?: boolean;
    /** Afficher le bouton qui masque ou rouvre le clavier. */
    toggle?: boolean;
  } = $props();

  let upper = $state(false);
  const letter = (l: string) => (upper ? upperOf(l) : l);

  const off = $derived(!target || target.readOnly);

  function changed(el: HTMLInputElement | HTMLTextAreaElement) {
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function write(text: string, deleteBefore = false) {
    const el = target;
    if (!el || off) return;
    let start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? start;
    if (deleteBefore && start === end) {
      if (start === 0) return;
      const before = [...el.value.slice(0, start)];
      start -= before[before.length - 1].length;
    }
    el.setRangeText(text, start, end, 'end');
    changed(el);
  }

  /** Écrit une lettre ; la majuscule ne vaut que pour une frappe. */
  function key(l: string) {
    write(letter(l));
    upper = false;
  }

  function accent(mark: string) {
    const el = target;
    if (!el || off) return;
    const pos = el.selectionStart ?? el.value.length;
    const before = el.value.slice(0, pos);
    const after = applyAccent(before, mark);
    if (after === before) return;
    el.setRangeText(after, 0, pos, 'end');
    changed(el);
  }

  /** Garder le focus dans le champ. */
  function keepFocus(e: PointerEvent) {
    e.preventDefault();
  }
</script>

{#if toggle}
<button
  type="button"
  class="toggle secondary"
  aria-expanded={keyboard.open}
  disabled={off}
  onclick={() => {
    keyboard.open = !keyboard.open;
    target?.focus();
  }}
>
  ⌨ {keyboard.open ? t('kb.latin.hide') : t('kb.latin.show')}
</button>
{/if}
{#if !toggle || keyboard.open}
<div class="kb" role="group" aria-label={t('kb.latin')}>
  {#each LATIN_ROWS as row (row)}
    <div class="row">
      {#each [...row] as l (l)}
        <button type="button" disabled={off} onpointerdown={keepFocus} onclick={() => key(l)}>{letter(l)}</button>
      {/each}
    </div>
  {/each}
  <div class="row">
    {#each [...LATIN_DIRECT] as l (l)}
      <button type="button" disabled={off} onpointerdown={keepFocus} onclick={() => key(l)}>{letter(l)}</button>
    {/each}
  </div>
  <div class="row">
    {#each [...LATIN_PUNCT] as c (c)}
      <button type="button" disabled={off} onpointerdown={keepFocus} onclick={() => write(c)}>{c}</button>
    {/each}
  </div>
  {#if full}
    <div class="row">
      {#each [...LATIN_MORE] as l (l)}
        <button type="button" disabled={off} onpointerdown={keepFocus} onclick={() => key(l)}>{letter(l)}</button>
      {/each}
    </div>
  {/if}
  <div class="row accents">
    {#each LATIN_ACCENTS as a, i (a.mark)}
      <button type="button" title={t(ACCENT_LABELS[i])} aria-label={t(ACCENT_LABELS[i])} disabled={off} onpointerdown={keepFocus} onclick={() => accent(a.mark)}>{a.face}</button>
    {/each}
  </div>
  <div class="row">
    <button type="button" class="wide" aria-pressed={upper} disabled={off} onpointerdown={keepFocus} onclick={() => (upper = !upper)}>⇧</button>
    <button type="button" class="spacebar" disabled={off} onpointerdown={keepFocus} onclick={() => write(' ')}>{t('kb.space')}</button>
    <button type="button" class="wide" disabled={off} onpointerdown={keepFocus} onclick={() => write('', true)}>
      ⌫ <span class="visually-hidden">{t('kb.backspace')}</span>
    </button>
  </div>
</div>
{/if}

<style>
  .accents button {
    font-size: 1.4rem;
    font-weight: 700;
  }
  .spacebar {
    flex: 4 1 0;
    max-inline-size: 14rem;
  }
  .spacebar {
    flex: 4 1 0;
    max-inline-size: 14rem;
  }
  .spacebar {
    flex: 4 1 0;
    max-inline-size: 14rem;
  }
  .toggle {
    display: block;
    margin-block-start: 0.6rem;
    max-inline-size: none;
    min-block-size: 2.2rem;
    padding: 0.2rem 0.8rem;
    font-size: 0.95rem;
  }
  .kb {
    display: grid;
    gap: 0.35rem;
    margin-block-start: 0.75rem;
    user-select: none;
    -webkit-user-select: none;
  }
  .row {
    display: flex;
    justify-content: center;
    gap: 0.3rem;
  }
  button {
    flex: 1 1 0;
    max-inline-size: 3rem;
    min-block-size: var(--tap, 2.75rem);
    padding: 0;
    font: inherit;
    font-size: 1.25rem;
    color: var(--text);
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px;
    touch-action: manipulation;
  }
  button:hover:not(:disabled) {
    border-color: var(--accent);
  }
  button:disabled {
    opacity: 0.5;
  }
  .wide {
    max-inline-size: 4.5rem;
    flex-grow: 1.5;
  }
</style>

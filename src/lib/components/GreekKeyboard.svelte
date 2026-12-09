<script lang="ts">
  import { t } from '$lib/i18n/index.svelte';
  import { greekKeyboard } from './greekKeyboard.svelte';

  /**
   * Clavier grec à l'écran, pour les réponses à saisir en lettres grecques.
   * Les lettres suivent l'ordre de l'alphabet, celui qu'on apprend en premier. Chaque touche écrit dans
   * le champ ciblé, à la place du curseur, puis y émet les évènements « input » et « change » : la liaison
   * du champ (bind:value, oninput) et la sauvegarde de la tentative suivent sans rien savoir du clavier.
   * Les touches ne prennent pas le focus. Un bouton masque ou rouvre le clavier (choix retenu pour la
   * session) : masqué, le champ rend la main au clavier du système.
   */
  let {
    target,
    disabled = false,
  }: {
    /** Champ où écrire (null : clavier inactif). */
    target: HTMLInputElement | null;
    disabled?: boolean;
  } = $props();

  const ROWS = ['αβγδεζηθ', 'ικλμνξοπ', 'ρσςτυφχψω'];
  let upper = $state(false);
  const off = $derived(disabled || !target || target.readOnly);

  /** Remplace la sélection du champ (ou rien, au curseur) par `text`, puis prévient le champ. */
  function write(text: string, deleteBefore = false) {
    const el = target;
    if (!el || off) return;
    let start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? start;
    if (deleteBefore && start === end) {
      if (start === 0) return;
      // Recule d'un caractère entier (une lettre accentuée composée compte pour un seul).
      const before = [...el.value.slice(0, start)];
      start -= before[before.length - 1].length;
    }
    el.setRangeText(text, start, end, 'end');
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function letter(l: string) {
    // Le sigma final n'a pas de majuscule propre : Σ sert aux deux.
    write(upper ? (l === 'ς' ? 'Σ' : l.toLocaleUpperCase('el')) : l);
    upper = false;
  }

  /** Garder le focus dans le champ : sur téléphone, le clavier du système ne s'ouvre pas pour autant. */
  function keepFocus(e: PointerEvent) {
    e.preventDefault();
  }
</script>

<button
  type="button"
  class="toggle secondary"
  aria-expanded={greekKeyboard.open}
  disabled={disabled || !target || target.readOnly}
  onclick={() => {
    greekKeyboard.open = !greekKeyboard.open;
    target?.focus();
  }}
>
  ⌨ {greekKeyboard.open ? t('kb.hide') : t('kb.show')}
</button>
{#if greekKeyboard.open}
<div class="kb" role="group" aria-label={t('kb.greek')}>
  {#each ROWS as row (row)}
    <div class="row" lang="el">
      {#each [...row] as l (l)}
        {@const shown = upper ? (l === 'ς' ? 'Σ' : l.toLocaleUpperCase('el')) : l}
        <button type="button" disabled={off} onpointerdown={keepFocus} onclick={() => letter(l)}>{shown}</button>
      {/each}
    </div>
  {/each}
  <div class="row">
    <button type="button" class="wide" class:on={upper} aria-pressed={upper} disabled={off} onpointerdown={keepFocus} onclick={() => (upper = !upper)}>
      ⇧ <span class="visually-hidden">{t('kb.shift')}</span>
    </button>
    <button type="button" class="space" disabled={off} onpointerdown={keepFocus} onclick={() => write(' ')}>{t('kb.space')}</button>
    <button type="button" class="wide" disabled={off} onpointerdown={keepFocus} onclick={() => write('', true)}>
      ⌫ <span class="visually-hidden">{t('kb.backspace')}</span>
    </button>
  </div>
</div>
{/if}

<style>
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
  .space {
    max-inline-size: 14rem;
    flex-grow: 5;
    font-size: 1rem;
  }
  .on {
    border-color: var(--accent);
    background: var(--accent-soft);
  }
</style>

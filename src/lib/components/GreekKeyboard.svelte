<script lang="ts">
  import { applyGreekMark, GREEK_MARKS, type GreekMark } from '$lib/domain/greek';
  import { t } from '$lib/i18n/index.svelte';
  import { greekKeyboard } from './greek-keyboard-state.svelte';

  /**
   * Clavier grec à l'écran, pour les réponses à saisir en lettres grecques.
   * Les lettres suivent l'ordre de l'alphabet, celui qu'on apprend en premier. Chaque touche écrit dans
   * le champ ciblé, à la place du curseur, puis y émet les évènements « input » et « change » : la liaison
   * du champ (bind:value, oninput) et la sauvegarde de la tentative suivent sans rien savoir du clavier.
   * Les touches ne prennent pas le focus. Un bouton masque ou rouvre le clavier (choix retenu pour la
   * session) : masqué, le champ rend la main au clavier du système.
   * En mode complet (`full`, pour les auteurs et l'outil de copie), une rangée de plus pose esprits, accents,
   * iota souscrit et tréma sur la lettre qui précède le curseur (α, puis ̓, puis ́ : ἄ), plus ·, ’ et ϐ
   * (bêta bouclé des éditions françaises, compté comme β à la correction).
   */
  let {
    target,
    disabled = false,
    full = false,
    toggle = true,
  }: {
    /** Champ où écrire (null : clavier inactif). */
    target: HTMLInputElement | HTMLTextAreaElement | null;
    disabled?: boolean;
    /** Mode complet : esprits, accents, iota souscrit, tréma, ponctuation grecque. */
    full?: boolean;
    /** Afficher le bouton qui masque ou rouvre le clavier. */
    toggle?: boolean;
  } = $props();

  const MARKS: readonly GreekMark[] = ['smooth', 'rough', 'acute', 'grave', 'circumflex', 'iota', 'diaeresis'];
  const shown = $derived(!toggle || greekKeyboard.open);

  const ROWS = ['αβγδεζηθ', 'ικλμνξοπ', 'ρσςτυφχψω'];
  let upper = $state(false);
  const off = $derived(disabled || !target || target.readOnly);

  /** Pose un signe sur la lettre qui précède le curseur. */
  function mark(m: GreekMark) {
    const el = target;
    if (!el || off) return;
    const pos = el.selectionStart ?? el.value.length;
    const before = el.value.slice(0, pos);
    const after = applyGreekMark(before, m);
    if (after === before) return;
    el.setRangeText(after, 0, pos, 'end');
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }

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

{#if toggle}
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
{/if}
{#if shown}
<div class="kb" role="group" aria-label={t('kb.greek')}>
  {#each ROWS as row (row)}
    <div class="row" lang="el">
      {#each [...row] as l (l)}
        {@const shown = upper ? (l === 'ς' ? 'Σ' : l.toLocaleUpperCase('el')) : l}
        <button type="button" disabled={off} onpointerdown={keepFocus} onclick={() => letter(l)}>{shown}</button>
      {/each}
    </div>
  {/each}
  {#if full}
    <div class="row marks">
      {#each MARKS as m (m)}
        <button type="button" title={t(`kb.mark.${m}`)} aria-label={t(`kb.mark.${m}`)} disabled={off} onpointerdown={keepFocus} onclick={() => mark(m)}>
          <span aria-hidden="true">◌{GREEK_MARKS[m]}</span>
        </button>
      {/each}
      <button type="button" title={t('kb.anoTeleia')} aria-label={t('kb.anoTeleia')} disabled={off} onpointerdown={keepFocus} onclick={() => write('·')}>·</button>
      <button type="button" title={t('kb.elision')} aria-label={t('kb.elision')} disabled={off} onpointerdown={keepFocus} onclick={() => write('’')}>’</button>
      <button type="button" lang="grc" title={t('kb.betaCurl')} aria-label={t('kb.betaCurl')} disabled={off} onpointerdown={keepFocus} onclick={() => write('ϐ')}>ϐ</button>
    </div>
  {/if}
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
  .marks button {
    font-size: 1.4rem;
  }
  .on {
    border-color: var(--accent);
    background: var(--accent-soft);
  }
</style>

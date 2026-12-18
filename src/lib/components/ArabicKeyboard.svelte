<script lang="ts">
  import { ARABIC_EXTRA, ARABIC_MARKS, ARABIC_ROWS, deleteLastCluster, markKey } from '$lib/domain/arabic';
  import { t } from '$lib/i18n/index.svelte';
  import { greekKeyboard as keyboard } from './greek-keyboard-state.svelte';

  /**
   * Clavier arabe à l'écran : 28 lettres dans l'ordre de l'alphabet (l'alef à droite), hamza et formes voisines,
   * voyelles brèves et signes. Les lettres se relient automatiquement. Il partage avec les autres claviers
   * l'état ouvert ou masqué ; en mode complet (outil de copie), une rangée de ponctuation s'ajoute.
   */
  const MARK_LABELS = ['kb.arabic.mark.0', 'kb.arabic.mark.1', 'kb.arabic.mark.2', 'kb.arabic.mark.3', 'kb.arabic.mark.4', 'kb.arabic.mark.5', 'kb.arabic.mark.6', 'kb.arabic.mark.7'] as const;

  let {
    target,
    full = false,
    toggle = true,
  }: {
    /** Champ où écrire (null : clavier inactif). */
    target: HTMLInputElement | HTMLTextAreaElement | null;
    /** Mode complet : virgule et point d'interrogation arabes, guillemets, tiret. */
    full?: boolean;
    /** Afficher le bouton qui masque ou rouvre le clavier. */
    toggle?: boolean;
  } = $props();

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
      start = deleteLastCluster(el.value.slice(0, start)).length;
    }
    el.setRangeText(text, start, end, 'end');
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
  ⌨ {keyboard.open ? t('kb.arabic.hide') : t('kb.arabic.show')}
</button>
{/if}
{#if !toggle || keyboard.open}
<div class="kb" role="group" aria-label={t('kb.arabic')}>
  {#each ARABIC_ROWS as row (row)}
    <div class="row" dir="rtl" lang="ar">
      {#each [...row] as l (l)}
        <button type="button" disabled={off} onpointerdown={keepFocus} onclick={() => write(l)}>{l}</button>
      {/each}
    </div>
  {/each}
  <div class="row" dir="rtl" lang="ar">
    {#each [...ARABIC_EXTRA] as l (l)}
      <button type="button" disabled={off} onpointerdown={keepFocus} onclick={() => write(l)}>{l}</button>
    {/each}
  </div>
  <div class="row marks" dir="rtl" lang="ar">
    {#each ARABIC_MARKS as m, i (m)}
      <button type="button" title={t(MARK_LABELS[i])} aria-label={t(MARK_LABELS[i])} disabled={off} onpointerdown={keepFocus} onclick={() => write(m)}>{markKey(m)}</button>
    {/each}
  </div>
  <div class="row">
    <button type="button" class="spacebar" disabled={off} onpointerdown={keepFocus} onclick={() => write(' ')}>{t('kb.space')}</button>
    <button type="button" class="wide" disabled={off} onpointerdown={keepFocus} onclick={() => write('', true)}>
      ⌫ <span class="visually-hidden">{t('kb.backspace')}</span>
    </button>
  </div>
  {#if full}
    <div class="row" dir="rtl" lang="ar">
      {#each [...'،؛؟«»—-.:!'] as c (c)}
        <button type="button" disabled={off} onpointerdown={keepFocus} onclick={() => write(c)}>{c}</button>
      {/each}
    </div>
  {/if}
</div>
{/if}

<style>
  .marks button {
    font-size: 1.8rem;
    line-height: 1;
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

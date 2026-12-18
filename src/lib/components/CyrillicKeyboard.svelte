<script lang="ts">
  import { RUSSIAN_ROWS, toggleStress } from '$lib/domain/cyrillic';
  import { t } from '$lib/i18n/index.svelte';
  import { greekKeyboard as keyboard } from './greek-keyboard-state.svelte';

  /**
   * Clavier cyrillique (russe) à l'écran : les 33 lettres dans l'ordre de l'alphabet, avec majuscules (⇧).
   * Il partage avec les autres claviers l'état ouvert ou masqué. En mode complet (outil de copie), une rangée
   * de plus : accent tonique et ponctuation russe.
   */
  let {
    target,
    full = false,
    toggle = true,
  }: {
    /** Champ où écrire (null : clavier inactif). */
    target: HTMLInputElement | HTMLTextAreaElement | null;
    /** Mode complet : accent tonique, guillemets « » et tiret. */
    full?: boolean;
    /** Afficher le bouton qui masque ou rouvre le clavier. */
    toggle?: boolean;
  } = $props();

  let upper = $state(false);
  const letter = (l: string) => (upper ? l.toUpperCase() : l);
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

  function stress() {
    const el = target;
    if (!el || off) return;
    const pos = el.selectionStart ?? el.value.length;
    const before = el.value.slice(0, pos);
    const after = toggleStress(before);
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
  ⌨ {keyboard.open ? t('kb.cyrillic.hide') : t('kb.cyrillic.show')}
</button>
{/if}
{#if !toggle || keyboard.open}
<div class="kb" role="group" aria-label={t('kb.cyrillic')}>
  {#each RUSSIAN_ROWS as row (row)}
    <div class="row" lang="ru">
      {#each [...row] as l (l)}
        <button type="button" disabled={off} onpointerdown={keepFocus} onclick={() => {
            write(letter(l));
            upper = false;
          }}>{letter(l)}</button>
      {/each}
    </div>
  {/each}
  <div class="row">
    <button type="button" class="wide" aria-pressed={upper} disabled={off} onpointerdown={keepFocus} onclick={() => (upper = !upper)}>⇧</button>
    <button type="button" class="spacebar" disabled={off} onpointerdown={keepFocus} onclick={() => write(' ')}>{t('kb.space')}</button>
    <button type="button" class="wide" disabled={off} onpointerdown={keepFocus} onclick={() => write('', true)}>
      ⌫ <span class="visually-hidden">{t('kb.backspace')}</span>
    </button>
  </div>
  {#if full}
    <div class="row" lang="ru">
      <button type="button" title={t('kb.cyrillic.stress')} aria-label={t('kb.cyrillic.stress')} disabled={off} onpointerdown={keepFocus} onclick={stress}>´</button>
      {#each [...'«»—-.,?!:;…'] as c (c)}
        <button type="button" disabled={off} onpointerdown={keepFocus} onclick={() => write(c)}>{c}</button>
      {/each}
    </div>
  {/if}
</div>
{/if}

<style>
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

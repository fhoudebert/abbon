<script lang="ts">
  import { applyPinyinTone, type PinyinTone } from '$lib/domain/pinyin';
  import { t } from '$lib/i18n/index.svelte';
  import { greekKeyboard as keyboard } from './greek-keyboard-state.svelte';

  /**
   * Clavier pinyin à l'écran : lettres en disposition AZERTY (avec ü, sans v) et touches de ton.
   * Le ton se pose après la syllabe (ni, puis 3e ton : nǐ). Même fonctionnement que le clavier grec,
   * avec qui il partage l'état ouvert ou masqué.
   */
  let {
    target,
    full = false,
    toggle = true,
  }: {
    /** Champ où écrire (null : clavier inactif). */
    target: HTMLInputElement | HTMLTextAreaElement | null;
    /** Mode complet (outil de copie) : une rangée de ponctuation en plus. */
    full?: boolean;
    /** Afficher le bouton qui masque ou rouvre le clavier. */
    toggle?: boolean;
  } = $props();

  const ROWS = ['azertyuiop', 'qsdfghjklm', 'wxcübn'];
  const TONES: readonly { tone: PinyinTone; sign: string }[] = [
    { tone: 1, sign: 'ˉ' },
    { tone: 2, sign: 'ˊ' },
    { tone: 3, sign: 'ˇ' },
    { tone: 4, sign: 'ˋ' },
    { tone: 0, sign: '·' },
  ];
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

  function tone(n: PinyinTone) {
    const el = target;
    if (!el || off) return;
    const pos = el.selectionStart ?? el.value.length;
    const before = el.value.slice(0, pos);
    const after = applyPinyinTone(before, n);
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
  ⌨ {keyboard.open ? t('kb.pinyin.hide') : t('kb.pinyin.show')}
</button>
{/if}
{#if !toggle || keyboard.open}
<div class="kb" role="group" aria-label={t('kb.pinyin')}>
  {#each ROWS as row (row)}
    <div class="row" lang="zh-Latn">
      {#each [...row] as l (l)}
        <button type="button" disabled={off} onpointerdown={keepFocus} onclick={() => write(l)}>{l}</button>
      {/each}
    </div>
  {/each}
  <div class="row marks">
    {#each TONES as k (k.tone)}
      <button type="button" title={t(`kb.tone.${k.tone}`)} aria-label={t(`kb.tone.${k.tone}`)} disabled={off} onpointerdown={keepFocus} onclick={() => tone(k.tone)}>
        <span aria-hidden="true">{k.sign}</span>
      </button>
    {/each}
  </div>
  <div class="row">
    <button type="button" class="space" disabled={off} onpointerdown={keepFocus} onclick={() => write(' ')}>{t('kb.space')}</button>
    <button type="button" class="wide" disabled={off} onpointerdown={keepFocus} onclick={() => write('', true)}>
      ⌫ <span class="visually-hidden">{t('kb.backspace')}</span>
    </button>
  </div>
  {#if full}
    <div class="row">
      {#each [..."'-.,?!:;…"] as c (c)}
        <button type="button" disabled={off} onpointerdown={keepFocus} onclick={() => write(c)}>{c}</button>
      {/each}
    </div>
  {/if}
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
    font-size: 1.6rem;
    font-weight: 700;
  }
</style>

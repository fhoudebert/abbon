<script lang="ts">
  import { applyKanaMark, toKatakana, type KanaMark } from '$lib/domain/kana';
  import { t } from '$lib/i18n/index.svelte';
  import { greekKeyboard as keyboard } from './greek-keyboard-state.svelte';

  /**
   * Clavier kana à l'écran, hiragana ou katakana : une colonne par consonne, lignes a, i, u, e, o.
   * Il partage avec les claviers grec et pinyin l'état ouvert ou masqué.
   */
  let {
    target,
    katakana = false,
    full = false,
    toggle = true,
  }: {
    /** Champ où écrire (null : clavier inactif). */
    target: HTMLInputElement | HTMLTextAreaElement | null;
    katakana?: boolean;
    /** Mode complet (outil de copie) : une rangée de ponctuation en plus. */
    full?: boolean;
    /** Afficher le bouton qui masque ou rouvre le clavier. */
    toggle?: boolean;
  } = $props();

  // svelte-ignore state_referenced_locally
  let kata = $state(katakana);
  /** Colonnes a, ka, sa, ta, na, ha, ma, ya, ra, wa ; une espace marque une case vide. */
  const COLUMNS = ['あいうえお', 'かきくけこ', 'さしすせそ', 'たちつてと', 'なにぬねの', 'はひふへほ', 'まみむめも', 'や ゆ よ', 'らりるれろ', 'わ を ん'];
  const CELLS = [0, 1, 2, 3, 4].flatMap((row) => COLUMNS.map((c) => c[row]));
  const show = (c: string) => (kata ? toKatakana(c) : c);
  const MARKS: readonly { mark: KanaMark; sign: string }[] = [
    { mark: 'dakuten', sign: '゛' },
    { mark: 'handakuten', sign: '゜' },
    { mark: 'small', sign: '小' },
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

  function apply(m: KanaMark) {
    const el = target;
    if (!el || off) return;
    const pos = el.selectionStart ?? el.value.length;
    const before = el.value.slice(0, pos);
    const after = applyKanaMark(before, m);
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
  ⌨ {keyboard.open ? t('kb.kana.hide') : t('kb.kana.show')}
</button>
{/if}
{#if !toggle || keyboard.open}
<div class="kb" role="group" aria-label={t('kb.kana')}>
  <div class="row switch">
    <button type="button" class="wide" aria-pressed={!kata} onpointerdown={keepFocus} onclick={() => (kata = false)}>{!kata ? '● ' : ''}ひらがな</button>
    <button type="button" class="wide" aria-pressed={kata} onpointerdown={keepFocus} onclick={() => (kata = true)}>{kata ? '● ' : ''}カタカナ</button>
  </div>
  <div class="grid" lang="ja">
    {#each CELLS as c, i (i)}
      {#if c === ' '}<span></span>{:else}<button type="button" disabled={off} onpointerdown={keepFocus} onclick={() => write(show(c))}>{show(c)}</button>{/if}
    {/each}
  </div>
  <div class="row marks">
    {#each MARKS as k (k.mark)}
      <button type="button" title={t(`kb.kana.${k.mark}`)} aria-label={t(`kb.kana.${k.mark}`)} disabled={off} onpointerdown={keepFocus} onclick={() => apply(k.mark)}>
        <span aria-hidden="true">{k.sign}</span>
      </button>
    {/each}
    <button type="button" title={t('kb.kana.long')} aria-label={t('kb.kana.long')} disabled={off} onpointerdown={keepFocus} onclick={() => write('ー')}>ー</button>
    <button type="button" class="wide" disabled={off} onpointerdown={keepFocus} onclick={() => write('', true)}>
      ⌫ <span class="visually-hidden">{t('kb.backspace')}</span>
    </button>
  </div>
  {#if full}
    <div class="row" lang="ja">
      {#each [...'。、「」？！・～…（）'] as c (c)}
        <button type="button" disabled={off} onpointerdown={keepFocus} onclick={() => write(c)}>{c}</button>
      {/each}
    </div>
  {/if}
</div>
{/if}

<style>
  .row button {
    white-space: nowrap;
  }
  .switch button {
    flex: 0 1 8rem;
    max-inline-size: 8rem;
    font-size: 1rem;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(10, minmax(0, 1fr));
    gap: 2px;
  }
  .grid button {
    min-width: 0;
    padding-inline: 0;
    font-size: 1.25rem;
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
  .marks button {
    font-size: 1.6rem;
    font-weight: 700;
  }
</style>

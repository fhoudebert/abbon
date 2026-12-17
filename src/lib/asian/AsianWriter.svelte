<script lang="ts">
  import { t } from '$lib/i18n/index.svelte';
  import KanaKeyboard from '$lib/components/KanaKeyboard.svelte';
  import PinyinKeyboard from '$lib/components/PinyinKeyboard.svelte';

  /**
   * Claviers pinyin et kana à copier-coller : écrire le pinyin avec ses tons ou du japonais en hiragana et
   * katakana, sans rien installer, puis le coller dans l'éditeur de questions ou un module en Markdown.
   * Pour les caractères (hanzi, kanji), la saisie du système reste nécessaire. Tout reste sur l'appareil.
   */
  type Mode = 'pinyin' | 'kana';
  let mode = $state<Mode>('pinyin');
  let text = $state('');
  let area = $state<HTMLTextAreaElement | null>(null);
  let status = $state('');

  async function copy() {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      status = t('greekTool.copied');
    } catch {
      area?.select();
      status = document.execCommand('copy') ? t('greekTool.copied') : t('atelier.copyFailed');
    }
    area?.focus();
  }

  function clear() {
    text = '';
    status = '';
    area?.focus();
  }
</script>

<div class="tabs" role="group" aria-label={t('asianTool.mode')}>
  <button type="button" class:secondary={mode !== 'pinyin'} aria-pressed={mode === 'pinyin'} onclick={() => (mode = 'pinyin')}>{t('asianTool.pinyin')}</button>
  <button type="button" class:secondary={mode !== 'kana'} aria-pressed={mode === 'kana'} onclick={() => (mode = 'kana')}>{t('asianTool.kana')}</button>
</div>

<label class="label" for="asian-text">{t('asianTool.text')}</label>
<textarea id="asian-text" lang={mode === 'kana' ? 'ja' : 'zh-Latn'} rows="4" spellcheck="false" bind:value={text} bind:this={area}></textarea>
<div class="row">
  <button type="button" onclick={copy} disabled={!text}>{t('atelier.copy')}</button>
  <button type="button" class="secondary" onclick={clear} disabled={!text}>{t('greekTool.clear')}</button>
  <span class="muted" role="status">{status}</span>
</div>

{#if mode === 'pinyin'}
  <PinyinKeyboard target={area} full toggle={false} />
{:else}
  <KanaKeyboard target={area} full toggle={false} />
{/if}

<p class="muted hint">{mode === 'pinyin' ? t('asianTool.helpPinyin') : t('asianTool.helpKana')}</p>
<p class="muted hint">{t('asianTool.helpChars')}</p>

<style>
  .tabs {
    display: flex;
    gap: 0.5rem;
    margin-block: 1rem 0.2rem;
  }
  .label {
    display: block;
    font-weight: 600;
    margin-block: 1rem 0.3rem;
  }
  textarea {
    inline-size: 100%;
    font: inherit;
    font-size: 1.4rem;
    line-height: 1.5;
    padding: 0.5rem 0.7rem;
    color: var(--text);
    background: var(--surface);
    border: 2px solid var(--border);
    border-radius: 8px;
  }
  .row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.6rem;
    margin-block-start: 0.6rem;
  }
  .hint {
    margin-block-start: 1rem;
  }
</style>

<script lang="ts">
  import { t } from '$lib/i18n/index.svelte';
  import ArabicKeyboard from '$lib/components/ArabicKeyboard.svelte';

  /**
   * Clavier arabe à copier-coller : écrire de l'arabe, avec ses voyelles brèves, sans rien installer, puis le
   * coller dans l'éditeur de questions, un module en Markdown, un courriel… Tout reste sur l'appareil.
   */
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

<label class="label" for="arabic-text">{t('arabicTool.text')}</label>
<textarea id="arabic-text" lang="ar" dir="rtl" rows="4" spellcheck="false" bind:value={text} bind:this={area}></textarea>
<div class="row">
  <button type="button" onclick={copy} disabled={!text}>{t('atelier.copy')}</button>
  <button type="button" class="secondary" onclick={clear} disabled={!text}>{t('greekTool.clear')}</button>
  <span class="muted" role="status">{status}</span>
</div>

<ArabicKeyboard target={area} full toggle={false} />

<p class="muted hint">{t('arabicTool.help')}</p>

<style>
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

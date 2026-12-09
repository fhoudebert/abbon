<script lang="ts">
  import { to } from '$lib/site';
  import { t } from '$lib/i18n/index.svelte';
  import GreekKeyboard from '$lib/components/GreekKeyboard.svelte';

  /**
   * Clavier grec polytonique à copier-coller : écrire du grec avec esprits et accents, sans rien installer,
   * puis le coller dans l'éditeur de questions, un module en Markdown, un courriel… Tout reste sur l'appareil.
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

<svelte:head><title>{t('greekTool.title')} — Abbon</title></svelte:head>

<a class="back" href={to('/tools')}>← {t('tools.title')}</a>
<h1>{t('greekTool.title')}</h1>
<p class="muted">{t('greekTool.intro')}</p>

<label class="label" for="greek-text">{t('greekTool.text')}</label>
<textarea id="greek-text" lang="el" rows="4" spellcheck="false" bind:value={text} bind:this={area}></textarea>
<div class="row">
  <button type="button" onclick={copy} disabled={!text}>{t('atelier.copy')}</button>
  <button type="button" class="secondary" onclick={clear} disabled={!text}>{t('greekTool.clear')}</button>
  <span class="muted" role="status">{status}</span>
</div>

<GreekKeyboard target={area} full toggle={false} />

<p class="muted hint">{t('greekTool.help')}</p>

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

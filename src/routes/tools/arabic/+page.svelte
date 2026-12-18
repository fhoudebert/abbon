<script lang="ts">
  import { to } from '$lib/site';
  import { t } from '$lib/i18n/index.svelte';
  import { ARABIC_KEYBOARD_URL, openExternal } from '$lib/links';
  import ArabicWriter from '$lib/arabic/ArabicWriter.svelte';
</script>

<svelte:head><title>{t('arabicTool.title')} — Abbon</title></svelte:head>

<a class="back" href={to('/tools')}>← {t('tools.title')}</a>
<h1>{t('arabicTool.title')}</h1>
<p class="muted">{t('arabicTool.intro')}</p>

<ArabicWriter />

<p class="muted standalone">
  {t('atelier.standalone')}
  <a href={ARABIC_KEYBOARD_URL} target="_blank" rel="noopener noreferrer" onclick={(e) => openExternal(e, ARABIC_KEYBOARD_URL)}>
    {ARABIC_KEYBOARD_URL.replace('https://', '').replace(/\/$/, '')}
  </a>
</p>

<style>
  .standalone {
    margin-block-start: 1.5rem;
    font-size: 0.9rem;
  }
</style>

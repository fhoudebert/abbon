<script lang="ts">
  import { to } from '$lib/site';
  import { t } from '$lib/i18n/index.svelte';
  import { CYRILLIC_KEYBOARD_URL, openExternal } from '$lib/links';
  import CyrillicWriter from '$lib/cyrillic/CyrillicWriter.svelte';
</script>

<svelte:head><title>{t('cyrillicTool.title')} — Abbon</title></svelte:head>

<a class="back" href={to('/tools')}>← {t('tools.title')}</a>
<h1>{t('cyrillicTool.title')}</h1>
<p class="muted">{t('cyrillicTool.intro')}</p>

<CyrillicWriter />

<p class="muted standalone">
  {t('atelier.standalone')}
  <a href={CYRILLIC_KEYBOARD_URL} target="_blank" rel="noopener noreferrer" onclick={(e) => openExternal(e, CYRILLIC_KEYBOARD_URL)}>
    {CYRILLIC_KEYBOARD_URL.replace('https://', '').replace(/\/$/, '')}
  </a>
</p>

<style>
  .standalone {
    margin-block-start: 1.5rem;
    font-size: 0.9rem;
  }
</style>

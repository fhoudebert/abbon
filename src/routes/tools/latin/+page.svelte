<script lang="ts">
  import { to } from '$lib/site';
  import { t } from '$lib/i18n/index.svelte';
  import { LATIN_KEYBOARD_URL, openExternal } from '$lib/links';
  import LatinWriter from '$lib/latin/LatinWriter.svelte';
</script>

<svelte:head><title>{t('latinTool.title')} — Abbon</title></svelte:head>

<a class="back" href={to('/tools')}>← {t('tools.title')}</a>
<h1>{t('latinTool.title')}</h1>
<p class="muted">{t('latinTool.intro')}</p>

<LatinWriter />

<p class="muted standalone">
  {t('atelier.standalone')}
  <a href={LATIN_KEYBOARD_URL} target="_blank" rel="noopener noreferrer" onclick={(e) => openExternal(e, LATIN_KEYBOARD_URL)}>
    {LATIN_KEYBOARD_URL.replace('https://', '').replace(/\/$/, '')}
  </a>
</p>

<style>
  .standalone {
    margin-block-start: 1.5rem;
    font-size: 0.9rem;
  }
</style>

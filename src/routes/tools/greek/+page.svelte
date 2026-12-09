<script lang="ts">
  import { to } from '$lib/site';
  import { t } from '$lib/i18n/index.svelte';
  import { GREEK_KEYBOARD_URL, openExternal } from '$lib/links';
  import GreekWriter from '$lib/greek/GreekWriter.svelte';
</script>

<svelte:head><title>{t('greekTool.title')} — Abbon</title></svelte:head>

<a class="back" href={to('/tools')}>← {t('tools.title')}</a>
<h1>{t('greekTool.title')}</h1>
<p class="muted">{t('greekTool.intro')}</p>

<GreekWriter />

<p class="muted standalone">
  {t('atelier.standalone')}
  <a href={GREEK_KEYBOARD_URL} target="_blank" rel="noopener noreferrer" onclick={(e) => openExternal(e, GREEK_KEYBOARD_URL)}>
    {GREEK_KEYBOARD_URL.replace('https://', '').replace(/\/$/, '')}
  </a>
</p>

<style>
  .standalone {
    margin-block-start: 1.5rem;
    font-size: 0.9rem;
  }
</style>

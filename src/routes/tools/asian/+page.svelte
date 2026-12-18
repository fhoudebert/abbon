<script lang="ts">
  import { to } from '$lib/site';
  import { t } from '$lib/i18n/index.svelte';
  import { ASIAN_KEYBOARD_URL, openExternal } from '$lib/links';
  import AsianWriter from '$lib/asian/AsianWriter.svelte';
</script>

<svelte:head><title>{t('asianTool.title')} — Abbon</title></svelte:head>

<a class="back" href={to('/tools')}>← {t('tools.title')}</a>
<h1>{t('asianTool.title')}</h1>
<p class="muted">{t('asianTool.intro')}</p>

<AsianWriter />

<p class="muted standalone">
  {t('atelier.standalone')}
  <a href={ASIAN_KEYBOARD_URL} target="_blank" rel="noopener noreferrer" onclick={(e) => openExternal(e, ASIAN_KEYBOARD_URL)}>
    {ASIAN_KEYBOARD_URL.replace('https://', '').replace(/\/$/, '')}
  </a>
</p>

<style>
  .standalone {
    margin-block-start: 1.5rem;
    font-size: 0.9rem;
  }
</style>

<script lang="ts">
  import { to } from '$lib/site';
  import { t } from '$lib/i18n/index.svelte';
  import AsianWriter from '$lib/asian/AsianWriter.svelte';
</script>

<svelte:head><title>{t('asianTool.title')} — Abbon</title></svelte:head>

<a class="back" href={to('/tools')}>← {t('tools.title')}</a>
<h1>{t('asianTool.title')}</h1>
<p class="muted">{t('asianTool.intro')}</p>

<AsianWriter />

<script lang="ts">
  import { to } from '$lib/site';
  import { t } from '$lib/i18n/index.svelte';
  import CyrillicWriter from '$lib/cyrillic/CyrillicWriter.svelte';
</script>

<svelte:head><title>{t('cyrillicTool.title')} — Abbon</title></svelte:head>

<a class="back" href={to('/tools')}>← {t('tools.title')}</a>
<h1>{t('cyrillicTool.title')}</h1>
<p class="muted">{t('cyrillicTool.intro')}</p>

<CyrillicWriter />

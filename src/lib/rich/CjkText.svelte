<script lang="ts">
  import { dirOf, splitCjk } from '$lib/domain/han';
  import { useScript } from './script-scope';

  /** Texte dont les passages en chinois ou en japonais reçoivent leur `lang`. Sans espace ajouté. */
  let { value }: { value: string } = $props();
  const script = useScript();
</script>

{#each splitCjk(value, script()) as p, i (i)}{#if p.lang}<span class="han" lang={p.lang} dir={dirOf(p.lang)}>{p.text}</span>{:else}{p.text}{/if}{/each}

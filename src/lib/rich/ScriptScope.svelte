<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { Script } from '$lib/domain/han';
  import { provideScript } from './script-scope';

  /** Pour les listes qui mêlent plusieurs QCM (boîte de révision). */
  let { script, children }: { script: Script | undefined; children: Snippet } = $props();
  provideScript(() => script);
</script>

{@render children()}

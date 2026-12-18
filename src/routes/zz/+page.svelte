<script lang="ts">
  import RichContent from '$lib/rich/RichContent.svelte';
  import ScriptScope from '$lib/rich/ScriptScope.svelte';
  import { cjkLang, dirOf } from '$lib/domain/han';
</script>

<ScriptScope script="ar">
  <p><RichContent value="Que signifie كِتَاب (livre) ? Et « مَدْرَسَة » ?" /></p>
  <p style="font-size:2rem"><RichContent value="ب" /></p>
  <input lang={cjkLang('كتاب', 'ar')} dir={dirOf(cjkLang('كتاب', 'ar'))} value="كتاب" />
</ScriptScope>
<p>Sans balisage : Que signifie كِتَاب ? Et « مَدْرَسَة » ?</p>

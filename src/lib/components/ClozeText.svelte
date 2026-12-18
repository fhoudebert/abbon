<script lang="ts">
  import LatinKeyboard from '$lib/components/LatinKeyboard.svelte';
  import ArabicKeyboard from '$lib/components/ArabicKeyboard.svelte';
  import CyrillicKeyboard from '$lib/components/CyrillicKeyboard.svelte';
  import KanaKeyboard from '$lib/components/KanaKeyboard.svelte';
  import { useScript } from '$lib/rich/script-scope';
  import PinyinKeyboard from '$lib/components/PinyinKeyboard.svelte';
  import CjkText from '$lib/rich/CjkText.svelte';
  import { cjkLang, dirOf } from '$lib/domain/han';
  import GreekKeyboard from '$lib/components/GreekKeyboard.svelte';
  import { greekInputMode } from '$lib/components/greek-keyboard-state.svelte';
  import { clozeSegments, gapExpected, gapOptions } from '$lib/domain/cloze';
  import { shuffled } from '$lib/domain/session';
  import type { Question } from '$lib/domain/types';
  import { t } from '$lib/i18n/index.svelte';

  /**
   * Texte à trous : le texte, avec un champ de saisie ou une liste déroulante à chaque trou.
   * Sert au passage (modifiable), au corrigé et à l'aperçu (figé).
   */
  let {
    question,
    lang,
    fallback,
    values = [],
    locked = false,
    results = null,
    seed = null,
    labelledby,
    onchange,
    oncommit,
  }: {
    question: Question;
    lang: string;
    fallback?: string;
    /** Réponse donnée à chaque trou. */
    values?: readonly (string | null | undefined)[];
    locked?: boolean;
    /** Correction trou par trou (null : pas de correction affichée). */
    results?: readonly boolean[] | null;
    /** Graine du mélange des listes déroulantes (null : ordre alphabétique). */
    seed?: string | null;
    labelledby?: string;
    onchange?: (gap: number, value: string) => void;
    /** Fin de saisie d'un champ (perte du focus) ou choix dans une liste. */
    oncommit?: () => void;
  } = $props();
  const script = useScript();

  const gaps = $derived(question.expected?.gaps ?? []);
  const texts = $derived(question.expected?.text ?? {});
  const shownLang = $derived(texts[lang]?.trim() ? lang : fallback && texts[fallback]?.trim() ? fallback : Object.keys(texts)[0]);
  const segments = $derived(clozeSegments(texts[shownLang ?? ''] ?? ''));
  const options = $derived(
    gaps.map((g, i) => {
      const all = gapOptions(g);
      return seed ? shuffled(all, `${seed}:${i}`) : [...all].sort((a, b) => a.localeCompare(b));
    }),
  );
  const pinyinGaps = $derived(gaps.flatMap((g, i) => (g.kind === 'text' && g.keyboard === 'pinyin' ? [i] : [])));
  const kanaGaps = $derived(gaps.flatMap((g, i) => (g.kind === 'text' && g.keyboard === 'kana' ? [i] : [])));
  const cyrillicGaps = $derived(gaps.flatMap((g, i) => (g.kind === 'text' && g.keyboard === 'cyrillic' ? [i] : [])));
  const arabicGaps = $derived(gaps.flatMap((g, i) => (g.kind === 'text' && g.keyboard === 'arabic' ? [i] : [])));
  const latinGaps = $derived(gaps.flatMap((g, i) => (g.kind === 'text' && g.keyboard === 'latin' ? [i] : [])));
  const label = (i: number) => t('play.gap', { n: i + 1, total: gaps.length });

  /** Champs de saisie, par trou ; le clavier grec écrit dans le dernier trou grec qui a eu le focus. */
  let inputs = $state<(HTMLInputElement | null)[]>([]);
  const greekGaps = $derived(gaps.flatMap((g, i) => (g.kind === 'text' && g.keyboard === 'greek' ? [i] : [])));
  let active = $state<number | null>(null);
  const keyboardTarget = $derived(inputs[active !== null && greekGaps.includes(active) ? active : (greekGaps[0] ?? -1)] ?? null);
</script>

<div class="cloze" role="group" aria-labelledby={labelledby} lang={shownLang}>
  {#each segments as s, k (k)}
    {#if 'text' in s}<CjkText value={s.text} />{:else if gaps[s.gap]}
      {@const i = s.gap}
      {@const gap = gaps[i]}
      {@const wrong = results ? !results[i] : false}
      <span class="gap" class:ok={results?.[i]} class:ko={wrong}>
        {#if gap.kind === 'select'}
          <select
            aria-label={label(i)}
            disabled={locked}
            value={values[i] ?? ''}
            onchange={(e) => {
              onchange?.(i, e.currentTarget.value);
              oncommit?.();
            }}
          >
            <option value="">{t('play.gapChoose')}</option>
            {#each options[i] as o (o)}<option value={o} lang={cjkLang(o, script())}>{o}</option>{/each}
          </select>
        {:else}
          <input
            type="text"
            aria-label={label(i)}
            inputmode={greekInputMode(gap.keyboard !== undefined)}
            lang={gap.keyboard === 'greek' ? 'el' : gap.keyboard === 'cyrillic' ? 'ru' : cjkLang(gap.accepted.join(' '), script())}
            dir={dirOf(cjkLang(gap.accepted.join(' '), script()))}
            bind:this={inputs[i]}
            onfocus={() => (active = i)}
            autocomplete="off"
            autocapitalize="off"
            spellcheck="false"
            readonly={locked}
            value={values[i] ?? ''}
            oninput={(e) => onchange?.(i, e.currentTarget.value)}
            onchange={() => oncommit?.()}
          />
        {/if}
        {#if wrong}<span class="expected"><span aria-hidden="true">→</span> <span class="visually-hidden">{t('review.expected')} :</span> <CjkText value={gapExpected(gap)} /></span>{/if}
      </span>
    {/if}
  {/each}
</div>
{#if greekGaps.length && !locked}<GreekKeyboard target={keyboardTarget} />{/if}
{#if pinyinGaps.length && !locked}<PinyinKeyboard target={inputs[active !== null && pinyinGaps.includes(active) ? active : pinyinGaps[0]] ?? null} />{/if}
{#if kanaGaps.length && !locked}<KanaKeyboard target={inputs[active !== null && kanaGaps.includes(active) ? active : kanaGaps[0]] ?? null} />{/if}
{#if cyrillicGaps.length && !locked}<CyrillicKeyboard target={inputs[active !== null && cyrillicGaps.includes(active) ? active : cyrillicGaps[0]] ?? null} />{/if}
{#if arabicGaps.length && !locked}<ArabicKeyboard target={inputs[active !== null && arabicGaps.includes(active) ? active : arabicGaps[0]] ?? null} />{/if}
{#if latinGaps.length && !locked}<LatinKeyboard target={inputs[active !== null && latinGaps.includes(active) ? active : latinGaps[0]] ?? null} />{/if}

<style>
  .cloze {
    white-space: pre-line;
    line-height: 2.6;
    font-size: 1.1rem;
  }
  .gap {
    display: inline-flex;
    align-items: baseline;
    gap: 0.4rem;
    white-space: nowrap;
  }
  input,
  select {
    font: inherit;
    color: var(--text);
    background: var(--surface);
    border: 2px solid var(--border);
    border-radius: 8px;
    min-block-size: 2.4rem;
    padding: 0.2rem 0.6rem;
  }
  input {
    inline-size: 9em;
    max-inline-size: 60vw;
  }
  .ok input,
  .ok select {
    border-color: var(--ok);
    background: var(--ok-soft);
  }
  .ko input,
  .ko select {
    border-color: var(--bad);
    background: var(--bad-soft);
  }
  .expected {
    font-weight: 600;
    color: var(--ok);
  }
</style>

<script setup lang="ts">
import { computed } from 'vue'
import { changedLines, highlight, withoutImports } from './highlight'

const props = defineProps<{ source: string; compareTo?: string; change: 'added' | 'removed'; label: string }>()
const lines = computed(() => {
  const own = withoutImports(props.source).split('\n')
  const changed = props.compareTo ? changedLines(own, withoutImports(props.compareTo).split('\n')) : new Set<number>()
  // A changed blank line is not worth a coloured stripe.
  return own.map((text, i) => ({ tokens: highlight(text), changed: changed.has(i) && text.trim() !== '' }))
})
</script>

<template>
  <pre tabindex="0" role="region" :aria-label="label"><code><span v-for="(line, n) in lines" :key="n" class="line" :class="line.changed && change"><span class="gutter" aria-hidden="true">{{ line.changed ? (change === 'added' ? '+' : '-') : n + 1 }}</span><span v-for="(t, i) in line.tokens" :key="i" :class="t.kind">{{ t.text }}</span>{{ '\n' }}</span></code></pre>
</template>

<style scoped>
pre { margin: 0; padding-bottom: 20px; overflow: auto; font: 14px/1.7 var(--mono); font-variant-ligatures: none; }
code { display: inline-block; min-width: 100%; font: inherit; }
.line { display: block; padding-right: 20px; }
.gutter { display: inline-block; width: 46px; padding-right: 18px; text-align: right; color: var(--slate); user-select: none; }
.added { background: var(--green-tint); }
.added .gutter { color: var(--green); font-weight: 600; }
.removed { background: var(--red-tint); }
.removed .gutter { color: var(--red); font-weight: 600; }
.keyword { font-weight: 600; }
.string { color: var(--green); }
.comment { color: var(--slate); }
</style>

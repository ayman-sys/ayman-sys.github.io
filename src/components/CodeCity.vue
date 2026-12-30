<script setup lang="ts">
import { computed, ref } from 'vue'

interface Building { path: string; lines: number; x: number; y: number; height: number; kind: string }

const COLUMNS = 6
const HALF_WIDTH = 34
const HALF_DEPTH = 19
const SIZE = 0.8 // How much of its plot a building fills.

const files = __SOURCE_FILES__
const tallest = Math.max(...files.map((f) => f.lines))
const rows = Math.ceil(files.length / COLUMNS)
const LEFT = rows * HALF_WIDTH
const TOP = 150

// Tall buildings go to the back so they do not hide the rest.
const buildings: Building[] = [...files]
  .sort((a, b) => b.lines - a.lines)
  .map((file, i) => {
    const column = i % COLUMNS
    const row = Math.floor(i / COLUMNS)
    return {
      ...file,
      x: LEFT + (column - row) * HALF_WIDTH,
      y: TOP + (column + row) * HALF_DEPTH,
      height: 6 + (file.lines / tallest) * 128,
      kind: file.path.split('.').pop()!,
    }
  })
  .sort((a, b) => a.y - b.y)

const width = (rows + COLUMNS) * HALF_WIDTH
const height = TOP + (rows + COLUMNS) * HALF_DEPTH + 8
const w = HALF_WIDTH * SIZE
const d = HALF_DEPTH * SIZE
const ground = `M${LEFT} ${TOP - 4}L${width} ${TOP + COLUMNS * HALF_DEPTH}L${COLUMNS * HALF_WIDTH} ${height - 4}L0 ${TOP + rows * HALF_DEPTH}Z`

const largest = files.reduce((a, b) => (b.lines > a.lines ? b : a))
const active = ref<Building>()
const label = computed(() => active.value ?? largest)
const total = files.reduce((sum, f) => sum + f.lines, 0)
</script>

<template>
  <figure>
    <svg :viewBox="`0 0 ${width} ${height}`" role="img" :aria-label="`${files.length} source files drawn as buildings. The largest is ${largest.path}, ${largest.lines} lines.`" @pointerleave="active = undefined">
      <path :d="ground" class="ground" />
      <g v-for="b in buildings" :key="b.path" :class="[b.kind, { active: active?.path === b.path }]" :transform="`translate(${b.x} ${b.y})`" @pointerenter="active = b" @click="active = b">
        <path class="left" :d="`M${-w} ${d}L0 ${2 * d}V${2 * d - b.height}L${-w} ${d - b.height}Z`" />
        <path class="right" :d="`M${w} ${d}L0 ${2 * d}V${2 * d - b.height}L${w} ${d - b.height}Z`" />
        <path class="roof" :d="`M0 ${-b.height}L${w} ${d - b.height}L0 ${2 * d - b.height}L${-w} ${d - b.height}Z`" />
      </g>
    </svg>
    <figcaption>
      <p class="file"><b>{{ label.path }}</b> {{ label.lines }} lines</p>
      <p class="soft">The same idea, drawn from this website's source: {{ files.length }} files, {{ total.toLocaleString('en') }} lines. Vue is green, TypeScript blue, CSS pink. Point at a building to see its file.</p>
    </figcaption>
  </figure>
</template>

<style scoped>
figure { width: 100%; max-width: 560px; }
svg { width: 100%; height: auto; }
.ground { fill: var(--light-navy); }
g { --c: #36b295; cursor: pointer; }
.ts { --c: #3a8fc4; }
.css { --c: #b866c4; }
.active { --c: #dfe7ff; }
.roof { fill: color-mix(in srgb, var(--c) 68%, #fff); }
.left { fill: var(--c); }
.right { fill: color-mix(in srgb, var(--c) 62%, #000); }
figcaption { margin-top: 12px; font-size: 16px; }
.file { font: 15px var(--mono); overflow-wrap: anywhere; }
b { font-weight: 600; }
.file + p { margin-top: 6px; max-width: 34em; }
</style>

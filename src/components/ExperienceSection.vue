<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { experience } from '../content/profile'

const selected = ref(0)
const tabs = ref<HTMLButtonElement[]>([])

async function move(step: number) {
  selected.value = (selected.value + step + experience.length) % experience.length
  await nextTick()
  tabs.value[selected.value]?.focus()
}
</script>

<template>
  <section>
    <h2 class="numbered">Where I've worked</h2>
    <div class="inner">
      <div
        class="tabs" role="tablist" aria-label="Companies"
        @keydown.down.prevent="move(1)" @keydown.right.prevent="move(1)" @keydown.up.prevent="move(-1)" @keydown.left.prevent="move(-1)"
      >
        <button
          v-for="(job, i) in experience" :id="`job-tab-${i}`" :key="job.org" ref="tabs" type="button" role="tab"
          :aria-selected="selected === i" :aria-controls="`job-${i}`" :tabindex="selected === i ? 0 : -1" @click="selected = i"
        >{{ job.org }}</button>
      </div>
      <div class="panels">
        <div
          v-for="(job, i) in experience" :id="`job-${i}`" :key="job.org" class="panel" role="tabpanel" tabindex="0"
          :aria-labelledby="`job-tab-${i}`" :class="{ off: selected !== i }"
        >
          <h3>{{ job.role }} <span>@ {{ job.org }}</span></h3>
          <p class="dates">{{ job.dates }}, {{ job.place }}</p>
          <ul>
            <li v-for="point in job.points" :key="point">{{ point }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.inner { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 32px; }
.tabs button {
  display: block; width: 100%; height: 44px; padding: 0 20px;
  border: 0; border-left: 2px solid var(--lightest-navy); background: none;
  color: var(--slate); font: 14px var(--mono); text-align: left; white-space: nowrap; transition: color var(--ease), background var(--ease), border-color var(--ease);
}
.tabs button:hover { background: var(--light-navy); color: var(--green); }
.tabs button[aria-selected='true'] { border-color: var(--green); background: var(--light-navy); color: var(--green); }
/* Both panels share one cell, so switching companies never moves the page. */
.panels { display: grid; }
.panel { grid-area: 1 / 1; padding-top: 8px; }
.off { visibility: hidden; }
h3 { line-height: 1.35; }
h3 span { color: var(--green); }
.dates { margin: 6px 0 24px; font: 14px/1.6 var(--mono); }
li { position: relative; padding-left: 28px; }
li + li { margin-top: 12px; }
li::before { content: '▹'; position: absolute; left: 0; color: var(--green); }
@media (max-width: 700px), (min-width: 960px) and (max-width: 1100px) {
  .inner { grid-template-columns: minmax(0, 1fr); gap: 20px; }
  .tabs { display: flex; }
  .tabs button { flex: 1; padding: 0 8px; border-left: 0; border-bottom: 2px solid var(--lightest-navy); text-align: center; }
}
</style>

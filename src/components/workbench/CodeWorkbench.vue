<script setup lang="ts">
import { computed, ref } from 'vue'
import CodePane from './CodePane.vue'
import { problems, type ProblemId } from './problems'

const selected = ref<ProblemId>('debug')
const version = ref<'before' | 'after'>('before')
const current = computed(() => problems[selected.value])
const showsBefore = computed(() => version.value === 'before' && current.value.before !== undefined)

function select(id: ProblemId) {
  selected.value = id
  version.value = 'before'
}
</script>

<template>
  <section>
    <h2 class="numbered">Live code</h2>
    <p class="lead">Three common problems and how I'd solve them. The code you see is the code running in each demo.</p>
    <div class="bench">
      <div class="tabs" role="group" aria-label="Choose a problem">
        <button v-for="(p, id) in problems" :key="id" type="button" :aria-pressed="selected === id" @click="select(id)">{{ p.tab }}</button>
      </div>
      <div class="body">
        <div class="live">
          <h3>{{ current.title }}</h3>
          <p class="soft">{{ current.detail }}</p>
          <component :is="current.demo" :key="selected" :version="selected === 'debug' ? version : undefined" />
        </div>
        <div class="code">
          <div class="bar">
            <span class="file">{{ current.file }}</span>
            <div v-if="current.before" class="versions" role="group" aria-label="Code version">
              <button type="button" :aria-pressed="version === 'before'" @click="version = 'before'">Before</button>
              <button type="button" :aria-pressed="version === 'after'" @click="version = 'after'">After</button>
            </div>
          </div>
          <CodePane
            :source="showsBefore ? current.before! : current.after"
            :compare-to="showsBefore ? current.after : current.before"
            :change="showsBefore ? 'removed' : 'added'"
            :label="`${current.file} source code`"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.lead { max-width: 40em; margin-bottom: 24px; }
.bench { container-type: inline-size; border: 1px solid var(--lightest-navy); border-radius: 6px; overflow: hidden; }
.tabs { display: flex; gap: 28px; padding: 0 24px; border-bottom: 1px solid var(--lightest-navy); }
.tabs button, .versions button { border: 0; border-bottom: 3px solid transparent; background: none; color: var(--slate); }
.tabs button { min-height: 52px; padding: 3px 0 0; }
.versions { display: flex; gap: 20px; }
.versions button { min-height: 44px; padding: 3px 0 0; font-size: 16px; }
button:hover { color: var(--lightest-slate); }
button[aria-pressed='true'] { border-color: var(--green); color: var(--lightest-slate); font-weight: 500; }
button:focus-visible { outline-offset: -2px; }
.live { padding: 24px; }
.live > p { margin: 6px 0 20px; font-size: 16px; }
.code { display: flex; flex-direction: column; background: var(--light-navy); border-top: 1px solid var(--lightest-navy); }
.bar { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 56px; padding: 0 24px; }
.file { font: 14px var(--mono); color: var(--slate); }
.code pre { max-height: 420px; }
@container (min-width: 820px) {
  .body { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1fr); min-height: 530px; }

  .code { border-top: 0; border-left: 1px solid var(--lightest-navy); }
  .code pre { flex: 1; max-height: 540px; }
}
</style>

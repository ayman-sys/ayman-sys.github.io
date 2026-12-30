<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { createSearch as after } from '../../solutions/search.after'
import { createSearch as before } from '../../solutions/search.before'

const props = defineProps<{ version: 'before' | 'after' }>()

const LIBRARY = ['Node.js', 'Next.js', 'NumPy', 'Nuxt', 'NestJS', 'React', 'Redis', 'Redux', 'Vue', 'Vite', 'Python', 'Pinia', 'Swift', 'MongoDB', 'Electron', 'Express']
const TYPED = ['n', 'no', 'nod', 'node']

interface Request { id: number; query: string; delay: number; returned: number }
const text = ref('')
const requests = ref<Request[]>([])
const shown = ref<{ query: string; results: string[] }>({ query: '', results: [] })
const pending = computed(() => requests.value.some((r) => !r.returned))
const wrong = computed(() => !pending.value && text.value !== '' && shown.value.query !== text.value)

let session = 0
let timers: number[] = []
let search: (query: string) => Promise<void>

function reset() {
  const current = ++session
  timers.forEach(clearTimeout)
  timers = []
  requests.value = []
  shown.value = { query: '', results: [] }
  text.value = ''
  let returned = 0
  const fetchResults = (query: string) =>
    new Promise<string[]>((resolve) => {
      // Short queries match more, so this fake server takes longer over them.
      const delay = Math.max(300, 2000 - query.length * 420)
      const request = { id: requests.value.length, query, delay, returned: 0 }
      requests.value.push(request)
      timers.push(window.setTimeout(() => {
        requests.value[request.id]!.returned = ++returned
        resolve(LIBRARY.filter((name) => name.toLowerCase().includes(query.toLowerCase())))
      }, delay))
    })
  const show = (query: string, results: string[]) => {
    if (current === session) shown.value = { query, results }
  }
  search = (props.version === 'after' ? after : before)(fetchResults, show)
}

function replay() {
  reset()
  TYPED.forEach((query, i) => timers.push(window.setTimeout(() => {
    text.value = query
    void search(query)
  }, 150 * i)))
}

function onInput(event: Event) {
  const query = (event.target as HTMLInputElement).value
  if (!pending.value) reset()
  text.value = query
  if (query) void search(query)
}

onMounted(replay)
onUnmounted(() => timers.forEach(clearTimeout))
watch(() => props.version, replay)
</script>

<template>
  <div class="demo">
    <div class="row">
      <input :value="text" type="text" aria-label="Search the library" placeholder="Type to search" autocomplete="off" spellcheck="false" @input="onInput" />
      <button class="btn" type="button" @click="replay">Type “node”</button>
    </div>
    <ul class="requests" aria-label="Requests sent">
      <li v-for="r in requests.slice(-4)" :key="r.id">
        <span class="query">{{ r.query }}</span>
        <span class="track"><i :style="{ width: `${r.delay / 17}%`, animationDuration: `${r.delay}ms` }" /></span>
        <span class="soft">{{ r.returned ? `reply ${r.returned}` : 'waiting' }}</span>
      </li>
    </ul>
    <div class="outcome" :class="{ wrong, right: !pending && !wrong && text }" role="status">
      <p v-if="pending || !text" class="head">{{ text ? 'Waiting for replies' : 'Type something to search' }}</p>
      <p v-else class="head">{{ wrong ? `Wrong: showing results for “${shown.query}”` : `Correct: showing results for “${shown.query}”` }}</p>
      <p>{{ shown.results.slice(0, 5).join(', ') || (shown.query ? 'No matches' : '\u00a0') }}</p>
    </div>
  </div>
</template>

<style scoped>
.demo { display: grid; gap: 18px; }
.row { display: flex; gap: 8px; }
input { flex: 1; min-height: 44px; padding: 8px 14px; border: 1px solid var(--slate); border-radius: 4px; background: var(--navy); font-size: 17px; }
.requests { display: grid; gap: 8px; align-content: start; min-height: 128px; font-size: 16px; }
.requests li { display: grid; grid-template-columns: 50px minmax(0, 1fr) 62px; gap: 12px; align-items: center; }
.query { font-weight: 600; overflow: hidden; text-overflow: ellipsis; }
.track i { display: block; height: 8px; background: var(--slate); animation: grow linear both; transform-origin: left; }
@keyframes grow { from { transform: scaleX(0); } }
.outcome { padding: 14px 16px; background: var(--light-navy); font-size: 17px; }
.head { font-weight: 600; }
.right { background: var(--green-tint); }
.wrong { background: var(--red-tint); }
.wrong .head { color: var(--red); }
.right .head { color: var(--green); }
</style>

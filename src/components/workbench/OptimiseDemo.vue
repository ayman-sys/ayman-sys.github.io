<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { attachCustomers as after } from '../../solutions/join.after'
import { attachCustomers as before } from '../../solutions/join.before'

const sizes = [2_000, 10_000, 20_000]
const size = ref(10_000)
const running = ref(false)
const times = ref<{ before: number; after: number }>()
const speedup = computed(() => (times.value ? Math.round(times.value.before / Math.max(times.value.after, 0.1)) : 0))
const format = (ms: number) => (ms < 10 ? `${ms.toFixed(1)} ms` : `${Math.round(ms)} ms`)

/** Best of three, so one garbage collection pause does not skew the result. */
function time(run: () => unknown) {
  return Math.min(...[1, 2, 3].map(() => {
    const start = performance.now()
    run()
    return performance.now() - start
  }))
}

async function run() {
  running.value = true
  await new Promise((resolve) => setTimeout(resolve, 30)) // Let the button repaint first.
  const customers = Array.from({ length: size.value }, (_, id) => ({ id, name: `Customer ${id}` }))
  const orders = customers.map((_, id) => ({ id, customerId: (id * 7919) % size.value }))
  times.value = { before: time(() => before(orders, customers)), after: time(() => after(orders, customers)) }
  running.value = false
}
onMounted(run)
</script>

<template>
  <div class="demo">
    <fieldset>
      <legend>Orders and customers</legend>
      <label v-for="s in sizes" :key="s">
        <input v-model="size" type="radio" name="size" :value="s" @change="run" /><span>{{ s.toLocaleString('en') }}</span>
      </label>
    </fieldset>
    <dl v-if="times">
      <div><dt>Before</dt><dd>{{ format(times.before) }}</dd><i class="bar slow" style="width: 100%" /></div>
      <div><dt>After</dt><dd>{{ format(times.after) }}</dd><i class="bar" :style="{ width: `${Math.max(0.6, (times.after / times.before) * 100)}%` }" /></div>
    </dl>
    <p class="result" role="status">{{ times ? `${speedup} times faster` : 'Timing both versions' }}</p>
    <p class="soft">Measured on your device just now, best of three runs.</p>
    <button class="btn" type="button" :disabled="running" @click="run">{{ running ? 'Running' : 'Run again' }}</button>
  </div>
</template>

<style scoped>
.demo { display: grid; gap: 18px; justify-items: start; }
fieldset { width: 100%; margin: 0; padding: 0; border: 0; display: flex; gap: 22px; }
legend { margin-bottom: 2px; font-weight: 500; font-size: 17px; }
label { position: relative; font-size: 17px; color: var(--slate); cursor: pointer; }
label input { position: absolute; inset: 0; opacity: 0; margin: 0; cursor: pointer; }
label span { display: block; padding: 8px 0; border-bottom: 3px solid transparent; }
label input:checked + span { border-color: var(--green); color: var(--lightest-slate); font-weight: 500; }
label input:focus-visible + span { outline: 2px solid var(--green); }
dl { display: grid; gap: 14px; width: 100%; }
dl div { display: grid; grid-template-columns: 1fr auto; gap: 6px; }
dd { font-weight: 600; font-variant-numeric: tabular-nums; }
.bar { grid-column: 1 / -1; height: 10px; background: var(--green); }
.bar.slow { background: var(--red); }
.result { font-size: 26px; font-weight: 600; line-height: 1.25; }
.soft { margin-top: -10px; font-size: 16px; }
</style>

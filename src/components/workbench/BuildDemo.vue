<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import { createOutbox } from '../../solutions/outbox'
import type { OutboxItem } from '../../solutions/types'

const online = ref(true)
const items = ref<OutboxItem[]>([])
const draft = ref('')
const LABELS = { waiting: 'Waiting', sending: 'Sending', saved: 'Saved' }
const SAMPLES = ['Call the client back', 'Review pull request', 'Update release notes', 'Fix login redirect']
let sample = 0

const outbox = createOutbox(
  (text) => new Promise((resolve, reject) => {
    setTimeout(() => (online.value ? resolve() : reject(new Error(`Offline, could not send "${text}"`))), 700)
  }),
  (next) => (items.value = next),
)

function add() {
  outbox.add(draft.value.trim() || SAMPLES[sample++ % SAMPLES.length]!)
  draft.value = ''
}
function toggle() {
  online.value = !online.value
  outbox.setOnline(online.value)
}
onUnmounted(() => outbox.setOnline(false))

outbox.add('Send the invoice')
</script>

<template>
  <div class="demo">
    <div class="row status">
      <p :class="{ on: online }">{{ online ? 'Online' : 'Offline' }}</p>
      <button class="btn" type="button" @click="toggle">{{ online ? 'Go offline' : 'Reconnect' }}</button>
    </div>
    <form class="row" @submit.prevent="add">
      <input v-model="draft" type="text" aria-label="New task" placeholder="Add a task" maxlength="60" autocomplete="off" />
      <button class="btn" type="submit">Add</button>
    </form>
    <ul aria-live="polite">
      <li v-for="item in items.slice(-5).reverse()" :key="item.id">
        <span>{{ item.text }}</span><span :class="item.status">{{ LABELS[item.status] }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.demo { display: grid; gap: 14px; align-content: start; }
.row { display: flex; gap: 8px; align-items: center; justify-content: space-between; }
.status p { font-weight: 600; }
.status p::before { content: ''; display: inline-block; width: 9px; height: 9px; margin-right: 8px; border-radius: 50%; background: var(--red); }
.status p.on::before { background: var(--green); }
input { flex: 1; min-height: 44px; padding: 8px 14px; border: 1px solid var(--slate); border-radius: 4px; background: var(--navy); font-size: 17px; }
li { display: flex; justify-content: space-between; gap: 16px; padding-block: 11px; border-bottom: 1px solid var(--lightest-navy); font-size: 17px; }
li span:first-child { overflow-wrap: anywhere; }
li span:last-child { font-weight: 600; color: var(--slate); }
li span.saved { color: var(--green); }
li span.sending { color: var(--lightest-slate); }
</style>

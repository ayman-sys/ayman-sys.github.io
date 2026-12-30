<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { sections } from '../content/sections'

const menu = ref<HTMLDialogElement>()
const close = () => menu.value?.close()
const wide = window.matchMedia('(min-width: 960px)')
onMounted(() => wide.addEventListener('change', close))
onUnmounted(() => wide.removeEventListener('change', close))
</script>

<template>
  <button class="open" type="button" aria-label="Open menu" @click="menu?.showModal()"><i /><i /><i /></button>
  <dialog ref="menu" aria-label="Menu" @click.self="close">
    <nav aria-label="Sections">
      <button class="close" type="button" aria-label="Close menu" @click="close">
        <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" /></svg>
      </button>
      <ol>
        <li v-for="s in sections" :key="s.id"><a :href="`#${s.id}`" @click="close">{{ s.label }}</a></li>
      </ol>
    </nav>
  </dialog>
</template>

<style scoped>
.open { position: absolute; top: 16px; right: 16px; z-index: 10; display: grid; gap: 6px; padding: 14px 12px; border: 1px solid var(--lightest-navy); border-radius: 4px; background: var(--navy); }
.open i { width: 24px; height: 2px; background: var(--green); }
@media (min-width: 960px) { .open { display: none; } }
dialog {
  width: min(75vw, 320px); height: 100dvh; max-width: none; max-height: none; margin: 0 auto 0 0; padding: 0;
  border: 0; background: var(--light-navy); color: var(--lightest-slate); box-shadow: 10px 0 30px -15px var(--navy-shadow);
}
dialog::backdrop { background: rgb(2 12 27 / 0.7); }
dialog[open] { animation: slide var(--ease); }
@keyframes slide { from { transform: translateX(-100%); } }
nav { min-height: 100%; padding: 16px 28px 40px; font: 17px var(--mono); }
.close { margin-left: -8px; padding: 8px; border: 0; background: none; color: var(--green); }
ol { counter-reset: item; margin-top: 28px; }
li a { display: block; padding: 14px 0; }
li a::before { counter-increment: item; content: '0' counter(item) '.'; margin-right: 14px; color: var(--green); }
</style>

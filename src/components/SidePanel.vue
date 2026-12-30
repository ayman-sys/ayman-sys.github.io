<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { profile } from '../content/profile'
import { sections } from '../content/sections'

const active = ref(sections[0]!.id)

/** The current section is the last one whose top has passed the upper third of the window. */
function update() {
  const page = document.documentElement
  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= page.scrollHeight - 4) {
    active.value = sections.at(-1)!.id
    return
  }
  const passed = sections.filter(({ id }) => {
    const top = document.getElementById(id)?.getBoundingClientRect().top
    return top !== undefined && top < window.innerHeight / 3
  })
  active.value = (passed.at(-1) ?? sections[0]!).id
}
onMounted(() => {
  update()
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
})
onUnmounted(() => {
  window.removeEventListener('scroll', update)
  window.removeEventListener('resize', update)
})
</script>

<template>
  <header>
    <div>
      <h1>{{ profile.name }}</h1>
      <p class="role">Full Stack Engineer</p>
      <p class="line">I solve problems with code: building it, speeding it up and fixing it.</p>
    </div>
    <nav aria-label="Sections">
      <ol>
        <li v-for="s in sections" :key="s.id">
          <a :href="`#${s.id}`" :aria-current="active === s.id || undefined"><i />{{ s.label }}</a>
        </li>
      </ol>
    </nav>
    <div class="links">
      <a class="btn" :href="profile.resume" target="_blank" rel="noopener">Resume</a>
      <a class="icon" :href="profile.linkedin" aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>
      </a>
      <a class="icon" :href="`mailto:${profile.email}`" aria-label="Email">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m2 7 10 6 10-6" /></svg>
      </a>
    </div>
  </header>
</template>

<style scoped>
header { position: sticky; top: 0; display: flex; flex-direction: column; gap: 56px; height: 100vh; height: 100dvh; padding: 88px 8px 48px 4px; overflow-y: auto; scrollbar-width: none; }
h1 { font-size: 42px; line-height: 1.12; letter-spacing: -0.02em; }
.role { margin-top: 10px; color: var(--lightest-slate); font-size: 20px; }
.line { max-width: 270px; margin-top: 14px; color: var(--light-slate); }
nav { font: 14px var(--mono); }
ol { counter-reset: item; }
nav a { display: flex; align-items: center; padding: 11px 0; color: var(--slate); }
nav a::before { counter-increment: item; content: '0' counter(item) '.'; color: var(--green); }
nav i { width: 28px; height: 1px; margin: 0 14px; background: var(--slate); transition: width var(--ease), background var(--ease); }
nav a:hover, nav a[aria-current] { color: var(--lightest-slate); }
nav a:hover i, nav a[aria-current] i { width: 60px; background: var(--green); }
.links { display: flex; align-items: center; gap: 12px; margin-top: auto; }
.btn { margin-right: 8px; }
.icon { padding: 10px; color: var(--light-slate); }
.icon:hover { color: var(--green); }
svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
@media (max-height: 640px) { header { gap: 32px; padding-block: 48px 28px; } nav a { padding-block: 8px; } }
/* Too narrow for two columns: the panel becomes the page intro and MobileMenu takes over navigation. */
@media (max-width: 959px) {
  header { position: static; height: auto; gap: 32px; padding: 72px 0 24px; }
  nav { display: none; }
  .line { max-width: 24em; }
  .links { margin-top: 0; }
}
</style>

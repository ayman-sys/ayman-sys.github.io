<script setup lang="ts">
import { projects } from '../content/profile'
import CodeCity from './CodeCity.vue'
</script>

<template>
  <section>
    <h2 class="numbered">Things I've built</h2>
    <article class="featured">
      <CodeCity />
      <div>
        <p class="overline">Side project</p>
        <h3>CodeCity</h3>
        <p class="about">
          A VS Code extension that draws your codebase as a 3D city. You can orbit it, click a building to open the file,
          and switch views to see complexity, recent activity and possible dead code.
        </p>
        <ul class="tech"><li v-for="t in ['TypeScript', 'Three.js', 'Babel', 'Git', 'VS Code API']" :key="t">{{ t }}</li></ul>
      </div>
    </article>
    <ul class="cards">
      <li v-for="project in projects" :key="project.name">
        <p class="overline">{{ project.where }}</p>
        <h3>{{ project.name }}</h3>
        <p>{{ project.summary }}</p>
        <ul class="tech"><li v-for="t in project.stack" :key="t">{{ t }}</li></ul>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.overline { margin-bottom: 8px; color: var(--green); font: 14px var(--mono); }
.featured { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 6fr); gap: 40px; align-items: center; }
.featured h3 { font-size: clamp(24px, 5vw, 28px); }
.about { margin: 20px 0; padding: 24px; border-radius: 4px; background: var(--light-navy); box-shadow: 0 10px 30px -15px var(--navy-shadow); }
.cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; margin-top: 72px; }
.cards > li { display: flex; flex-direction: column; padding: 32px 28px; border-radius: 4px; background: var(--light-navy); box-shadow: 0 10px 30px -15px var(--navy-shadow); }
/* The side project gets its own row, with the two company projects side by side below it. */
.cards > li:first-child { grid-column: 1 / -1; }
.cards h3 + p { max-width: 36em;  margin: 10px 0 22px; }
.cards .tech { margin-top: auto; }
@media (max-width: 1240px) { .featured { grid-template-columns: minmax(0, 1fr); gap: 32px; } .cards { margin-top: 48px; } }
@media (max-width: 600px) { .cards { grid-template-columns: minmax(0, 1fr); } }
</style>

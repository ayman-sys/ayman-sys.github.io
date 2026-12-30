<script setup lang="ts">
import { profile } from '../content/profile'
</script>

<template>
  <section>
    <p class="overline numbered">What's next?</p>
    <h2>Get in touch</h2>
    <p>
      If you're hiring for a full stack or frontend role, or have a problem that needs solving, send me an email. You can
      also find me on <a :href="profile.linkedin">LinkedIn</a>.
    </p>
    <a class="btn big" :href="`mailto:${profile.email}`">{{ profile.email }}</a>
  </section>
</template>

<style scoped>
section { padding-bottom: 96px; }
.overline { margin-bottom: 20px; color: var(--green); font: 16px var(--mono); }
.overline::before { font-size: 16px; }
.overline::after { content: none; }
h2 { margin-bottom: 16px; font-size: clamp(36px, 6vw, 50px); }
h2 + p { max-width: 34em; }
.btn { margin-top: 32px; }
@media (max-width: 480px) { .btn { padding-inline: 16px; } }
</style>

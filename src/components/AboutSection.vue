<script setup lang="ts">
import { skills } from '../content/profile'
</script>

<template>
  <section>
    <h2 class="numbered">About me</h2>
    <div class="text">
      <p>
        I'm a full stack engineer with 4 years of experience building web, desktop and mobile apps. Right now I own the
        frontend of a production desktop app at Lincode Labs.
      </p>
      <p>
        I like taking a problem from a vague report to a working fix. Some days that means building a feature from
        scratch, and other days it means finding out why an app is slow or why it only breaks on one machine.
      </p>
      <p>
        I work across the stack: Vue and React on the frontend, Node.js and Flask on the backend, Electron on the
        desktop and Swift on iOS. I'm based in Aurangabad, India, and have a B.Tech in Computer Science and Engineering
        from Dr. Babasaheb Ambedkar Technological University (2019 to 2023, CGPA 8.34).
      </p>
      <p>Here is what I work with:</p>
    </div>
    <dl>
      <div v-for="row in skills" :key="row.group">
        <dt>{{ row.group }}</dt>
        <dd>{{ row.items }}</dd>
      </div>
    </dl>
  </section>
</template>

<style scoped>
.text { display: grid; gap: 16px; max-width: 680px; }
dl { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(230px, 100%), 1fr)); gap: 26px 40px; margin-top: 28px; }
dt { color: var(--green); font: 14px/1.6 var(--mono); }
dd { margin-top: 4px; font-size: 17px; line-height: 1.5; }
</style>

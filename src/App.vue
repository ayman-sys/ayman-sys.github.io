<script setup lang="ts">
import AboutSection from './components/AboutSection.vue'
import ContactSection from './components/ContactSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import MobileMenu from './components/MobileMenu.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import SidePanel from './components/SidePanel.vue'
import SiteFooter from './components/SiteFooter.vue'
import CodeWorkbench from './components/workbench/CodeWorkbench.vue'
</script>

<template>
  <a class="skip" href="#about">Skip to content</a>
  <MobileMenu />
  <div class="page">
    <SidePanel />
    <div>
      <main>
        <AboutSection id="about" />
        <CodeWorkbench id="code" />
        <ExperienceSection id="experience" />
        <ProjectsSection id="projects" />
        <ContactSection id="contact" />
      </main>
      <SiteFooter />
    </div>
  </div>
</template>

<style scoped>
.skip { position: fixed; top: 0; left: 0; z-index: 20; padding: 14px 18px; background: var(--green); color: var(--navy); }
.skip:not(:focus) { transform: translateY(-100%); }
.page { display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: 64px; max-width: 1360px; margin: 0 auto; padding: 0 48px; }
@media (max-width: 959px) { .page { display: block; max-width: 760px; padding: 0 clamp(22px, 6vw, 50px); } }
</style>

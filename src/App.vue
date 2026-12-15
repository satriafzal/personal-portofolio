<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import Navbar from './components/Navbar.vue';
import Hero from './components/Hero.vue';
import AboutView from './views/AboutView.vue';
import Skills from './views/Skills.vue';
import Myjourney from './views/Myjourney.vue';
import Project from './views/Project.vue';
import Certificate from './views/Certificate.vue';
import Contact from './views/Contact.vue';
import Footer from './components/Footer.vue';
import Experience from './views/Experience.vue';
import Education from './views/Education.vue';

const scrollProgress = ref(0);
let rafId = null;

const updateScrollProgress = () => {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.value = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
  rafId = null;
};

const handleScroll = () => {
  if (rafId === null) {
    rafId = window.requestAnimationFrame(updateScrollProgress);
  }
};

onMounted(() => {
  updateScrollProgress();
  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', handleScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  window.removeEventListener('resize', handleScroll);
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId);
  }
});
</script>

<template>
  <div class="relative min-h-screen bg-[#120c1f] text-slate-100 font-sans antialiased overflow-x-hidden selection:bg-purple-500 selection:text-white">
    <!-- Top Scroll Progress Bar -->
    <div class="fixed top-0 left-0 right-0 h-[3px] z-[55] pointer-events-none bg-slate-900/30">
      <div
        class="h-full w-full origin-left bg-gradient-to-r from-purple-500 via-indigo-500 to-fuchsia-400 shadow-[0_0_10px_rgba(168,85,247,0.75)] will-change-transform"
        :style="{ transform: `scaleX(${scrollProgress})` }"
      ></div>
    </div>

    <!-- Subtle Fixed Background Grid/Dot & Ambient Glow -->
    <div class="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <!-- Subtle Dot Matrix Pattern -->
      <div class="bg-dot-pattern absolute inset-0 opacity-80"></div>
      <!-- Soft Ambient Glow Orbs -->
      <div class="absolute -top-24 -right-24 w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] bg-indigo-600/12 rounded-full blur-[130px]"></div>
      <div class="absolute top-1/2 -left-32 w-[380px] h-[380px] sm:w-[520px] sm:h-[520px] bg-purple-700/10 rounded-full blur-[140px]"></div>
      <div class="absolute -bottom-32 right-1/4 w-[400px] h-[400px] bg-fuchsia-600/8 rounded-full blur-[140px]"></div>
    </div>

    <Navbar />
    <main class="relative z-10">
      <Hero />
      <AboutView />
      <Education/>
      <Experience/>
      <Myjourney />
      <Skills />
      <Project />
      <Certificate />
      <Contact />
    </main>
    <Footer />
  </div>
</template>

<style>
html {
  scroll-behavior: smooth;
}

.bg-dot-pattern {
  background-image:
    radial-gradient(rgba(168, 85, 247, 0.16) 1px, transparent 1px),
    linear-gradient(to right, rgba(168, 85, 247, 0.035) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(168, 85, 247, 0.035) 1px, transparent 1px);
  background-size: 28px 28px, 56px 56px, 56px 56px;
  mask-image: radial-gradient(ellipse 90% 80% at 50% 45%, #000 55%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 90% 80% at 50% 45%, #000 55%, transparent 100%);
}
</style>
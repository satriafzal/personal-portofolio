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

    <!-- Subtle Fixed Background Grid/Dot & Ambient Glow (GPU-friendly radial gradients) -->
    <div class="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <!-- Subtle Dot Matrix Pattern -->
      <div class="bg-dot-pattern absolute inset-0 opacity-80"></div>
      <!-- Soft Ambient Glow Orbs (pure radial-gradient, zero blur filter cost) -->
      <div class="ambient-orb-top-right absolute -top-36 -right-36 w-[520px] h-[520px] sm:w-[760px] sm:h-[760px]"></div>
      <div class="ambient-orb-mid-left absolute top-1/3 -left-44 w-[480px] h-[480px] sm:w-[700px] sm:h-[700px]"></div>
      <div class="ambient-orb-bottom-right absolute -bottom-44 right-1/4 w-[500px] h-[500px] sm:w-[680px] sm:h-[680px]"></div>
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

.ambient-orb-top-right {
  background: radial-gradient(circle, rgba(79, 70, 229, 0.16) 0%, rgba(79, 70, 229, 0.05) 40%, transparent 70%);
}

.ambient-orb-mid-left {
  background: radial-gradient(circle, rgba(126, 34, 206, 0.14) 0%, rgba(126, 34, 206, 0.04) 40%, transparent 70%);
}

.ambient-orb-bottom-right {
  background: radial-gradient(circle, rgba(192, 38, 211, 0.11) 0%, rgba(192, 38, 211, 0.03) 40%, transparent 70%);
}
</style>
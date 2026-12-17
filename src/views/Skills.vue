<template>
    <section ref="skillsRef" class="py-20 sm:py-28 relative z-20" id="skills">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <!-- Header Section -->
            <div class="gsap-header opacity-0 mb-12 sm:mb-16">
                <p class="text-purple-600 dark:text-purple-400 font-semibold text-sm tracking-wider uppercase mb-1">
                    My Expertise
                </p>
                <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    Personal Skills
                </h2>
            </div>

            <!-- Skills Cards Grid (4 Compact Columns on Desktop) -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">

                <!-- CARD FRONTEND -->
                <div class="gsap-card opacity-0">
                    <div
                        class="h-full flex flex-col p-5 sm:p-6 bg-white/85 dark:bg-slate-900/60 border border-purple-200/70 dark:border-purple-500/10 border-t-2 border-t-transparent hover:border-t-purple-600 dark:hover:border-t-purple-500 hover:border-purple-300 dark:hover:border-purple-500/30 rounded-2xl backdrop-blur-md shadow-lg shadow-purple-500/5 dark:shadow-none transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-purple-500/15 dark:hover:shadow-purple-500/10">
                        <h3 class="text-slate-900 dark:text-white text-lg font-bold mb-5 text-center border-b border-purple-100 dark:border-slate-800 pb-3">
                            Frontend
                        </h3>
                        <div class="flex justify-center flex-wrap gap-3 my-auto">
                            <div v-for="skill in frontendSkills" :key="skill.name"
                                class="relative group/skill p-2.5 bg-purple-50/70 dark:bg-slate-950/60 border border-purple-200/70 dark:border-slate-800/80 rounded-xl hover:border-purple-400 dark:hover:border-purple-500/40 hover:scale-110 transition-all duration-300 flex items-center justify-center w-12 h-12 shadow-sm dark:shadow-none"
                                :title="skill.name">
                                <img :src="skill.icon" :alt="skill.name" width="28" height="28" loading="lazy" decoding="async" class="w-7 h-7 object-contain">
                                <span class="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-slate-900 dark:bg-purple-600 text-white text-[10px] font-medium whitespace-nowrap opacity-0 group-hover/skill:opacity-100 transition-opacity duration-200 shadow-md z-10">
                                    {{ skill.name }}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- CARD BACKEND -->
                <div class="gsap-card opacity-0">
                    <div
                        class="h-full flex flex-col p-5 sm:p-6 bg-white/85 dark:bg-slate-900/60 border border-purple-200/70 dark:border-purple-500/10 border-t-2 border-t-transparent hover:border-t-purple-600 dark:hover:border-t-purple-500 hover:border-purple-300 dark:hover:border-purple-500/30 rounded-2xl backdrop-blur-md shadow-lg shadow-purple-500/5 dark:shadow-none transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-purple-500/15 dark:hover:shadow-purple-500/10">
                        <h3 class="text-slate-900 dark:text-white text-lg font-bold mb-5 text-center border-b border-purple-100 dark:border-slate-800 pb-3">
                            Backend & Database
                        </h3>
                        <div class="flex justify-center flex-wrap gap-3 my-auto">
                            <div v-for="skill in backendSkills" :key="skill.name"
                                class="relative group/skill p-2.5 bg-purple-50/70 dark:bg-slate-950/60 border border-purple-200/70 dark:border-slate-800/80 rounded-xl hover:border-purple-400 dark:hover:border-purple-500/40 hover:scale-110 transition-all duration-300 flex items-center justify-center w-12 h-12 shadow-sm dark:shadow-none"
                                :title="skill.name">
                                <img :src="skill.icon" :alt="skill.name" width="28" height="28" loading="lazy" decoding="async" class="w-7 h-7 object-contain">
                                <span class="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-slate-900 dark:bg-purple-600 text-white text-[10px] font-medium whitespace-nowrap opacity-0 group-hover/skill:opacity-100 transition-opacity duration-200 shadow-md z-10">
                                    {{ skill.name }}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- CARD AI & AGENTS -->
                <div class="gsap-card opacity-0">
                    <div
                        class="h-full flex flex-col p-5 sm:p-6 bg-white/85 dark:bg-slate-900/60 border border-purple-200/70 dark:border-purple-500/10 border-t-2 border-t-transparent hover:border-t-purple-600 dark:hover:border-t-purple-500 hover:border-purple-300 dark:hover:border-purple-500/30 rounded-2xl backdrop-blur-md shadow-lg shadow-purple-500/5 dark:shadow-none transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-purple-500/15 dark:hover:shadow-purple-500/10">
                        <h3 class="text-slate-900 dark:text-white text-lg font-bold mb-5 text-center border-b border-purple-100 dark:border-slate-800 pb-3">
                            AI & Agents
                        </h3>
                        <div class="flex justify-center flex-wrap gap-3 my-auto">
                            <div v-for="skill in aiSkills" :key="skill.name"
                                class="relative group/skill p-2.5 bg-purple-50/70 dark:bg-slate-950/60 border border-purple-200/70 dark:border-slate-800/80 rounded-xl hover:border-purple-400 dark:hover:border-purple-500/40 hover:scale-110 transition-all duration-300 flex items-center justify-center w-12 h-12 shadow-sm dark:shadow-none"
                                :title="skill.name">
                                <!-- Custom crisp SVG for Antigravity -->
                                <svg v-if="skill.custom === 'antigravity'" class="w-7 h-7" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                                    <defs>
                                        <linearGradient id="agyGrad" x1="4" y1="28" x2="28" y2="4" gradientUnits="userSpaceOnUse">
                                            <stop offset="0%" stop-color="#38bdf8" />
                                            <stop offset="50%" stop-color="#818cf8" />
                                            <stop offset="100%" stop-color="#c084fc" />
                                        </linearGradient>
                                    </defs>
                                    <path d="M16 4L5.5 26.5C5.1 27.3 5.9 28.2 6.7 27.8L14 24.2C15.3 23.6 16.7 23.6 18 24.2L25.3 27.8C26.1 28.2 26.9 27.3 26.5 26.5L16 4Z" stroke="url(#agyGrad)" stroke-width="2.4" stroke-linejoin="round" fill="url(#agyGrad)" fill-opacity="0.16" />
                                    <circle cx="16" cy="14.5" r="2.6" fill="url(#agyGrad)" />
                                </svg>
                                <img v-else :src="skill.icon" :alt="skill.name" width="28" height="28" loading="lazy" decoding="async" class="w-7 h-7 object-contain">
                                <span class="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-slate-900 dark:bg-purple-600 text-white text-[10px] font-medium whitespace-nowrap opacity-0 group-hover/skill:opacity-100 transition-opacity duration-200 shadow-md z-10">
                                    {{ skill.name }}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- CARD TOOLS -->
                <div class="gsap-card opacity-0">
                    <div
                        class="h-full flex flex-col p-5 sm:p-6 bg-white/85 dark:bg-slate-900/60 border border-purple-200/70 dark:border-purple-500/10 border-t-2 border-t-transparent hover:border-t-purple-600 dark:hover:border-t-purple-500 hover:border-purple-300 dark:hover:border-purple-500/30 rounded-2xl backdrop-blur-md shadow-lg shadow-purple-500/5 dark:shadow-none transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-purple-500/15 dark:hover:shadow-purple-500/10">
                        <h3 class="text-slate-900 dark:text-white text-lg font-bold mb-5 text-center border-b border-purple-100 dark:border-slate-800 pb-3">
                            Tools
                        </h3>
                        <div class="flex justify-center flex-wrap gap-3 my-auto">
                            <div v-for="skill in toolsSkills" :key="skill.name"
                                class="relative group/skill p-2.5 bg-purple-50/70 dark:bg-slate-950/60 border border-purple-200/70 dark:border-slate-800/80 rounded-xl hover:border-purple-400 dark:hover:border-purple-500/40 hover:scale-110 transition-all duration-300 flex items-center justify-center w-12 h-12 shadow-sm dark:shadow-none"
                                :title="skill.name">
                                <img :src="skill.icon" :alt="skill.name" width="28" height="28" loading="lazy" decoding="async" class="w-7 h-7 object-contain"
                                    :class="{ 'dark:invert dark:brightness-200': skill.name === 'GitHub' }">
                                <span class="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-slate-900 dark:bg-purple-600 text-white text-[10px] font-medium whitespace-nowrap opacity-0 group-hover/skill:opacity-100 transition-opacity duration-200 shadow-md z-10">
                                    {{ skill.name }}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const skillsRef = ref(null)
let ctx

const frontendSkills = [
    { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
    { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
    { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
    { name: 'Vue.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg' },
    { name: 'Bootstrap', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg' },
    { name: 'Tailwind', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' }
]

const backendSkills = [
    { name: 'Laravel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg' },
    { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg' },
    { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
]

const aiSkills = [
    { name: 'Antigravity', custom: 'antigravity' },
    { name: 'Claude', icon: 'https://cdn.simpleicons.org/claude/D97757' },
    { name: 'Gemini', icon: 'https://cdn.simpleicons.org/googlegemini/8E75B2' },
]

const toolsSkills = [
    { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg' },
    { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg' },
    { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg' },
    { name: 'Postman', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg' },
    { name: 'Discord', icon: 'https://cdn.simpleicons.org/discord/5865F2' },
    { name: 'Firebase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg' }
]

onMounted(() => {
    ctx = gsap.context(() => {
        gsap.fromTo('.gsap-header',
            { opacity: 0, x: -50 },
            {
                scrollTrigger: {
                    trigger: '.gsap-header',
                    start: 'top 85%'
                },
                opacity: 1,
                x: 0,
                duration: 1,
                ease: 'power3.out'
            }
        )

        gsap.fromTo('.gsap-card',
            { opacity: 0, y: 50 },
            {
                scrollTrigger: {
                    trigger: '.gsap-card',
                    start: 'top 80%'
                },
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.2, 
                ease: 'back.out(1.2)'
            }
        )
    }, skillsRef.value)
})

onUnmounted(() => {
    if (ctx) ctx.revert()
})
</script>
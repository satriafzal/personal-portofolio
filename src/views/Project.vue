<template>
    <section ref="projectsRef" class="py-20 sm:py-28 relative z-20" id="projects">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <!-- Header Section -->
            <div class="gsap-header opacity-0 mb-12 sm:mb-16">
                <p class="text-purple-600 dark:text-purple-400 font-semibold text-sm tracking-wider uppercase mb-1">
                    My Portfolio
                </p>
                <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    Selected Projects
                </h2>
            </div>

            <!-- Featured Projects Grid (Hanya 3: ID 4 - 6) -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
                <div v-for="project in featuredProjects" :key="project.id" class="gsap-project opacity-0">
                    <div
                        class="h-full flex flex-col bg-white/85 dark:bg-slate-900/60 border border-purple-200/70 dark:border-purple-500/10 border-t-2 border-t-transparent hover:border-t-purple-600 dark:hover:border-t-purple-500 hover:border-purple-300 dark:hover:border-purple-500/30 rounded-2xl overflow-hidden backdrop-blur-md shadow-lg shadow-purple-500/5 dark:shadow-none transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-500/15 dark:hover:shadow-purple-500/10 group cursor-pointer"
                        @click="openModal(project)">

                        <!-- Thumbnail Gambar -->
                        <div class="h-52 w-full overflow-hidden bg-slate-100 dark:bg-slate-950 relative">
                            <!-- Overlay Skeleton Loading Biar Gambar Ga Patah Pas Load -->
                            <div class="absolute inset-0 bg-purple-100 dark:bg-slate-800 animate-pulse -z-10"></div>
                            <img :src="project.images?.[0]" :alt="project.title"
                                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" decoding="async"/>
                        </div>

                        <!-- Project Content -->
                        <div class="p-6 flex flex-col flex-grow">
                            <h3 class="text-slate-900 dark:text-white text-xl font-bold mb-3 group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors">
                                {{ project.title }}
                            </h3>

                            <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">
                                {{ project.desc }}
                            </p>

                            <!-- Tech Badges -->
                            <div class="flex flex-wrap gap-2 mb-6 mt-auto">
                                <span v-for="tech in project.tech" :key="tech"
                                    class="bg-purple-100/80 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300 text-xs font-semibold px-3 py-1 rounded-full border border-purple-200 dark:border-purple-500/20">
                                    {{ tech }}
                                </span>
                            </div>

                            <!-- View Project Button -->
                            <button type="button" @click.stop="openModal(project)"
                                class="text-purple-600 dark:text-purple-300 hover:text-purple-700 dark:hover:text-purple-200 text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-200 self-start group/btn cursor-pointer">
                                View Project
                                <svg class="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform duration-200"
                                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M5 12h14m-7-7l7 7-7 7"></path>
                                </svg>
                            </button>
                        </div>

                    </div>
                </div>
            </div>

            <!-- View All Button -->
            <div class="gsap-btn opacity-0 flex justify-center">
                <button type="button" @click="openListModal"
                    class="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white/90 dark:bg-slate-900/80 border border-purple-300 dark:border-purple-500/30 text-purple-700 dark:text-purple-300 hover:text-white hover:border-purple-600 dark:hover:border-purple-500 hover:bg-purple-600 dark:hover:bg-purple-600/20 transition-all duration-300 font-semibold tracking-wide shadow-lg shadow-purple-500/10 dark:shadow-purple-900/20 hover:-translate-y-1 cursor-pointer">
                    View All Projects
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                    </svg>
                </button>
            </div>

        </div>

        <!-- MODAL 1: ALL PROJECTS LIST -->
        <Teleport to="body">
            <Transition
                enter-active-class="transition ease-out duration-300"
                enter-from-class="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                enter-to-class="opacity-100 translate-y-0 sm:scale-100"
                leave-active-class="transition ease-in duration-200"
                leave-from-class="opacity-100 translate-y-0 sm:scale-100"
                leave-to-class="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
            >
                <div v-if="isListModalOpen"
                    class="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-slate-900/55 dark:bg-slate-950/85 backdrop-blur-md"
                    @click="closeListModal">

                    <!-- Modal Container -->
                    <div class="bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-500/20 rounded-3xl overflow-hidden w-full max-w-6xl max-h-[90vh] flex flex-col shadow-2xl shadow-purple-500/20"
                        @click.stop>

                        <!-- Modal Header -->
                        <div class="flex items-center justify-between p-6 border-b border-purple-100 dark:border-purple-500/10 bg-white/95 dark:bg-slate-900/95 sticky top-0 z-10">
                            <div>
                                <h3 class="text-2xl font-bold text-slate-900 dark:text-white">All Projects</h3>
                                <p class="text-purple-600 dark:text-purple-400 text-sm mt-1">Explore my complete portfolio &amp; development works</p>
                            </div>
                            <button type="button" @click="closeListModal"
                                class="p-2 bg-purple-100 dark:bg-slate-800 text-slate-700 dark:text-white rounded-full hover:bg-purple-600 hover:text-white hover:rotate-90 transition-all duration-300 cursor-pointer">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                            </button>
                        </div>

                        <!-- Modal Scrollable Content -->
                        <div class="p-6 overflow-y-auto bg-purple-50/40 dark:bg-slate-950/50">
                            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div v-for="project in projects" :key="project.id">
                                    <div
                                        class="h-full flex flex-col bg-white dark:bg-slate-900 border border-purple-200/70 dark:border-purple-500/10 rounded-2xl overflow-hidden hover:border-purple-400 dark:hover:border-purple-500/50 shadow-sm hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300 group cursor-pointer"
                                        @click="openModal(project)">

                                        <div class="h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-950">
                                            <img :src="project.images?.[0]" :alt="project.title"
                                                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" decoding="async" />
                                        </div>

                                        <div class="p-5 flex flex-col flex-grow">
                                            <h4 class="text-slate-900 dark:text-white font-bold mb-2 text-lg group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors">
                                                {{ project.title }}
                                            </h4>
                                            <p class="text-slate-600 dark:text-slate-400 text-xs leading-relaxed mb-4 line-clamp-2">
                                                {{ project.desc }}
                                            </p>

                                            <!-- Tech Badges -->
                                            <div class="flex flex-wrap gap-1.5 mb-4 mt-auto">
                                                <span v-for="tech in project.tech" :key="tech"
                                                    class="bg-purple-100/80 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-purple-200 dark:border-purple-500/20">
                                                    {{ tech }}
                                                </span>
                                            </div>

                                            <span
                                                class="text-purple-600 dark:text-purple-300 text-xs font-semibold inline-flex items-center gap-1.5 group-hover:text-purple-700 dark:group-hover:text-purple-200">
                                                View Project
                                                <svg class="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform duration-200"
                                                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                        d="M5 12h14m-7-7l7 7-7 7"></path>
                                                </svg>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </Transition>
        </Teleport>

        <!-- MODAL 2: PROJECT DETAIL POPUP -->
        <Teleport to="body">
            <Transition
              enter-active-class="transition ease-out duration-300"
              enter-from-class="opacity-0 scale-95"
              enter-to-class="opacity-100 scale-100"
              leave-active-class="transition ease-in duration-200"
              leave-from-class="opacity-100 scale-100"
              leave-to-class="opacity-0 scale-95"
            >
                <div v-if="isModalOpen"
                    class="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-slate-900/65 dark:bg-slate-950/90 backdrop-blur-xl"
                    @click="closeModal">
                    
                    <!-- Close Button -->
                    <button
                        type="button"
                        class="absolute top-4 right-4 z-[90] p-2 bg-white/90 dark:bg-slate-800/80 text-slate-800 dark:text-white rounded-full hover:bg-purple-600 hover:text-white hover:rotate-90 transition-all duration-300 shadow-lg cursor-pointer"
                        @click.stop="closeModal">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>

                    <!-- Modal Content Container -->
                    <div class="bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-500/20 rounded-2xl overflow-hidden max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl shadow-purple-500/20 dark:shadow-purple-500/10"
                        @click.stop>

                        <!-- Image Slider / Viewer (Top Half) -->
                        <div
                            class="relative h-64 sm:h-96 bg-slate-100 dark:bg-slate-950 flex items-center justify-center overflow-hidden shrink-0 group/slider border-b border-purple-100 dark:border-slate-800">
                            
                            <!-- Main Image -->
                            <img :src="activeProject?.images?.[currentImageIndex]"
                                class="w-full h-full object-contain p-4 transition-all duration-300" :alt="activeProject?.title">

                            <!-- Navigation Controls -->
                            <template v-if="activeProject?.images?.length > 1">
                                <button type="button" @click="prevImage"
                                    class="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/70 hover:bg-purple-600 text-white transition-colors duration-200 opacity-0 group-hover/slider:opacity-100 focus:opacity-100 cursor-pointer">
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M15 19l-7-7 7-7"></path>
                                    </svg>
                                </button>

                                <button type="button" @click="nextImage"
                                    class="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/70 hover:bg-purple-600 text-white transition-colors duration-200 opacity-0 group-hover/slider:opacity-100 focus:opacity-100 cursor-pointer">
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M9 5l7 7-7 7"></path>
                                    </svg>
                                </button>

                                <!-- Indicators Dots -->
                                <div
                                    class="absolute bottom-3 left-1/2 -translate-x-1/2 flex flex-wrap justify-center max-w-[80%] gap-1.5 px-3 py-1 bg-slate-900/60 rounded-full backdrop-blur-sm">
                                    <button v-for="(_, index) in activeProject.images" :key="index"
                                        type="button"
                                        @click="currentImageIndex = index"
                                        class="w-2 h-2 rounded-full transition-all duration-300 cursor-pointer"
                                        :class="currentImageIndex === index ? 'bg-purple-400 dark:bg-purple-500 w-4' : 'bg-white/60 dark:bg-slate-500/50 hover:bg-white dark:hover:bg-slate-400'"></button>
                                </div>
                            </template>
                        </div>

                        <!-- Info Details -->
                        <div class="p-6 sm:p-8 overflow-y-auto space-y-4">
                            <h3 class="text-2xl font-bold text-slate-900 dark:text-white">
                                {{ activeProject?.title }}
                            </h3>

                            <div class="flex flex-wrap gap-2">
                                <span v-for="tech in activeProject?.tech" :key="tech"
                                    class="bg-purple-100/80 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300 text-xs font-semibold px-3 py-1 rounded-full border border-purple-200 dark:border-purple-500/20">
                                    {{ tech }}
                                </span>
                            </div>

                            <p class="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                                {{ activeProject?.desc }}
                            </p>
                        </div>

                    </div>
                </div>
            </Transition>
        </Teleport>
    </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projectsRef = ref(null)
let ctx

const projects = [
    {
        id: 1,
        title: "PropCentral Web",
        desc: "A comprehensive real estate marketplace application built entirely with Laravel. PropCentral features a dynamic dual-role system, allowing users to seamlessly switch between buying and selling properties. This robust platform is equipped with advanced location and price filtering, interactive negotiation features, secure authentication with email verification, and an integrated chatbot. Complete with a dedicated Admin Dashboard for efficient user and property management, delivering an end-to-end property trading experience.",
        images: [
            "/image/prop1.jpeg",
            "/image/prop2.jpeg",
            "/image/prop3.jpeg",
            "/image/prop4.jpeg",
            "/image/prop5.jpeg",
        ],
        tech: ["Laravel", "PHP"]
    },
    {
        id: 2,
        title: "Elevate Coffee Web",
        desc: "A full-stack e-commerce web application for Elevate Coffee, engineered with Vue.js and Golang. Integrated via RESTful API, the platform features secure user authentication, a seamless shopping and checkout experience, and a dedicated Admin Dashboard for efficient management of user profiles and menu inventories.",
        images: [
            "/image/home_caffe.jpg",
            "/image/about_caffe.jpg",
            "/image/fasilitas.jpg",
            "/image/menucafe.jpg",
            "/image/promocafe.jpg"
        ],
        tech: ["Vue.js", "Golang"]
    },
    {
        id: 3,
        title: "ECO PULSE Weather & AQI Tracker",
        desc: "A real-time weather forecasting and air quality monitoring platform. Built with a robust full-stack architecture utilizing Vue.js and Laravel. The application seamlessly integrates multiple public APIs—including BMKG, IQAir, and OpenWeather—to deliver highly accurate environmental data. Featuring a modern dark mode interface and a comprehensive admin dashboard for system and data monitoring.",
        images: [
            "/image/eco1.jpeg",
            "/image/eco2.jpeg",
            "/image/eco3.jpeg",
            "/image/eco4.jpeg",
            "/image/eco5.jpeg",
            "/image/eco6.jpeg",
            "/image/eco7.jpeg",
            "/image/eco8.jpeg",
            "/image/eco9.jpeg",
            "/image/eco10.jpeg",
            "/image/eco11.jpeg",
            "/image/eco12.jpeg",
            "/image/eco13.jpeg",
            "/image/eco14.jpeg",
        ],
        tech: ["Vue.js", "Laravel", "Tailwind CSS"]
    },
    {
        id: 4,
        title: "Smart Village Portal: Desa Cimulang",
        desc: "A collaborative project developed under the supervision of a university lecturer and alongside a dedicated development team to drive rural digital transformation. Serving as the Backend Developer using Laravel, I contributed to engineering a robust information system for Desa Cimulang. The platform features comprehensive village profiling, a citizen corner (Pojok Warga), and a local potential gallery, seamlessly harmonizing nature's resources with modern technological solutions.",
        images: [
            "/image/village.jpg",
        ],
        tech: ["Laravel","Tailwind CSS"]
    },
    {
        id: 5,
        title: "GRID — Luxury Automotive Showroom & Custom CMS",
        desc: "GRID is a full-stack digital showroom and dynamic Content Management System tailored for high-end automotive presentation. Built with Laravel, Vue 3, and Inertia.js, the platform features a highly flexible key-value architecture that empowers administrators to update landing page sections and media seamlessly. Designed with Tailwind CSS to deliver an ultra-sleek, dark luxury aesthetic.",
        images: [
            "/image/grid.jpg",
        ],
        tech: ["Vue.js", "Laravel","Tailwind CSS"]
    },
    {
        id: 6,
        title: "Stepora — Curated Sneakers E-Commerce & Catalog Platform",
        desc: "Stepora is a full-stack sneakers e-commerce platform that blends an editorial streetwear storefront with an advanced multi-brand catalog featuring real-time filtering by gender, brand, category, colorway, EU sizing, and price range. Engineered end-to-end through an advanced Vibe Coding workflow powered by the Antigravity AI agent—leveraging structured Markdown PRDs, rapid UI/UX iteration, and architectural code auditing to deliver a seamless shopping cart, order lifecycle, and admin management system.",
        images: [
            "/image/sneakers.jpeg",
        ],
        tech: ["Vue.js", "Laravel","Tailwind CSS"]
    },
    
]

// Featured 3 item (ID 4 sampai 6)
const featuredProjects = computed(() =>
    projects.filter((project) => project.id >= 4 && project.id <= 6)
)

// --- MESIN MODAL & SLIDER ---
const isListModalOpen = ref(false)
const isModalOpen = ref(false)
const activeProject = ref(null)
const currentImageIndex = ref(0)

const openListModal = () => {
    isListModalOpen.value = true
    document.body.style.overflow = 'hidden'
}

const closeListModal = () => {
    isListModalOpen.value = false
    if (!isModalOpen.value) {
        document.body.style.overflow = 'auto'
    }
}

const preloadedUrls = new Set()

const preloadImage = (src) => {
    if (!src || preloadedUrls.has(src)) return
    preloadedUrls.add(src)
    const img = new Image()
    img.src = src
}

const preloadAdjacentImages = () => {
    const images = activeProject.value?.images
    if (!images || images.length <= 1) return
    const nextIdx = (currentImageIndex.value + 1) % images.length
    const prevIdx = (currentImageIndex.value - 1 + images.length) % images.length
    preloadImage(images[nextIdx])
    preloadImage(images[prevIdx])
}

const openModal = (project) => {
    activeProject.value = project
    currentImageIndex.value = 0
    isModalOpen.value = true
    document.body.style.overflow = 'hidden'
    preloadAdjacentImages()
}

const closeModal = () => {
    isModalOpen.value = false
    setTimeout(() => {
        activeProject.value = null
        currentImageIndex.value = 0
    }, 300)
    if (!isListModalOpen.value) {
        document.body.style.overflow = 'auto'
    }
}

const nextImage = () => {
    if (!activeProject.value) return
    currentImageIndex.value = (currentImageIndex.value + 1) % activeProject.value.images.length
    preloadAdjacentImages()
}

const prevImage = () => {
    if (!activeProject.value) return
    currentImageIndex.value = (currentImageIndex.value - 1 + activeProject.value.images.length) % activeProject.value.images.length
    preloadAdjacentImages()
}

const handleEsc = (e) => {
    if (e.key === 'Escape') {
        if (isModalOpen.value) {
            closeModal()
        } else if (isListModalOpen.value) {
            closeListModal()
        }
    } else if (isModalOpen.value && activeProject.value?.images?.length > 1) {
        if (e.key === 'ArrowRight') {
            nextImage()
        } else if (e.key === 'ArrowLeft') {
            prevImage()
        }
    }
}

onMounted(() => {
    window.addEventListener('keydown', handleEsc)

    ctx = gsap.context(() => {
        // Animasi Header
        gsap.fromTo('.gsap-header',
            { opacity: 0, x: -50 },
            {
                scrollTrigger: {
                    trigger: '.gsap-header',
                    start: 'top 85%',
                },
                opacity: 1,
                x: 0,
                duration: 1,
                ease: 'power3.out'
            }
        )

        // Animasi Card Projects
        gsap.fromTo('.gsap-project',
            { opacity: 0, y: 50 },
            {
                scrollTrigger: {
                    trigger: '.gsap-project',
                    start: 'top 80%',
                },
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'back.out(1.2)'
            }
        )

        // Animasi Button Lihat Project Lainnya
        gsap.fromTo('.gsap-btn',
            { opacity: 0, scale: 0.9 },
            {
                scrollTrigger: {
                    trigger: '.gsap-btn',
                    start: 'top 90%',
                },
                opacity: 1,
                scale: 1,
                duration: 0.6,
                ease: 'back.out(1.5)',
                delay: 0.4
            }
        )
    }, projectsRef.value)
})

onUnmounted(() => {
    window.removeEventListener('keydown', handleEsc)
    if (ctx) ctx.revert()
})
</script>
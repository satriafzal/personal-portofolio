<template>
    <div>
        <!-- ========================================== -->
        <!-- DESKTOP FLOATING PILL NAVBAR (md and up)   -->
        <!-- ========================================== -->
        <header
            class="hidden md:flex fixed top-4 inset-x-0 justify-center z-50 pointer-events-none px-4 transition-all duration-300">
            <div class="pointer-events-auto flex items-center backdrop-blur-xl border rounded-full transition-all duration-300 ease-out"
                :class="[
                    isScrolled
                        ? 'bg-white/95 dark:bg-slate-950/88 border-purple-300/80 dark:border-purple-500/30 shadow-xl shadow-purple-500/15 dark:shadow-2xl dark:shadow-purple-950/60 px-3.5 py-1.5'
                        : 'bg-white/80 dark:bg-slate-950/65 border-purple-200/80 dark:border-purple-500/20 shadow-lg shadow-purple-500/10 dark:shadow-xl dark:shadow-purple-950/35 px-4 py-2'
                ]">
                <!-- Logo / Brand (Kiri) -->
                <a href="#home"
                    class="flex items-center text-slate-900 dark:text-white font-bold text-sm tracking-tight hover:text-purple-600 dark:hover:text-purple-300 transition-colors shrink-0 no-underline py-1">
                    <span>satriafzal<span class="text-purple-600 dark:text-purple-400">.dev</span></span>
                </a>

                <!-- Menu Links & Dropdown (Tengah) -->
                <div class="flex items-center ml-5">
                    <nav class="flex items-center space-x-1 lg:space-x-1.5 text-xs lg:text-sm font-medium">
                        <!-- Home -->
                        <a href="#home"
                            class="px-3 py-1.5 rounded-full border transition-all no-underline whitespace-nowrap"
                            :class="activeSection === 'home'
                                ? 'text-purple-700 dark:text-white bg-purple-100/90 dark:bg-purple-500/20 border-purple-300 dark:border-purple-500/35 shadow-sm shadow-purple-500/15 dark:shadow-purple-500/20'
                                : 'text-slate-600 dark:text-slate-300 border-transparent hover:text-purple-700 dark:hover:text-white hover:bg-purple-100/60 dark:hover:bg-purple-500/15'">
                            Home
                        </a>

                        <!-- About -->
                        <a href="#about"
                            class="px-3 py-1.5 rounded-full border transition-all no-underline whitespace-nowrap"
                            :class="activeSection === 'about'
                                ? 'text-purple-700 dark:text-white bg-purple-100/90 dark:bg-purple-500/20 border-purple-300 dark:border-purple-500/35 shadow-sm shadow-purple-500/15 dark:shadow-purple-500/20'
                                : 'text-slate-600 dark:text-slate-300 border-transparent hover:text-purple-700 dark:hover:text-white hover:bg-purple-100/60 dark:hover:bg-purple-500/15'">
                            About
                        </a>

                        <!-- Education (langsung, bukan dropdown) -->
                        <a href="#education"
                            class="px-3 py-1.5 rounded-full border transition-all no-underline whitespace-nowrap"
                            :class="activeSection === 'education'
                                ? 'text-purple-700 dark:text-white bg-purple-100/90 dark:bg-purple-500/20 border-purple-300 dark:border-purple-500/35 shadow-sm shadow-purple-500/15 dark:shadow-purple-500/20'
                                : 'text-slate-600 dark:text-slate-300 border-transparent hover:text-purple-700 dark:hover:text-white hover:bg-purple-100/60 dark:hover:bg-purple-500/15'">
                            Education
                        </a>

                        <!-- Experience (langsung, bukan dropdown) -->
                        <a href="#experience"
                            class="px-3 py-1.5 rounded-full border transition-all no-underline whitespace-nowrap"
                            :class="activeSection === 'experience'
                                ? 'text-purple-700 dark:text-white bg-purple-100/90 dark:bg-purple-500/20 border-purple-300 dark:border-purple-500/35 shadow-sm shadow-purple-500/15 dark:shadow-purple-500/20'
                                : 'text-slate-600 dark:text-slate-300 border-transparent hover:text-purple-700 dark:hover:text-white hover:bg-purple-100/60 dark:hover:bg-purple-500/15'">
                            Experience
                        </a>

                        <!-- My Journey (langsung, bukan dropdown) -->
                        <a href="#journey"
                            class="px-3 py-1.5 rounded-full border transition-all no-underline whitespace-nowrap"
                            :class="activeSection === 'journey'
                                ? 'text-purple-700 dark:text-white bg-purple-100/90 dark:bg-purple-500/20 border-purple-300 dark:border-purple-500/35 shadow-sm shadow-purple-500/15 dark:shadow-purple-500/20'
                                : 'text-slate-600 dark:text-slate-300 border-transparent hover:text-purple-700 dark:hover:text-white hover:bg-purple-100/60 dark:hover:bg-purple-500/15'">
                            Journey
                        </a>

                        <!-- Dropdown Portfolio (Skills, Projects, Certificates) - Dipindah ke kanan -->
                        <div class="relative career-dropdown-container py-1" @mouseenter="openCareerDropdown"
                            @mouseleave="closeCareerDropdown">
                            <button type="button" @click="toggleCareerDropdown"
                                class="flex items-center gap-1 px-3 py-1.5 rounded-full border transition-all whitespace-nowrap focus:outline-none cursor-pointer"
                                :class="isCareerDropdownOpen || isDesktopMoreActive
                                    ? 'text-purple-700 dark:text-white bg-purple-100/90 dark:bg-purple-500/20 border-purple-300 dark:border-purple-500/35 shadow-sm shadow-purple-500/15 dark:shadow-purple-500/20'
                                    : 'text-slate-600 dark:text-slate-300 border-transparent hover:text-purple-700 dark:hover:text-white hover:bg-purple-100/60 dark:hover:bg-purple-500/15'">
                                <span>More</span>
                                <svg class="w-3.5 h-3.5 transition-transform duration-200"
                                    :class="{ 'rotate-180 text-purple-600 dark:text-purple-400': isCareerDropdownOpen, 'text-purple-600 dark:text-purple-400': isDesktopMoreActive }" fill="none"
                                    viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            <!-- Dropdown Content -->
                            <transition enter-active-class="transition duration-200 ease-out"
                                enter-from-class="opacity-0 translate-y-1 scale-95"
                                enter-to-class="opacity-100 translate-y-0 scale-100"
                                leave-active-class="transition duration-150 ease-in"
                                leave-from-class="opacity-100 translate-y-0 scale-100"
                                leave-to-class="opacity-0 translate-y-1 scale-95">
                                <div v-if="isCareerDropdownOpen"
                                    class="absolute top-full right-0 pt-2.5 z-50 w-48"
                                    @mouseenter="openCareerDropdown" @mouseleave="closeCareerDropdown">
                                    <div
                                        class="rounded-2xl bg-white/95 dark:bg-slate-950/95 backdrop-blur-2xl border border-purple-200 dark:border-purple-500/25 p-1.5 shadow-xl shadow-purple-500/15 dark:shadow-2xl dark:shadow-purple-950/80 flex flex-col gap-1">
                                        <a href="#skills" @click="isCareerDropdownOpen = false"
                                            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs border transition-all no-underline"
                                            :class="activeSection === 'skills'
                                                ? 'text-purple-700 dark:text-white bg-purple-100 dark:bg-purple-500/25 border-purple-300 dark:border-purple-500/35 font-semibold'
                                                : 'text-slate-600 dark:text-slate-300 border-transparent hover:text-purple-700 dark:hover:text-white hover:bg-purple-50 dark:hover:bg-purple-500/20'">
                                            <svg class="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" fill="none"
                                                viewBox="0 0 24 24" stroke="currentColor">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                    d="M13 10V3L4 14h7v7l9-11h-7z" />
                                            </svg>
                                            <span>Skills</span>
                                        </a>

                                        <a href="#projects" @click="isCareerDropdownOpen = false"
                                            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs border transition-all no-underline"
                                            :class="activeSection === 'projects'
                                                ? 'text-purple-700 dark:text-white bg-purple-100 dark:bg-purple-500/25 border-purple-300 dark:border-purple-500/35 font-semibold'
                                                : 'text-slate-600 dark:text-slate-300 border-transparent hover:text-purple-700 dark:hover:text-white hover:bg-purple-50 dark:hover:bg-purple-500/20'">
                                            <svg class="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" fill="none"
                                                viewBox="0 0 24 24" stroke="currentColor">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                            </svg>
                                            <span>Projects</span>
                                        </a>

                                        <a href="#certificates" @click="isCareerDropdownOpen = false"
                                            class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs border transition-all no-underline"
                                            :class="activeSection === 'certificates'
                                                ? 'text-purple-700 dark:text-white bg-purple-100 dark:bg-purple-500/25 border-purple-300 dark:border-purple-500/35 font-semibold'
                                                : 'text-slate-600 dark:text-slate-300 border-transparent hover:text-purple-700 dark:hover:text-white hover:bg-purple-50 dark:hover:bg-purple-500/20'">
                                            <svg class="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" fill="none"
                                                viewBox="0 0 24 24" stroke="currentColor">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                            </svg>
                                            <span>Certificates</span>
                                        </a>
                                    </div>
                                </div>
                            </transition>
                        </div>
                    </nav>

                    <!-- Contact CTA Button (Kanan) -->
                    <a href="#contact"
                        class="ml-3 px-4 py-1.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold tracking-wide shadow-md shadow-purple-600/30 hover:shadow-purple-500/50 hover:scale-[1.03] active:scale-[0.98] transition-all no-underline whitespace-nowrap"
                        :class="{ 'ring-2 ring-purple-400/80 dark:ring-purple-300/75 shadow-purple-500/60 scale-[1.03]': activeSection === 'contact' }">
                        Contact
                    </a>

                    <!-- Theme Toggle Button (Desktop) -->
                    <button type="button" @click="toggleTheme"
                        :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
                        :title="isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
                        class="ml-2 p-2 rounded-full border border-purple-200 dark:border-purple-500/25 bg-purple-50/80 dark:bg-slate-900/70 text-purple-700 dark:text-amber-300 hover:bg-purple-100 dark:hover:bg-purple-500/20 hover:border-purple-300 dark:hover:border-purple-400/50 transition-all duration-200 active:scale-95 cursor-pointer">
                        <svg v-if="isDark" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                        <svg v-else class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                        </svg>
                    </button>
                </div>
            </div>
        </header>

        <!-- ========================================== -->
        <!-- MOBILE / TABLET TOP BRAND PILL (md:hidden) -->
        <!-- ========================================== -->
        <header class="md:hidden fixed top-3 inset-x-4 z-40 flex items-center justify-between pointer-events-none">
            <a href="#home"
                class="pointer-events-auto inline-flex items-center bg-white/85 dark:bg-slate-950/80 backdrop-blur-xl border border-purple-200/80 dark:border-purple-500/25 px-3.5 py-1.5 rounded-full text-slate-900 dark:text-white font-bold text-xs tracking-tight shadow-md shadow-purple-500/10 dark:shadow-lg dark:shadow-purple-950/30 no-underline transition-colors">
                <span>Satriafzal<span class="text-purple-600 dark:text-purple-400">.dev</span></span>
            </a>

            <!-- Theme Toggle Button (Mobile Top-Right) -->
            <button type="button" @click="toggleTheme"
                :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
                class="pointer-events-auto p-2 rounded-full bg-white/85 dark:bg-slate-950/80 backdrop-blur-xl border border-purple-200/80 dark:border-purple-500/25 text-purple-700 dark:text-amber-300 shadow-md shadow-purple-500/10 dark:shadow-lg dark:shadow-purple-950/30 active:scale-95 transition-all cursor-pointer">
                <svg v-if="isDark" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <svg v-else class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
            </button>
        </header>

        <!-- ====================================================== -->
        <!-- MOBILE / TABLET FLOATING BOTTOM DOCK BAR (md:hidden)   -->
        <!-- ====================================================== -->
        <div class="md:hidden fixed bottom-3 inset-x-0 z-50 flex justify-center px-4 pointer-events-none transition-all duration-300 ease-in-out"
            :class="[
                isMobileDockHidden && !isMobileDrawerOpen
                    ? 'translate-y-28 opacity-0 pointer-events-none'
                    : 'translate-y-0 opacity-100'
            ]">
            <nav
                class="pointer-events-auto w-full max-w-sm bg-white/90 dark:bg-slate-950/85 backdrop-blur-2xl border border-purple-200/80 dark:border-purple-500/25 rounded-2xl px-1.5 py-1 shadow-xl shadow-purple-500/15 dark:shadow-2xl dark:shadow-purple-950/70 flex items-center justify-around transition-colors">
                <!-- Home -->
                <a href="#home"
                    class="flex flex-col items-center justify-center py-1 px-2.5 rounded-xl active:scale-95 transition-all no-underline group"
                    :class="activeSection === 'home'
                        ? 'text-purple-700 dark:text-purple-300 bg-purple-100/90 dark:bg-purple-500/15'
                        : 'text-slate-500 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-400'">
                    <svg class="w-5 h-5 mb-0.5 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors"
                        :class="{ 'text-purple-600 dark:text-purple-400': activeSection === 'home' }" fill="none"
                        viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <span class="text-[10px] font-medium tracking-tight">Home</span>
                </a>

                <!-- About -->
                <a href="#about"
                    class="flex flex-col items-center justify-center py-1 px-2.5 rounded-xl active:scale-95 transition-all no-underline group"
                    :class="activeSection === 'about'
                        ? 'text-purple-700 dark:text-purple-300 bg-purple-100/90 dark:bg-purple-500/15'
                        : 'text-slate-500 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-400'">
                    <svg class="w-5 h-5 mb-0.5 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors"
                        :class="{ 'text-purple-600 dark:text-purple-400': activeSection === 'about' }" fill="none"
                        viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span class="text-[10px] font-medium tracking-tight">About</span>
                </a>

                <!-- Projects -->
                <a href="#projects"
                    class="flex flex-col items-center justify-center py-1 px-2.5 rounded-xl active:scale-95 transition-all no-underline group"
                    :class="activeSection === 'projects'
                        ? 'text-purple-700 dark:text-purple-300 bg-purple-100/90 dark:bg-purple-500/15'
                        : 'text-slate-500 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-400'">
                    <svg class="w-5 h-5 mb-0.5 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors"
                        :class="{ 'text-purple-600 dark:text-purple-400': activeSection === 'projects' }" fill="none"
                        viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                    <span class="text-[10px] font-medium tracking-tight">Projects</span>
                </a>

                <!-- Contact -->
                <a href="#contact"
                    class="flex flex-col items-center justify-center py-1 px-2.5 rounded-xl active:scale-95 transition-all no-underline group"
                    :class="activeSection === 'contact'
                        ? 'text-purple-700 dark:text-purple-300 bg-purple-100/90 dark:bg-purple-500/15'
                        : 'text-slate-500 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-400'">
                    <svg class="w-5 h-5 mb-0.5 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors"
                        :class="{ 'text-purple-600 dark:text-purple-400': activeSection === 'contact' }" fill="none"
                        viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span class="text-[10px] font-medium tracking-tight">Contact</span>
                </a>

                <!-- More Button (Toggle Bottom Sheet) -->
                <button type="button" @click="isMobileDrawerOpen = !isMobileDrawerOpen"
                    class="flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all focus:outline-none group active:scale-95 cursor-pointer"
                    :class="isMobileDrawerOpen || isMobileMoreActive
                        ? 'text-purple-700 dark:text-purple-300 bg-purple-100/90 dark:bg-purple-500/15'
                        : 'text-slate-500 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-400'"
                    aria-label="More menus">
                    <div class="relative w-5 h-5 mb-0.5 flex items-center justify-center">
                        <svg class="w-5 h-5 transition-transform duration-200"
                            :class="{
                                'rotate-90 text-purple-600 dark:text-purple-400': isMobileDrawerOpen,
                                'text-purple-600 dark:text-purple-400': isMobileMoreActive
                            }" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </div>
                    <span class="text-[10px] font-medium tracking-tight">More</span>
                </button>
            </nav>
        </div>

        <!-- ====================================================== -->
        <!-- MOBILE DRAWER / BOTTOM SHEET OVERLAY (md:hidden)       -->
        <!-- ====================================================== -->
        <!-- Backdrop Overlay -->
        <transition enter-active-class="transition-opacity duration-300 ease-out" enter-from-class="opacity-0"
            enter-to-class="opacity-100" leave-active-class="transition-opacity duration-200 ease-in"
            leave-from-class="opacity-100" leave-to-class="opacity-0">
            <div v-if="isMobileDrawerOpen" @click="isMobileDrawerOpen = false"
                class="md:hidden fixed inset-0 bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm z-50"></div>
        </transition>

        <!-- Bottom Sheet Content Modal -->
        <transition enter-active-class="transition duration-300 ease-out"
            enter-from-class="opacity-0 translate-y-8 scale-95" enter-to-class="opacity-100 translate-y-0 scale-100"
            leave-active-class="transition duration-200 ease-in" leave-from-class="opacity-100 translate-y-0 scale-100"
            leave-to-class="opacity-0 translate-y-8 scale-95">
            <div v-if="isMobileDrawerOpen"
                class="md:hidden fixed bottom-20 inset-x-4 max-w-sm mx-auto z-50 bg-white/95 dark:bg-slate-950/95 backdrop-blur-2xl border border-purple-200 dark:border-purple-500/30 rounded-3xl p-4 shadow-2xl shadow-purple-500/20 dark:shadow-purple-950/80">
                <div class="flex items-center justify-between pb-3 mb-3 border-b border-purple-200/80 dark:border-purple-500/15 px-1">
                    <div class="flex items-center gap-2">
                        <span class="w-2 h-2 rounded-full bg-purple-600 dark:bg-purple-500"></span>
                        <span class="text-xs font-semibold text-slate-900 dark:text-white tracking-wide uppercase">All Sections</span>
                    </div>
                    <button @click="isMobileDrawerOpen = false"
                        class="p-1.5 rounded-full text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-purple-100 dark:hover:bg-purple-500/20 focus:outline-none transition-all cursor-pointer"
                        aria-label="Close drawer">
                        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <!-- Grid Menu Items -->
                <div class="grid grid-cols-2 gap-2">
                    <!-- Education -->
                    <a href="#education" @click="isMobileDrawerOpen = false"
                        class="flex items-center gap-2.5 p-2.5 rounded-xl border transition-all no-underline"
                        :class="activeSection === 'education'
                            ? 'bg-purple-100 dark:bg-purple-600/30 border-purple-400 dark:border-purple-400/50 text-purple-800 dark:text-white shadow-sm shadow-purple-500/15'
                            : 'bg-purple-50/70 dark:bg-purple-950/20 hover:bg-purple-100/80 dark:hover:bg-purple-600/20 border-purple-200/70 dark:border-purple-500/15 text-slate-700 dark:text-slate-200 hover:text-purple-800 dark:hover:text-white'">
                        <div class="p-1.5 rounded-lg bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-300">
                            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M12 14l9-5-9-5-9 5 9 5z" />
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                            </svg>
                        </div>
                        <span class="text-xs font-medium">Education</span>
                    </a>

                    <!-- Experience -->
                    <a href="#experience" @click="isMobileDrawerOpen = false"
                        class="flex items-center gap-2.5 p-2.5 rounded-xl border transition-all no-underline"
                        :class="activeSection === 'experience'
                            ? 'bg-purple-100 dark:bg-purple-600/30 border-purple-400 dark:border-purple-400/50 text-purple-800 dark:text-white shadow-sm shadow-purple-500/15'
                            : 'bg-purple-50/70 dark:bg-purple-950/20 hover:bg-purple-100/80 dark:hover:bg-purple-600/20 border-purple-200/70 dark:border-purple-500/15 text-slate-700 dark:text-slate-200 hover:text-purple-800 dark:hover:text-white'">
                        <div class="p-1.5 rounded-lg bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-300">
                            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <span class="text-xs font-medium">Experience</span>
                    </a>

                    <!-- Journey -->
                    <a href="#journey" @click="isMobileDrawerOpen = false"
                        class="flex items-center gap-2.5 p-2.5 rounded-xl border transition-all no-underline"
                        :class="activeSection === 'journey'
                            ? 'bg-purple-100 dark:bg-purple-600/30 border-purple-400 dark:border-purple-400/50 text-purple-800 dark:text-white shadow-sm shadow-purple-500/15'
                            : 'bg-purple-50/70 dark:bg-purple-950/20 hover:bg-purple-100/80 dark:hover:bg-purple-600/20 border-purple-200/70 dark:border-purple-500/15 text-slate-700 dark:text-slate-200 hover:text-purple-800 dark:hover:text-white'">
                        <div class="p-1.5 rounded-lg bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-300">
                            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                            </svg>
                        </div>
                        <span class="text-xs font-medium">Journey</span>
                    </a>

                    <!-- Skills -->
                    <a href="#skills" @click="isMobileDrawerOpen = false"
                        class="flex items-center gap-2.5 p-2.5 rounded-xl border transition-all no-underline"
                        :class="activeSection === 'skills'
                            ? 'bg-purple-100 dark:bg-purple-600/30 border-purple-400 dark:border-purple-400/50 text-purple-800 dark:text-white shadow-sm shadow-purple-500/15'
                            : 'bg-purple-50/70 dark:bg-purple-950/20 hover:bg-purple-100/80 dark:hover:bg-purple-600/20 border-purple-200/70 dark:border-purple-500/15 text-slate-700 dark:text-slate-200 hover:text-purple-800 dark:hover:text-white'">
                        <div class="p-1.5 rounded-lg bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-300">
                            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <span class="text-xs font-medium">Skills</span>
                    </a>

                    <!-- Certificates -->
                    <a href="#certificates" @click="isMobileDrawerOpen = false"
                        class="flex items-center gap-2.5 p-2.5 rounded-xl border transition-all no-underline col-span-2"
                        :class="activeSection === 'certificates'
                            ? 'bg-purple-100 dark:bg-purple-600/30 border-purple-400 dark:border-purple-400/50 text-purple-800 dark:text-white shadow-sm shadow-purple-500/15'
                            : 'bg-purple-50/70 dark:bg-purple-950/20 hover:bg-purple-100/80 dark:hover:bg-purple-600/20 border-purple-200/70 dark:border-purple-500/15 text-slate-700 dark:text-slate-200 hover:text-purple-800 dark:hover:text-white'">
                        <div class="p-1.5 rounded-lg bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-300">
                            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        </div>
                        <span class="text-xs font-medium">Certificates</span>
                    </a>
                </div>
            </div>
        </transition>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useTheme } from '../composables/useTheme'

const { isDark, toggleTheme } = useTheme()

const SECTION_IDS = [
    'home',
    'about',
    'education',
    'experience',
    'journey',
    'skills',
    'projects',
    'certificates',
    'contact'
]
const DESKTOP_MORE_SECTIONS = ['skills', 'projects', 'certificates']
const MOBILE_MORE_SECTIONS = ['education', 'experience', 'journey', 'skills', 'certificates']

const activeSection = ref('home')
const isScrolled = ref(false)
const isCareerDropdownOpen = ref(false)
const isMobileDrawerOpen = ref(false)
const isMobileDockHidden = ref(false)

const isDesktopMoreActive = computed(() => DESKTOP_MORE_SECTIONS.includes(activeSection.value))
const isMobileMoreActive = computed(() => MOBILE_MORE_SECTIONS.includes(activeSection.value))

let dropdownTimer = null
let rafId = null
let sectionElements = []

const cacheSectionElements = () => {
    sectionElements = SECTION_IDS
        .map((id) => ({ id, el: document.getElementById(id) }))
        .filter((item) => item.el !== null)
}

const updateActiveSection = () => {
    const currentScrollY = window.scrollY || document.documentElement.scrollTop
    const scrollHeight = document.documentElement.scrollHeight
    const clientHeight = window.innerHeight || document.documentElement.clientHeight
    const distanceFromBottom = scrollHeight - (currentScrollY + clientHeight)

    if (currentScrollY < 80) {
        activeSection.value = 'home'
        return
    }

    if (distanceFromBottom <= 80) {
        activeSection.value = 'contact'
        return
    }

    if (sectionElements.length === 0) {
        cacheSectionElements()
    }

    const triggerLine = clientHeight * 0.35
    let current = 'home'

    for (const { id, el } of sectionElements) {
        if (el.getBoundingClientRect().top <= triggerLine) {
            current = id
        }
    }

    activeSection.value = current
}

const openCareerDropdown = () => {
    clearTimeout(dropdownTimer)
    isCareerDropdownOpen.value = true
}

const closeCareerDropdown = () => {
    dropdownTimer = setTimeout(() => {
        isCareerDropdownOpen.value = false
    }, 200)
}

const toggleCareerDropdown = () => {
    clearTimeout(dropdownTimer)
    isCareerDropdownOpen.value = !isCareerDropdownOpen.value
}

const syncScrollState = () => {
    const currentScrollY = window.scrollY || document.documentElement.scrollTop

    // 1. Desktop Pill Logic (Selalu terbuka, sedikit lebih ramping saat scroll)
    isScrolled.value = currentScrollY > 40

    // 2. Mobile Bottom Dock Logic (Selalu tampil, hanya sembunyi khusus saat masuk area Footer)
    const scrollHeight = document.documentElement.scrollHeight
    const clientHeight = window.innerHeight || document.documentElement.clientHeight
    const distanceFromBottom = scrollHeight - (currentScrollY + clientHeight)

    if (isMobileDrawerOpen.value) {
        isMobileDockHidden.value = false
    } else {
        isMobileDockHidden.value = distanceFromBottom <= 160
    }

    // 3. Scroll Spy Active Section
    updateActiveSection()
    rafId = null
}

const handleScroll = () => {
    if (rafId === null) {
        rafId = window.requestAnimationFrame(syncScrollState)
    }
}

const handleDocumentClick = (event) => {
    if (!event.target.closest('.career-dropdown-container')) {
        isCareerDropdownOpen.value = false
    }
}

onMounted(() => {
    cacheSectionElements()
    syncScrollState()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    document.addEventListener('click', handleDocumentClick)
})

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
    window.removeEventListener('resize', handleScroll)
    document.removeEventListener('click', handleDocumentClick)
    clearTimeout(dropdownTimer)
    if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
    }
})
</script>
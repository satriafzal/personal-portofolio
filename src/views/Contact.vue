<template>
    <section ref="contactRef" class="py-20 sm:py-28 relative z-20" id="contact">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <!-- Section Header -->
            <div class="gsap-contact-header opacity-0 max-w-3xl mx-auto text-center mb-12 sm:mb-16">
                <p class="text-purple-600 dark:text-purple-400 font-semibold text-sm tracking-wider uppercase mb-2">
                    Get In Touch
                </p>
                <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
                    Let's Collaborate
                </h2>
                <p class="text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed">
                    Have a project in mind or want to work together? Send me a message and I'll get back to you as soon
                    as possible.
                </p>
            </div>

            <!-- Contact Form Container -->
            <div class="gsap-contact-form opacity-0 max-w-3xl mx-auto">
                <form @submit.prevent="handleSubmit"
                    class="bg-white/85 dark:bg-slate-900/60 border border-purple-200/70 dark:border-purple-500/10 rounded-2xl p-6 sm:p-10 backdrop-blur-md shadow-xl shadow-purple-500/10 dark:shadow-purple-500/5 hover:border-purple-300 dark:hover:border-purple-500/20 transition-all duration-300">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <!-- Name Input -->
                        <div class="flex flex-col text-left">
                            <label for="name" class="text-slate-700 dark:text-slate-300 text-sm font-medium mb-2">
                                Your Name
                            </label>
                            <input v-model.trim="form.name" type="text" id="name" name="name" required
                                :disabled="isSubmitting" placeholder="Enter your name"
                                class="w-full bg-purple-50/50 dark:bg-slate-950/60 border border-purple-200 dark:border-purple-500/20 rounded-xl px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed" />
                        </div>

                        <!-- Email Input -->
                        <div class="flex flex-col text-left">
                            <label for="email" class="text-slate-700 dark:text-slate-300 text-sm font-medium mb-2">
                                Email Address
                            </label>
                            <input v-model.trim="form.email" type="email" id="email" name="email" required
                                :disabled="isSubmitting" placeholder="Enter your email"
                                class="w-full bg-purple-50/50 dark:bg-slate-950/60 border border-purple-200 dark:border-purple-500/20 rounded-xl px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed" />
                        </div>

                        <!-- Subject Input -->
                        <div class="md:col-span-2 flex flex-col text-left">
                            <label for="subject" class="text-slate-700 dark:text-slate-300 text-sm font-medium mb-2">
                                Subject
                            </label>
                            <input v-model.trim="form.subject" type="text" id="subject" name="subject" required
                                :disabled="isSubmitting" placeholder="Enter your subject"
                                class="w-full bg-purple-50/50 dark:bg-slate-950/60 border border-purple-200 dark:border-purple-500/20 rounded-xl px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed" />
                        </div>

                        <!-- Message Textarea -->
                        <div class="md:col-span-2 flex flex-col text-left">
                            <label for="message" class="text-slate-700 dark:text-slate-300 text-sm font-medium mb-2">
                                Message
                            </label>
                            <textarea v-model.trim="form.message" id="message" name="message" rows="5" required
                                :disabled="isSubmitting" placeholder="Tell me about your project..."
                                class="w-full bg-purple-50/50 dark:bg-slate-950/60 border border-purple-200 dark:border-purple-500/20 rounded-xl p-4 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all duration-200 resize-none disabled:opacity-60 disabled:cursor-not-allowed"></textarea>
                        </div>

                        <!-- Submit Button -->
                        <div class="md:col-span-2 mt-2">
                            <button type="submit" :disabled="isSubmitting"
                                class="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold py-3.5 px-6 rounded-xl shadow-lg shadow-purple-600/25 flex items-center justify-center gap-2 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer group disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0">
                                <template v-if="isSubmitting">
                                    <svg class="w-5 h-5 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor"
                                            stroke-width="4"></circle>
                                        <path class="opacity-75" fill="currentColor"
                                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                                        </path>
                                    </svg>
                                    <span>Sending...</span>
                                </template>
                                <template v-else>
                                    <span>Send Message</span>
                                    <svg class="w-5 h-5 rotate-90 transform group-hover:translate-x-1 transition-transform duration-200"
                                        fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                                    </svg>
                                </template>
                            </button>
                        </div>

                    </div>
                </form>
            </div>

        </div>

        <!-- Toast Notification -->
        <Teleport to="body">
            <Transition
                enter-active-class="transition ease-out duration-300"
                enter-from-class="opacity-0 -translate-y-4 sm:translate-y-0 sm:translate-x-8 scale-95"
                enter-to-class="opacity-100 translate-y-0 sm:translate-x-0 scale-100"
                leave-active-class="transition ease-in duration-200"
                leave-from-class="opacity-100 translate-y-0 sm:translate-x-0 scale-100"
                leave-to-class="opacity-0 -translate-y-4 sm:translate-y-0 sm:translate-x-8 scale-95"
            >
                <div v-if="toast.visible" role="status" aria-live="polite"
                    class="fixed top-5 right-4 left-4 sm:left-auto sm:right-6 z-[100] sm:max-w-md w-auto pointer-events-auto">
                    <div class="flex items-start gap-3.5 p-4 rounded-2xl backdrop-blur-xl border shadow-2xl"
                        :class="toast.type === 'success'
                            ? 'bg-white/95 dark:bg-slate-900/95 border-emerald-300 dark:border-emerald-500/30 shadow-emerald-500/15 dark:shadow-emerald-950/40'
                            : 'bg-white/95 dark:bg-slate-900/95 border-rose-300 dark:border-rose-500/30 shadow-rose-500/15 dark:shadow-rose-950/40'">

                        <!-- Status Icon -->
                        <div class="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center"
                            :class="toast.type === 'success'
                                ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/25'
                                : 'bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-500/25'">
                            <svg v-if="toast.type === 'success'" class="w-5 h-5" fill="none" stroke="currentColor"
                                viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"
                                    d="M5 13l4 4L19 7"></path>
                            </svg>
                            <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"
                                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z">
                                </path>
                            </svg>
                        </div>

                        <!-- Message -->
                        <div class="flex-1 min-w-0 pt-0.5">
                            <p class="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                                {{ toast.title }}
                            </p>
                            <p class="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                                {{ toast.message }}
                            </p>
                        </div>

                        <!-- Close Button -->
                        <button type="button" @click="hideToast" aria-label="Close notification"
                            class="shrink-0 p-1 rounded-lg text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </Transition>
        </Teleport>
    </section>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xwvjknqr'

const contactRef = ref(null)
const isSubmitting = ref(false)
let ctx
let toastTimer = null

const form = reactive({
    name: '',
    email: '',
    subject: '',
    message: ''
})

const toast = reactive({
    visible: false,
    type: 'success',
    title: '',
    message: ''
})

const showToast = (type, title, message) => {
    clearTimeout(toastTimer)
    toast.type = type
    toast.title = title
    toast.message = message
    toast.visible = true

    toastTimer = setTimeout(() => {
        toast.visible = false
    }, 5000)
}

const hideToast = () => {
    clearTimeout(toastTimer)
    toast.visible = false
}

const resetForm = () => {
    form.name = ''
    form.email = ''
    form.subject = ''
    form.message = ''
}

const handleSubmit = async () => {
    if (isSubmitting.value) return
    isSubmitting.value = true

    try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: form.name,
                email: form.email,
                subject: form.subject,
                message: form.message
            })
        })

        const data = await response.json().catch(() => null)

        if (response.ok) {
            resetForm()
            showToast(
                'success',
                'Message Sent!',
                "Thanks for reaching out. I'll get back to you as soon as possible."
            )
        } else {
            const errorMsg = data?.errors?.map((err) => err.message).join(', ')
                || 'Failed to send your message. Please check your inputs and try again.'
            showToast('error', 'Something Went Wrong', errorMsg)
        }
    } catch {
        showToast(
            'error',
            'Network Error',
            'Unable to send message right now. Please check your connection and try again.'
        )
    } finally {
        isSubmitting.value = false
    }
}

onMounted(() => {
    ctx = gsap.context(() => {
        gsap.fromTo('.gsap-contact-header',
            { opacity: 0, y: 30 },
            {
                scrollTrigger: {
                    trigger: '.gsap-contact-header',
                    start: 'top 85%',
                },
                opacity: 1,
                y: 0,
                duration: 0.9,
                ease: 'power3.out'
            }
        )

        gsap.fromTo('.gsap-contact-form',
            { opacity: 0, y: 40 },
            {
                scrollTrigger: {
                    trigger: '.gsap-contact-form',
                    start: 'top 85%',
                },
                opacity: 1,
                y: 0,
                duration: 0.9,
                delay: 0.15,
                ease: 'power3.out'
            }
        )
    }, contactRef.value)
})

onUnmounted(() => {
    clearTimeout(toastTimer)
    if (ctx) ctx.revert()
})
</script>
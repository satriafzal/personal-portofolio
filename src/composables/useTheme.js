import { ref } from 'vue'

const STORAGE_KEY = 'theme'
const DARK_THEME_COLOR = '#120c1f'
const LIGHT_THEME_COLOR = '#f8f7fc'

const isDark = ref(true)
let isInitialized = false

const applyTheme = (dark) => {
  isDark.value = dark
  if (typeof document === 'undefined') return

  document.documentElement.classList.toggle('dark', dark)
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light'

  const themeMeta = document.querySelector('meta[name="theme-color"]')
  if (themeMeta) {
    themeMeta.setAttribute('content', dark ? DARK_THEME_COLOR : LIGHT_THEME_COLOR)
  }
}

export const initTheme = () => {
  if (isInitialized || typeof window === 'undefined') return
  isInitialized = true

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  const saved = localStorage.getItem(STORAGE_KEY)

  if (saved === 'dark' || saved === 'light') {
    applyTheme(saved === 'dark')
  } else {
    applyTheme(mediaQuery.matches)
  }

  // Ikuti perubahan tema sistem/OS secara otomatis jika user belum memilih manual
  const handleSystemChange = (event) => {
    const manualChoice = localStorage.getItem(STORAGE_KEY)
    if (!manualChoice) {
      applyTheme(event.matches)
    }
  }

  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener('change', handleSystemChange)
  } else if (mediaQuery.addListener) {
    mediaQuery.addListener(handleSystemChange)
  }
}

export const useTheme = () => {
  initTheme()

  const toggleTheme = () => {
    const nextDark = !isDark.value
    localStorage.setItem(STORAGE_KEY, nextDark ? 'dark' : 'light')
    applyTheme(nextDark)
  }

  return {
    isDark,
    toggleTheme,
  }
}

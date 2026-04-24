import { ref, watch } from 'vue'

const isDark = ref(true)

const toggleTheme = () => {
  isDark.value = !isDark.value
}

const setTheme = (dark) => {
  isDark.value = dark
}

watch(isDark, (dark) => {
  if (dark) {
    document.documentElement.classList.remove('light-theme')
    document.documentElement.classList.add('dark-theme')
    document.body.style.backgroundColor = '#0a0a0f'
    document.body.style.color = '#ffffff'
  } else {
    document.documentElement.classList.remove('dark-theme')
    document.documentElement.classList.add('light-theme')
    document.body.style.backgroundColor = '#f8fafc'
    document.body.style.color = '#1e293b'
  }
  
  localStorage.setItem('theme', dark ? 'dark' : 'light')
}, { immediate: true })

const initTheme = () => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme === 'light') {
    isDark.value = false
  } else {
    isDark.value = true
  }
}

export function useTheme() {
  return {
    isDark,
    toggleTheme,
    setTheme,
    initTheme
  }
}

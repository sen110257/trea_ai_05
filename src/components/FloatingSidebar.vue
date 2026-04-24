<template>
  <div class="fixed right-4 top-1/2 transform -translate-y-1/2 z-50 hidden lg:block">
    <div class="rounded-full p-2 border space-y-2 relative overflow-hidden"
         :class="sidebarWrapperClass">
      <div class="absolute inset-0 bg-gradient-to-br from-neon-blue/5 via-transparent to-neon-purple/5"></div>
      
      <button 
        @click="scrollToTop"
        v-show="showScrollTop"
        class="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 group relative overflow-hidden"
        :class="scrollTopButtonClass"
        title="返回顶部"
      >
        <div class="absolute inset-0 bg-gradient-to-br from-neon-blue/10 to-neon-purple/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <svg class="w-5 h-5 group-hover:-translate-y-0.5 transition-transform relative z-10" 
             fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
        </svg>
      </button>
      
      <div class="space-y-2 py-2">
        <button
          v-for="item in navItems"
          :key="item.id"
          @click="scrollToSection(item.href)"
          class="group relative flex items-center justify-center"
          :title="item.name"
        >
          <span class="absolute right-full mr-3 px-3 py-1.5 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-50 transform group-hover:translate-x-0 translate-x-2"
                :class="tooltipClass">
            {{ item.name }}
          </span>
          
          <div class="absolute inset-0 rounded-full bg-gradient-to-br from-neon-blue/10 to-neon-purple/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          <div class="absolute inset-0 rounded-full border border-neon-blue/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
          
          <span 
            class="w-3 h-3 rounded-full transition-all duration-300 relative z-10"
            :class="isActiveSection(item.href) 
              ? 'bg-neon-blue shadow-lg shadow-neon-blue/50 scale-125' 
              : 'bg-gray-600 hover:bg-neon-blue/50 scale-100'"
          >
            <span v-if="isActiveSection(item.href)" 
                  class="absolute inset-0 rounded-full bg-neon-blue animate-ping opacity-20"></span>
          </span>
        </button>
      </div>
      
      <button 
        @click="scrollToSection('#test-drive')"
        class="w-12 h-12 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg shadow-neon-blue/30 group relative overflow-hidden"
        title="联系我们"
      >
        <div class="absolute inset-0 bg-gradient-to-r from-white/20 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div class="absolute inset-0 rounded-full border-2 border-white/30 scale-100 group-hover:scale-110 transition-transform duration-300 opacity-0 group-hover:opacity-100"></div>
        <svg class="w-5 h-5 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      </button>
    </div>
  </div>
  
  <div class="fixed bottom-6 right-6 lg:hidden z-50">
    <button 
      @click="toggleMobileMenu"
      class="w-14 h-14 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple flex items-center justify-center shadow-lg shadow-neon-blue/30 transition-all duration-300 group relative overflow-hidden"
      :class="mobileMenuOpen && 'rotate-45'"
    >
      <div class="absolute inset-0 bg-gradient-to-r from-white/20 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <svg v-if="!mobileMenuOpen" class="w-6 h-6 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
      </svg>
      <svg v-else class="w-6 h-6 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>
    
    <Transition name="mobile-menu">
      <div 
        v-if="mobileMenuOpen"
        class="absolute bottom-full right-0 mb-3 space-y-2"
      >
        <button 
          @click="scrollToTop"
          v-show="showScrollTop"
          class="w-12 h-12 rounded-full glass border flex items-center justify-center transition-all duration-300 group"
          :class="mobileButtonClass"
        >
          <svg class="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
          </svg>
        </button>
        
        <button 
          v-for="item in navItems.slice().reverse()"
          :key="item.id"
          @click="scrollToSection(item.href)"
          class="w-12 h-12 rounded-full glass border flex items-center justify-center transition-all duration-300 group"
          :class="mobileButtonClass"
          :title="item.name"
        >
          <span 
            class="w-2 h-2 rounded-full transition-all duration-300"
            :class="isActiveSection(item.href) ? 'bg-neon-blue scale-125' : 'bg-gray-500 group-hover:bg-neon-blue'"
          ></span>
        </button>
        
        <button 
          @click="scrollToSection('#test-drive')"
          class="w-12 h-12 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple flex items-center justify-center transition-all duration-300"
        >
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </button>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useTheme } from '../composables/useTheme'

const { isDark } = useTheme()

const showScrollTop = ref(false)
const mobileMenuOpen = ref(false)
const currentSection = ref('#hero')

const navItems = [
  { id: 1, name: '首页', href: '#hero' },
  { id: 2, name: '概念车型', href: '#models' },
  { id: 3, name: '智能科技', href: '#tech' },
  { id: 4, name: '动力性能', href: '#performance' },
  { id: 5, name: '外观内饰', href: '#design' },
  { id: 6, name: '金融方案', href: '#finance' },
  { id: 7, name: '门店网络', href: '#stores' },
  { id: 8, name: '品牌故事', href: '#story' },
  { id: 9, name: '预约试驾', href: '#test-drive' },
]

const sidebarWrapperClass = computed(() => ({
  'glass-strong': true,
  'border-dark-border': isDark.value,
  'border-light-border': !isDark.value,
}))

const scrollTopButtonClass = computed(() => ({
  'bg-dark-card': isDark.value,
  'border-dark-border': isDark.value,
  'text-gray-400': isDark.value,
  'hover:border-neon-blue': isDark.value,
  'hover:text-neon-blue': isDark.value,
  'bg-light-card': !isDark.value,
  'border-light-border': !isDark.value,
  'text-light-text-secondary': !isDark.value,
}))

const tooltipClass = computed(() => ({
  'glass': true,
  'text-white': isDark.value,
  'text-light-text': !isDark.value,
  'border-dark-border': isDark.value,
  'border-light-border': !isDark.value,
}))

const mobileButtonClass = computed(() => ({
  'border-dark-border': isDark.value,
  'text-gray-400': isDark.value,
  'hover:border-neon-blue': isDark.value,
  'hover:text-neon-blue': isDark.value,
  'border-light-border': !isDark.value,
  'text-light-text-secondary': !isDark.value,
}))

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
  mobileMenuOpen.value = false
}

const scrollToSection = (href) => {
  const element = document.querySelector(href)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
  mobileMenuOpen.value = false
}

const isActiveSection = (href) => {
  return currentSection.value === href
}

const handleScroll = () => {
  showScrollTop.value = window.scrollY > 300
  
  const sections = navItems.map(item => item.href)
  
  for (const section of sections.slice().reverse()) {
    const element = document.querySelector(section)
    if (element) {
      const rect = element.getBoundingClientRect()
      if (rect.top <= 200) {
        currentSection.value = section
        break
      }
    }
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.mobile-menu-enter-active {
  transition: all 0.3s ease-out;
}

.mobile-menu-leave-active {
  transition: all 0.2s ease-in;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>

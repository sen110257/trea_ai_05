<template>
  <nav 
    class="fixed top-0 left-0 right-0 z-[100] transition-all duration-500"
    :class="isScrolled ? 'py-2' : 'py-4'"
  >
    <div 
      class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      :class="isScrolled ? 'scale-[0.99]' : ''"
    >
      <div 
        class="relative glass-strong rounded-2xl border border-glass-border shadow-outer-glow transition-all duration-500 overflow-hidden"
        :class="isScrolled ? 'backdrop-blur-3xl bg-dark-layer-1/90' : ''"
      >
        <div class="tech-corner tech-corner-tl"></div>
        <div class="tech-corner tech-corner-tr"></div>
        <div class="tech-corner tech-corner-bl"></div>
        <div class="tech-corner tech-corner-br"></div>
        
        <div class="absolute inset-0 bg-gradient-to-r from-neon-blue/5 via-transparent to-neon-purple/5 pointer-events-none"></div>
        
        <div class="relative flex items-center justify-between h-16 sm:h-18 lg:h-20 px-6">
          <div class="flex-shrink-0">
            <a href="#hero" class="flex items-center space-x-3 group">
              <div class="relative">
                <div class="absolute inset-0 bg-neon-blue/30 rounded-xl blur-md animate-pulse"></div>
                <div class="relative w-11 h-11 rounded-xl bg-gradient-to-br from-dark-layer-2 to-dark-card border border-neon-blue/30 flex items-center justify-center group-hover:border-neon-blue/60 transition-all duration-300 shadow-neon-blue-sm">
                  <span class="text-2xl font-tech font-bold text-gradient">F</span>
                </div>
              </div>
              <div class="hidden sm:block">
                <span class="font-tech font-bold text-xl sm:text-2xl text-white tracking-wider group-hover:text-gradient transition-all duration-300">FUTURE</span>
                <div class="h-0.5 bg-gradient-to-r from-neon-blue to-neon-purple w-0 group-hover:w-full transition-all duration-500"></div>
              </div>
            </a>
          </div>
          
          <div class="hidden lg:block flex-1 max-w-2xl mx-8">
            <div class="flex items-center justify-center space-x-1">
              <a 
                v-for="item in navItems" 
                :key="item.id"
                :href="item.href"
                class="relative px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-all duration-300 group"
              >
                <span class="relative z-10">{{ item.name }}</span>
                <span class="absolute inset-0 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span class="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-neon-blue to-neon-purple group-hover:w-3/4 transition-all duration-300 rounded-full"></span>
              </a>
            </div>
          </div>
          
          <div class="hidden md:flex items-center space-x-4">
            <a 
              href="tel:400-888-FUTURE"
              class="hidden lg:flex items-center space-x-2 text-sm text-gray-400 hover:text-neon-blue transition-colors duration-300 group"
            >
              <span class="text-lg group-hover:scale-110 transition-transform">📞</span>
              <span class="font-medium">400-888-FUTURE</span>
            </a>
            <a 
              href="#test-drive"
              class="relative neon-button px-6 py-2.5 rounded-xl font-semibold text-deep-space overflow-hidden group"
            >
              <span class="relative z-10 flex items-center space-x-2">
                <span>预约试驾</span>
                <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </a>
          </div>
          
          <div class="lg:hidden">
            <button 
              @click="toggleMobileMenu"
              class="relative w-11 h-11 rounded-xl bg-dark-layer-2 border border-dark-border flex items-center justify-center text-gray-400 hover:text-neon-blue hover:border-neon-blue/50 transition-all duration-300"
              :class="isMobileMenuOpen && 'border-neon-blue/50 text-neon-blue'"
            >
              <div class="relative w-5 h-5">
                <span 
                  class="absolute left-0 w-5 h-0.5 bg-current transform transition-all duration-300"
                  :class="isMobileMenuOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'"
                ></span>
                <span 
                  class="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-0.5 bg-current transition-all duration-300"
                  :class="isMobileMenuOpen && 'opacity-0 scale-0'"
                ></span>
                <span 
                  class="absolute left-0 bottom-0 w-5 h-0.5 bg-current transform transition-all duration-300"
                  :class="isMobileMenuOpen ? 'top-1/2 -translate-y-1/2 -rotate-45' : ''"
                ></span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
    
    <Transition name="slide-fade">
      <div 
        v-if="isMobileMenuOpen"
        class="lg:hidden mt-3 mx-4"
      >
        <div class="glass-strong rounded-2xl border border-glass-border shadow-outer-glow overflow-hidden">
          <div class="p-4 space-y-2">
            <a 
              v-for="item in navItems" 
              :key="item.id"
              :href="item.href"
              @click="isMobileMenuOpen = false"
              class="flex items-center justify-between px-4 py-3 rounded-xl text-gray-300 hover:text-neon-blue hover:bg-neon-blue/5 border border-transparent hover:border-neon-blue/20 transition-all duration-300 group"
            >
              <span class="font-medium">{{ item.name }}</span>
              <svg class="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
          
          <div class="p-4 border-t border-dark-border">
            <a 
              href="#test-drive"
              @click="isMobileMenuOpen = false"
              class="neon-button w-full py-3 rounded-xl font-semibold text-deep-space flex items-center justify-center space-x-2"
            >
              <span>预约试驾</span>
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a 
              href="tel:400-888-FUTURE"
              class="mt-3 w-full py-3 rounded-xl border border-neon-blue/30 text-neon-blue font-medium flex items-center justify-center space-x-2 hover:bg-neon-blue/5 transition-colors"
            >
              <span>📞</span>
              <span>400-888-FUTURE</span>
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const navItems = [
  { id: 1, name: '首页', href: '#hero' },
  { id: 2, name: '概念车型', href: '#models' },
  { id: 3, name: '智能科技', href: '#tech' },
  { id: 4, name: '动力性能', href: '#performance' },
  { id: 5, name: '外观内饰', href: '#design' },
  { id: 6, name: '品牌故事', href: '#story' },
]

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.2s ease-in;
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>

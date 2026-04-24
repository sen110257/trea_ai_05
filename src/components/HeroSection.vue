<template>
  <section id="hero" class="relative h-screen w-full overflow-hidden">
    <div class="absolute inset-0">
      <div 
        v-for="(slide, index) in slides" 
        :key="index"
        class="absolute inset-0 transition-all duration-1500 ease-in-out"
        :class="{ 
          'opacity-100 scale-100 z-10': currentSlide === index, 
          'opacity-0 scale-105 z-0': currentSlide !== index 
        }"
      >
        <div 
          class="absolute inset-0 bg-cover bg-center"
          :style="{ backgroundImage: `url(${slide.image})` }"
        ></div>
        <div class="absolute inset-0 bg-gradient-to-b from-deep-space/60 via-dark-bg/40 to-dark-bg"></div>
        <div class="absolute inset-0 bg-gradient-to-r from-neon-blue/5 via-transparent to-neon-purple/5"></div>
      </div>
    </div>
    
    <div class="absolute inset-0 grid-bg opacity-40 pointer-events-none"></div>
    <div class="absolute inset-0 dot-pattern opacity-20 pointer-events-none"></div>
    
    <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-blue/50 to-transparent"></div>
    <div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-purple/50 to-transparent"></div>
    
    <div class="absolute top-20 left-10 w-px h-32 bg-gradient-to-b from-neon-blue/30 to-transparent hidden lg:block"></div>
    <div class="absolute top-20 right-10 w-px h-32 bg-gradient-to-b from-neon-purple/30 to-transparent hidden lg:block"></div>
    <div class="absolute bottom-32 left-10 w-20 h-px bg-gradient-to-r from-neon-blue/30 to-transparent hidden lg:block"></div>
    <div class="absolute bottom-32 right-10 w-20 h-px bg-gradient-to-l from-neon-purple/30 to-transparent hidden lg:block"></div>
    
    <div class="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-neon-blue/10 blur-3xl animate-pulse-slow pointer-events-none"></div>
    <div class="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-neon-purple/10 blur-3xl animate-pulse-slow pointer-events-none" style="animation-delay: 1s;"></div>
    
    <div class="relative h-full flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-24">
      <div class="text-center max-w-6xl mx-auto z-20">
        <div class="mb-6 fade-in-up">
          <div class="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-strong border border-glass-border mb-6">
            <span class="w-2 h-2 rounded-full bg-neon-blue animate-pulse"></span>
            <span class="text-sm font-tech text-neon-blue tracking-wider">FUTURE MOBILITY SYSTEM</span>
            <span class="w-2 h-2 rounded-full bg-neon-purple animate-pulse" style="animation-delay: 0.5s;"></span>
          </div>
          
          <h1 class="font-tech text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-tight mb-4">
            <span class="text-white block">未来已至</span>
            <span class="relative inline-block mt-2">
              <span class="text-gradient text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black">FUTURE X</span>
              <span class="absolute -inset-4 bg-gradient-to-r from-neon-blue/20 via-neon-purple/20 to-neon-cyan/20 blur-xl opacity-50 animate-pulse-slow"></span>
            </span>
          </h1>
        </div>
        
        <p class="text-base sm:text-lg md:text-xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed fade-in-up" style="animation-delay: 0.1s;">
          突破想象边界，重新定义未来出行。
          <br class="hidden sm:block" />
          <span class="inline-flex items-center space-x-2 mt-2">
            <span class="px-3 py-1 rounded-full bg-neon-blue/10 border border-neon-blue/30 text-neon-blue text-sm font-medium">智能驾驶</span>
            <span class="text-gray-500">·</span>
            <span class="px-3 py-1 rounded-full bg-neon-purple/10 border border-neon-purple/30 text-neon-purple text-sm font-medium">极致性能</span>
            <span class="text-gray-500">·</span>
            <span class="px-3 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan text-sm font-medium">未来美学</span>
          </span>
        </p>
        
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-16 fade-in-up" style="animation-delay: 0.2s;">
          <a 
            href="#models" 
            class="group relative neon-button px-8 sm:px-10 py-4 rounded-xl font-bold text-base sm:text-lg text-deep-space overflow-hidden w-full sm:w-auto"
          >
            <span class="relative z-10 flex items-center justify-center space-x-2">
              <span>探索车型</span>
              <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </a>
          <a 
            href="#test-drive" 
            class="group relative px-8 sm:px-10 py-4 rounded-xl font-bold text-base sm:text-lg border border-neon-blue/50 text-neon-blue overflow-hidden transition-all duration-300 hover:bg-neon-blue/5 hover:border-neon-blue w-full sm:w-auto"
          >
            <span class="relative z-10 flex items-center justify-center space-x-2">
              <span>预约试驾</span>
              <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </a>
        </div>
        
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto fade-in-up" style="animation-delay: 0.3s;">
          <div 
            v-for="(stat, index) in stats" 
            :key="stat.id"
            class="group relative"
          >
            <div class="absolute inset-0 bg-gradient-to-br from-neon-blue/5 to-neon-purple/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
            <div class="relative glass-strong rounded-2xl p-4 sm:p-6 border border-glass-border hover:border-neon-blue/30 transition-all duration-500">
              <div class="relative">
                <div 
                  class="text-3xl sm:text-4xl lg:text-5xl font-tech font-black mb-2"
                  :class="index % 2 === 0 ? 'text-gradient' : 'text-gradient-alt'"
                >
                  {{ stat.value }}
                  <span class="text-lg sm:text-xl text-steel-gray font-normal">{{ stat.unit }}</span>
                </div>
                <div class="text-sm text-gray-400 font-medium">{{ stat.label }}</div>
              </div>
              <div class="mt-3 h-1 bg-dark-border rounded-full overflow-hidden">
                <div 
                  class="h-full rounded-full transition-all duration-1000"
                  :class="index % 2 === 0 ? 'bg-gradient-to-r from-neon-blue to-neon-cyan' : 'bg-gradient-to-r from-neon-purple to-neon-blue'"
                  :style="{ width: stat.percentage }"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="absolute bottom-24 sm:bottom-28 left-1/2 transform -translate-x-1/2 z-20">
      <div class="flex items-center space-x-3">
        <button
          v-for="(slide, index) in slides"
          :key="index"
          @click="goToSlide(index)"
          class="group relative"
        >
          <div 
            class="h-2 rounded-full transition-all duration-500 cursor-pointer overflow-hidden"
            :class="currentSlide === index 
              ? 'w-12 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-cyan' 
              : 'w-2 bg-white/20 hover:bg-white/40'"
          >
            <div 
              v-if="currentSlide === index"
              class="h-full bg-white/30 animate-shimmer"
              style="background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent); background-size: 200% 100%;"
            ></div>
          </div>
        </button>
      </div>
    </div>
    
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center z-20">
      <div class="text-xs text-gray-500 mb-3 tracking-wider uppercase">Scroll Down</div>
      <div class="relative w-8 h-14 mx-auto">
        <div class="absolute inset-0 rounded-full border border-neon-blue/30"></div>
        <div class="absolute inset-0 flex items-start justify-center pt-3">
          <div class="w-1.5 h-4 bg-gradient-to-b from-neon-blue to-neon-purple rounded-full animate-bounce"></div>
        </div>
      </div>
    </div>
    
    <button 
      @click="prevSlide"
      class="hidden sm:flex absolute left-4 sm:left-8 top-1/2 transform -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-full glass-strong border border-glass-border items-center justify-center hover:border-neon-blue/50 hover:bg-neon-blue/5 transition-all duration-300 z-20 group"
    >
      <svg class="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 group-hover:text-neon-blue transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
    </button>
    <button 
      @click="nextSlide"
      class="hidden sm:flex absolute right-4 sm:right-8 top-1/2 transform -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-full glass-strong border border-glass-border items-center justify-center hover:border-neon-blue/50 hover:bg-neon-blue/5 transition-all duration-300 z-20 group"
    >
      <svg class="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 group-hover:text-neon-blue transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
    </button>
    
    <div class="absolute top-1/2 left-0 right-0 -translate-y-1/2 pointer-events-none hidden xl:block">
      <div class="flex items-center justify-between px-8">
        <div class="flex items-center space-x-2">
          <div class="w-8 h-px bg-gradient-to-r from-neon-blue/30 to-transparent"></div>
          <div class="w-2 h-2 rounded-full bg-neon-blue/30"></div>
        </div>
        <div class="flex items-center space-x-2">
          <div class="w-2 h-2 rounded-full bg-neon-purple/30"></div>
          <div class="w-8 h-px bg-gradient-to-l from-neon-purple/30 to-transparent"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const currentSlide = ref(0)
let autoPlayInterval = null

const slides = [
  {
    id: 1,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=futuristic%20concept%20sports%20car%20with%20neon%20blue%20lights%20driving%20through%20city%20at%20night%20cyberpunk%20style%20sleek%20aerodynamic%20design%20cinematic%20lighting&image_size=landscape_16_9'
  },
  {
    id: 2,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20electric%20concept%20car%20interior%20with%20holographic%20displays%20futuristic%20dashboard%20neon%20purple%20lighting%20high%20tech%20cabin%20premium%20materials&image_size=landscape_16_9'
  },
  {
    id: 3,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=autonomous%20flying%20car%20concept%20hovering%20above%20futuristic%20cityscape%20with%20neon%20lights%20sci-fi%20aesthetic%20advanced%20technology%20dramatic%20sky&image_size=landscape_16_9'
  }
]

const stats = [
  { id: 1, value: '0.9', unit: '秒', label: '百公里加速', percentage: '95%' },
  { id: 2, value: '850', unit: 'km', label: '综合续航', percentage: '90%' },
  { id: 3, value: 'L5', unit: '', label: '全自动驾驶', percentage: '100%' },
  { id: 4, value: '1800', unit: 'HP', label: '峰值马力', percentage: '98%' },
]

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % slides.length
}

const prevSlide = () => {
  currentSlide.value = (currentSlide.value - 1 + slides.length) % slides.length
}

const goToSlide = (index) => {
  currentSlide.value = index
}

onMounted(() => {
  autoPlayInterval = setInterval(nextSlide, 6000)
})

onUnmounted(() => {
  if (autoPlayInterval) {
    clearInterval(autoPlayInterval)
  }
})
</script>

<style scoped>
</style>

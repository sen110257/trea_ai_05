<template>
  <section id="hero" class="relative h-screen w-full overflow-hidden">
    <!-- Background Carousel -->
    <div class="absolute inset-0">
      <div 
        v-for="(slide, index) in slides" 
        :key="index"
        class="absolute inset-0 transition-opacity duration-1000"
        :class="{ 'opacity-100': currentSlide === index, 'opacity-0': currentSlide !== index }"
      >
        <div 
          class="absolute inset-0 bg-cover bg-center"
          :style="{ backgroundImage: `url(${slide.image})` }"
        ></div>
        <div class="absolute inset-0 bg-gradient-to-b from-dark-bg/70 via-dark-bg/50 to-dark-bg/90"></div>
      </div>
    </div>
    
    <!-- Grid Pattern Overlay -->
    <div class="absolute inset-0 grid-bg opacity-30"></div>
    
    <!-- Neon Lines -->
    <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-blue to-transparent opacity-50"></div>
    <div class="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-purple to-transparent opacity-50"></div>
    
    <!-- Content -->
    <div class="relative h-full flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-5xl mx-auto">
        <!-- Main Title -->
        <div class="mb-6">
          <h1 class="font-tech text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-4">
            <span class="text-white">未来已至</span>
            <br />
            <span class="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-blue bg-clip-text text-transparent animate-pulse-slow">
              FUTURE X
            </span>
          </h1>
        </div>
        
        <!-- Subtitle -->
        <p class="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          突破想象边界，重新定义未来出行。
          <br class="hidden sm:block" />
          <span class="text-neon-blue">智能驾驶</span> · <span class="text-neon-purple">极致性能</span> · <span class="text-neon-blue">未来美学</span>
        </p>
        
        <!-- CTA Buttons -->
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <a 
            href="#models" 
            class="neon-button px-10 py-4 rounded-lg font-bold text-lg text-dark-bg transition-all duration-300 hover:scale-105 w-full sm:w-auto"
          >
            探索车型
          </a>
          <a 
            href="#test-drive" 
            class="px-10 py-4 rounded-lg font-bold text-lg border-2 border-neon-blue text-neon-blue hover:bg-neon-blue/10 transition-all duration-300 hover:scale-105 w-full sm:w-auto"
          >
            预约试驾
          </a>
        </div>
        
        <!-- Stats -->
        <div class="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div class="text-center">
            <div class="text-3xl sm:text-4xl font-tech font-bold text-neon-blue neon-text">0.9</div>
            <div class="text-sm text-gray-400 mt-1">秒百公里加速</div>
          </div>
          <div class="text-center">
            <div class="text-3xl sm:text-4xl font-tech font-bold text-neon-purple">850</div>
            <div class="text-sm text-gray-400 mt-1">公里续航里程</div>
          </div>
          <div class="text-center">
            <div class="text-3xl sm:text-4xl font-tech font-bold text-neon-blue">L5</div>
            <div class="text-sm text-gray-400 mt-1">全自动驾驶</div>
          </div>
          <div class="text-center">
            <div class="text-3xl sm:text-4xl font-tech font-bold text-neon-purple">1800</div>
            <div class="text-sm text-gray-400 mt-1">马力最大功率</div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Carousel Indicators -->
    <div class="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-3">
      <button
        v-for="(slide, index) in slides"
        :key="index"
        @click="goToSlide(index)"
        class="w-3 h-3 rounded-full transition-all duration-300"
        :class="currentSlide === index ? 'bg-neon-blue w-8' : 'bg-white/30 hover:bg-white/50'"
      ></button>
    </div>
    
    <!-- Scroll Indicator -->
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center">
      <div class="text-sm text-gray-400 mb-2">向下滚动</div>
      <div class="w-6 h-10 border-2 border-neon-blue/50 rounded-full mx-auto flex justify-center">
        <div class="w-1.5 h-3 bg-neon-blue rounded-full mt-2 animate-bounce"></div>
      </div>
    </div>
    
    <!-- Side Navigation Arrows -->
    <button 
      @click="prevSlide"
      class="absolute left-4 sm:left-8 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full glass border border-neon-blue/30 flex items-center justify-center hover:border-neon-blue hover:bg-neon-blue/10 transition-all duration-300"
    >
      <svg class="w-6 h-6 text-neon-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
    </button>
    <button 
      @click="nextSlide"
      class="absolute right-4 sm:right-8 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full glass border border-neon-blue/30 flex items-center justify-center hover:border-neon-blue hover:bg-neon-blue/10 transition-all duration-300"
    >
      <svg class="w-6 h-6 text-neon-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
    </button>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const currentSlide = ref(0)
let autoPlayInterval = null

const slides = [
  {
    id: 1,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=futuristic%20concept%20sports%20car%20with%20neon%20blue%20lights%20driving%20through%20city%20at%20night%20cyberpunk%20style%20sleek%20aerodynamic%20design&image_size=landscape_16_9'
  },
  {
    id: 2,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20electric%20concept%20car%20interior%20with%20holographic%20displays%20futuristic%20dashboard%20neon%20purple%20lighting%20high%20tech%20cabin&image_size=landscape_16_9'
  },
  {
    id: 3,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=autonomous%20flying%20car%20concept%20hovering%20above%20futuristic%20cityscape%20with%20neon%20lights%20sci-fi%20aesthetic%20advanced%20technology&image_size=landscape_16_9'
  }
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
  autoPlayInterval = setInterval(nextSlide, 5000)
})

onUnmounted(() => {
  if (autoPlayInterval) {
    clearInterval(autoPlayInterval)
  }
})
</script>

<style scoped>
</style>

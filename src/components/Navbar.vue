<template>
  <nav class="fixed top-0 left-0 right-0 z-50 glass">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
        <!-- Logo -->
        <div class="flex-shrink-0">
          <a href="#hero" class="flex items-center space-x-2">
            <div class="w-10 h-10 rounded-lg neon-border flex items-center justify-center pulse-glow">
              <span class="text-neon-blue font-tech font-bold text-xl">F</span>
            </div>
            <span class="font-tech font-bold text-2xl text-white neon-text">FUTURE</span>
          </a>
        </div>
        
        <!-- Desktop Navigation -->
        <div class="hidden md:block">
          <div class="ml-10 flex items-baseline space-x-8">
            <a 
              v-for="item in navItems" 
              :key="item.id"
              :href="item.href"
              class="text-gray-300 hover:text-neon-blue px-3 py-2 text-sm font-medium transition-colors duration-300 relative group"
            >
              {{ item.name }}
              <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-neon-blue transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>
        </div>
        
        <!-- CTA Button -->
        <div class="hidden md:block">
          <a href="#test-drive" class="neon-button px-6 py-2.5 rounded-lg font-semibold text-dark-bg transition-all duration-300 hover:scale-105">
            预约试驾
          </a>
        </div>
        
        <!-- Mobile menu button -->
        <div class="md:hidden">
          <button 
            @click="isMobileMenuOpen = !isMobileMenuOpen"
            class="text-gray-300 hover:text-white p-2 rounded-lg transition-colors"
          >
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path v-if="!isMobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
    
    <!-- Mobile Menu -->
    <div 
      v-if="isMobileMenuOpen"
      class="md:hidden glass border-t border-dark-border"
    >
      <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
        <a 
          v-for="item in navItems" 
          :key="item.id"
          :href="item.href"
          @click="isMobileMenuOpen = false"
          class="text-gray-300 hover:text-neon-blue hover:bg-dark-card block px-3 py-2 rounded-md text-base font-medium transition-colors"
        >
          {{ item.name }}
        </a>
        <a 
          href="#test-drive"
          @click="isMobileMenuOpen = false"
          class="neon-button block text-center px-3 py-2 rounded-md font-semibold text-dark-bg mt-4"
        >
          预约试驾
        </a>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'

const isMobileMenuOpen = ref(false)

const navItems = [
  { id: 1, name: '首页', href: '#hero' },
  { id: 2, name: '概念车型', href: '#models' },
  { id: 3, name: '智能科技', href: '#tech' },
  { id: 4, name: '动力性能', href: '#performance' },
  { id: 5, name: '外观内饰', href: '#design' },
  { id: 6, name: '品牌故事', href: '#story' },
]
</script>

<style scoped>
</style>

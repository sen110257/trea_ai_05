<template>
  <div class="min-h-screen theme-transition"
       :class="appClass">
    <ParticleBackground />
    
    <div class="relative z-10">
      <Navbar />
      
      <HeroSection />
      
      <ModelsSection />
      
      <TechSection />
      
      <PerformanceSection />
      
      <DesignSection />
      
      <FinanceCalculator />
      
      <StoreLocator />
      
      <StorySection />
      
      <TestDriveSection />
      
      <Footer />
      
      <FloatingSidebar />
    </div>
  </div>
</template>

<script setup>
import { onMounted, computed } from 'vue'
import { useTheme } from './composables/useTheme'
import { useScrollReveal } from './composables/useScrollReveal'

import Navbar from './components/Navbar.vue'
import HeroSection from './components/HeroSection.vue'
import ModelsSection from './components/ModelsSection.vue'
import TechSection from './components/TechSection.vue'
import PerformanceSection from './components/PerformanceSection.vue'
import DesignSection from './components/DesignSection.vue'
import StorySection from './components/StorySection.vue'
import TestDriveSection from './components/TestDriveSection.vue'
import Footer from './components/Footer.vue'
import FloatingSidebar from './components/FloatingSidebar.vue'
import ParticleBackground from './components/ParticleBackground.vue'
import FinanceCalculator from './components/FinanceCalculator.vue'
import StoreLocator from './components/StoreLocator.vue'

const { initTheme, isDark } = useTheme()
const { initScrollReveal } = useScrollReveal()

const appClass = computed(() => ({
  'bg-dark-bg': isDark.value,
  'text-white': isDark.value,
  'bg-light-bg': !isDark.value,
  'text-light-text': !isDark.value,
}))

onMounted(() => {
  initTheme()
  initScrollReveal()
})
</script>

<style scoped>
</style>

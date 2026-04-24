<template>
  <div class="min-h-screen bg-dark-bg text-white">
    <!-- 顶部导航栏 -->
    <Navbar />
    
    <!-- 首屏视觉区 -->
    <HeroSection />
    
    <!-- 概念车型展示区 -->
    <ModelsSection />
    
    <!-- 核心智能科技板块 -->
    <TechSection />
    
    <!-- 动力性能介绍 -->
    <PerformanceSection />
    
    <!-- 车身外观内饰展示 -->
    <DesignSection />
    
    <!-- 品牌理念故事 -->
    <StorySection />
    
    <!-- 预约试驾表单 -->
    <TestDriveSection />
    
    <!-- 页脚 -->
    <Footer />
    
    <!-- 悬浮快捷侧边栏 -->
    <FloatingSidebar />
  </div>
</template>

<script setup>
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
</script>

<style scoped>
</style>

<template>
  <button 
    @click="toggleTheme"
    class="relative group flex items-center justify-center"
    :class="buttonClass"
  >
    <div class="relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 overflow-hidden"
         :class="wrapperClass">
      <div class="absolute inset-0 rounded-full"
           :class="bgClass">
      </div>
      
      <div class="absolute inset-0 rounded-full"
           :class="sunriseClass">
      </div>
      
      <div class="relative z-10 flex items-center justify-center transition-all duration-500"
           :class="iconTransform">
        <SunIcon v-if="isDark" :class="iconClass" />
        <MoonIcon v-else :class="moonIconClass" />
      </div>
      
      <div class="absolute top-1 left-1 w-4 h-4 rounded-full bg-dark-bg/30 transition-all duration-500"
           :class="moonShadowClass">
      </div>
      
      <div class="absolute inset-0 rounded-full overflow-hidden">
        <div 
          v-for="star in visibleStars"
          :key="star.id"
          class="absolute rounded-full bg-white"
          :style="{
            width: star.size + 'px',
            height: star.size + 'px',
            top: star.top + '%',
            left: star.left + '%',
            opacity: starOpacity,
            transition: 'opacity 0.5s ease'
          }"
        ></div>
      </div>
    </div>
    
    <div class="absolute -bottom-8 left-1/2 transform -translate-x-1/2 px-2 py-1 rounded glass text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
         :class="tooltipTextClass">
      {{ tooltipText }}
    </div>
  </button>
</template>

<script setup>
import { computed } from 'vue'
import { useTheme } from '../composables/useTheme'

const { isDark, toggleTheme } = useTheme()

const stars = computed(() => [
  { id: 1, size: 2, top: 15, left: 70 },
  { id: 2, size: 1.5, top: 25, left: 60 },
  { id: 3, size: 2, top: 40, left: 75 },
  { id: 4, size: 1.5, top: 60, left: 65 },
  { id: 5, size: 1.5, top: 50, left: 55 },
  { id: 6, size: 1, top: 30, left: 80 },
  { id: 7, size: 1.5, top: 70, left: 72 },
])

const visibleStars = computed(() => {
  return isDark.value ? stars.value : []
})

const starOpacity = computed(() => isDark.value ? 1 : 0)

const tooltipText = computed(() => isDark.value ? '切换至白昼模式' : '切换至暗夜模式')

const buttonClass = computed(() => ({
  'p-1': true,
  'glass-strong': true,
  'rounded-full': true,
  'border': true,
  'hover-lift': true,
  'hover-glow': true,
  'border-dark-border': isDark.value,
  'border-light-border': !isDark.value,
}))

const wrapperClass = computed(() => ({
  'bg-gradient-to-br': true,
  'from-dark-layer-2': isDark.value,
  'to-dark-layer-1': isDark.value,
  'from-slate-100': !isDark.value,
  'to-slate-200': !isDark.value,
  'border': true,
  'border-neon-blue/30': isDark.value,
  'border-neon-purple/30': !isDark.value,
}))

const bgClass = computed(() => ({
  'bg-gradient-to-br': true,
  'from-neon-blue/10': isDark.value,
  'to-neon-purple/10': isDark.value,
  'from-amber-300/20': !isDark.value,
  'to-orange-400/20': !isDark.value,
}))

const sunriseClass = computed(() => ({
  'bg-gradient-to-t': true,
  'from-orange-400/30': !isDark.value,
  'via-amber-300/20': !isDark.value,
  'to-transparent': !isDark.value,
  'translate-y-full': isDark.value,
  'translate-y-0': !isDark.value,
  'transition-transform': true,
  'duration-500': true,
}))

const iconTransform = computed(() => ({
  'transition-transform': true,
  'duration-500': true,
  'ease-out': true,
}))

const iconClass = computed(() => ({
  'w-5': true,
  'h-5': true,
  'text-amber-300': true,
  'transition-all': true,
  'duration-300': true,
  'group-hover:text-amber-200': true,
  'group-hover:scale-110': true,
}))

const moonIconClass = computed(() => ({
  'w-5': true,
  'h-5': true,
  'text-slate-700': true,
  'transition-all': true,
  'duration-300': true,
  'group-hover:text-slate-600': true,
  'group-hover:scale-110': true,
}))

const moonShadowClass = computed(() => ({
  'transition-all': true,
  'duration-500': true,
  'scale-100': !isDark.value,
  'scale-0': isDark.value,
  'translate-x-2': !isDark.value,
  'translate-x-0': isDark.value,
}))

const tooltipTextClass = computed(() => ({
  'text-white': isDark.value,
  'text-gray-700': !isDark.value,
}))
</script>

<script>
const SunIcon = {
  name: 'SunIcon',
  template: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="5"></circle>
      <line x1="12" y1="1" x2="12" y2="3"></line>
      <line x1="12" y1="21" x2="12" y2="23"></line>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
      <line x1="1" y1="12" x2="3" y2="12"></line>
      <line x1="21" y1="12" x2="23" y2="12"></line>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </svg>
  `
}

const MoonIcon = {
  name: 'MoonIcon',
  template: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </svg>
  `
}
</script>

<style scoped>
</style>

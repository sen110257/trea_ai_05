<template>
  <div class="fixed inset-0 pointer-events-none overflow-hidden z-0" v-if="isDark">
    <div class="absolute inset-0">
      <div class="absolute inset-0 grid-bg opacity-20"></div>
    </div>
    
    <div class="absolute inset-0" ref="starContainer">
      <div 
        v-for="star in stars" 
        :key="star.id"
        class="absolute rounded-full"
        :style="{
          left: star.left + '%',
          top: star.top + '%',
          width: star.size + 'px',
          height: star.size + 'px',
          backgroundColor: star.color,
          opacity: star.opacity,
          animationDelay: star.delay + 's',
          animationDuration: star.duration + 's',
          boxShadow: `0 0 ${star.size * 2}px ${star.color}, 0 0 ${star.size * 4}px ${star.color}40`
        }"
        :class="['star', star.className]"
      ></div>
    </div>
    
    <div class="absolute inset-0 overflow-hidden">
      <div 
        v-for="meteor in meteors"
        :key="meteor.id"
        class="absolute"
        :style="{
          left: meteor.left + '%',
          top: meteor.top + '%',
          width: meteor.width + 'px',
          height: '2px',
          background: `linear-gradient(90deg, transparent, ${meteor.color}, transparent)`,
          transform: `rotate(${meteor.angle}deg)`,
          animationDelay: meteor.delay + 's',
          animationDuration: meteor.duration + 's',
          opacity: meteor.opacity
        }"
        :class="['meteor-line']"
      ></div>
    </div>
    
    <div class="absolute inset-0 overflow-hidden">
      <div 
        v-for="particle in particles"
        :key="particle.id"
        class="absolute rounded-full"
        :style="{
          left: particle.left + '%',
          bottom: '-20px',
          width: particle.size + 'px',
          height: particle.size + 'px',
          background: `radial-gradient(circle, ${particle.color}, transparent)`,
          opacity: particle.opacity,
          animationDelay: particle.delay + 's',
          animationDuration: particle.duration + 's'
        }"
        :class="['floating-particle']"
      ></div>
    </div>
    
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div 
        v-for="line in lines"
        :key="line.id"
        class="absolute cyber-line"
        :style="{
          left: line.position + '%',
          top: line.top + '%',
          width: line.width + '%',
          animationDelay: line.delay + 's',
          opacity: line.opacity
        }"
      ></div>
    </div>
    
    <div class="absolute inset-0 pointer-events-none">
      <div 
        v-for="glow in glows"
        :key="glow.id"
        class="absolute rounded-full blur-3xl"
        :style="{
          left: glow.left + '%',
          top: glow.top + '%',
          width: glow.size + 'px',
          height: glow.size + 'px',
          background: `radial-gradient(circle, ${glow.color}30, transparent)`,
          animationDelay: glow.delay + 's',
          animationDuration: glow.duration + 's'
        }"
        :class="['glow-pulse']"
      ></div>
    </div>
  </div>
  
  <div class="fixed inset-0 pointer-events-none overflow-hidden z-0" v-else>
    <div class="absolute inset-0">
      <div class="absolute inset-0 grid-bg opacity-30"></div>
    </div>
    
    <div class="absolute inset-0 pointer-events-none">
      <div 
        v-for="glow in lightGlows"
        :key="glow.id"
        class="absolute rounded-full blur-3xl"
        :style="{
          left: glow.left + '%',
          top: glow.top + '%',
          width: glow.size + 'px',
          height: glow.size + 'px',
          background: `radial-gradient(circle, ${glow.color}20, transparent)`,
          animationDelay: glow.delay + 's',
          animationDuration: glow.duration + 's'
        }"
        :class="['glow-pulse']"
      ></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useTheme } from '../composables/useTheme'

const { isDark } = useTheme()

const stars = ref([])
const meteors = ref([])
const particles = ref([])
const lines = ref([])
const glows = ref([])
const lightGlows = ref([])

const generateStars = () => {
  const result = []
  const colors = ['#00f0ff', '#b026ff', '#00ffd5', '#ffffff', '#80f7ff', '#d480ff']
  const classNames = ['twinkle', 'sparkle']
  
  for (let i = 0; i < 80; i++) {
    result.push({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 3 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      opacity: Math.random() * 0.8 + 0.2,
      delay: Math.random() * 5,
      duration: Math.random() * 3 + 2,
      className: classNames[Math.floor(Math.random() * classNames.length)]
    })
  }
  return result
}

const generateMeteors = () => {
  const result = []
  const colors = ['#00f0ff', '#b026ff', '#00ffd5']
  
  for (let i = 0; i < 8; i++) {
    result.push({
      id: i,
      left: Math.random() * 80 + 10,
      top: Math.random() * 60 - 20,
      width: Math.random() * 100 + 80,
      color: colors[Math.floor(Math.random() * colors.length)],
      angle: 135,
      delay: Math.random() * 10,
      duration: Math.random() * 2 + 2,
      opacity: Math.random() * 0.5 + 0.3
    })
  }
  return result
}

const generateParticles = () => {
  const result = []
  const colors = ['#00f0ff', '#b026ff', '#00ffd5', '#80f7ff']
  
  for (let i = 0; i < 15; i++) {
    result.push({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      opacity: Math.random() * 0.4 + 0.1,
      delay: Math.random() * 8,
      duration: Math.random() * 10 + 8
    })
  }
  return result
}

const generateLines = () => {
  const result = []
  
  for (let i = 0; i < 6; i++) {
    result.push({
      id: i,
      position: Math.random() * 80 + 10,
      top: Math.random() * 100,
      width: Math.random() * 30 + 10,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.3 + 0.1
    })
  }
  return result
}

const generateGlows = () => {
  const result = []
  const colors = ['#00f0ff', '#b026ff', '#00ffd5']
  
  for (let i = 0; i < 5; i++) {
    result.push({
      id: i,
      left: Math.random() * 80 + 10,
      top: Math.random() * 80 + 10,
      size: Math.random() * 400 + 200,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 3,
      duration: Math.random() * 4 + 3
    })
  }
  return result
}

const generateLightGlows = () => {
  const result = []
  const colors = ['#00f0ff', '#b026ff']
  
  for (let i = 0; i < 4; i++) {
    result.push({
      id: i,
      left: Math.random() * 70 + 15,
      top: Math.random() * 70 + 15,
      size: Math.random() * 500 + 300,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 3,
      duration: Math.random() * 4 + 4
    })
  }
  return result
}

onMounted(() => {
  stars.value = generateStars()
  meteors.value = generateMeteors()
  particles.value = generateParticles()
  lines.value = generateLines()
  glows.value = generateGlows()
  lightGlows.value = generateLightGlows()
})
</script>

<style scoped>
@keyframes twinkle {
  0%, 100% {
    opacity: 0.2;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.3);
  }
}

@keyframes sparkle {
  0%, 100% {
    opacity: 0.3;
    transform: scale(1);
  }
  25% {
    opacity: 0.8;
    transform: scale(1.2);
  }
  50% {
    opacity: 0.5;
    transform: scale(1.1);
  }
  75% {
    opacity: 0.9;
    transform: scale(1.25);
  }
}

.meteor-line {
  animation: meteor-move linear infinite;
}

@keyframes meteor-move {
  0% {
    transform: translateX(0) translateY(0) rotate(135deg);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    transform: translateX(300px) translateY(300px) rotate(135deg);
    opacity: 0;
  }
}

.floating-particle {
  animation: float-up linear infinite;
}

@keyframes float-up {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 0.8;
  }
  100% {
    transform: translateY(-120vh) rotate(180deg);
    opacity: 0;
  }
}

@keyframes glow-pulse {
  0%, 100% {
    opacity: 0.3;
    transform: scale(1);
  }
  50% {
    opacity: 0.6;
    transform: scale(1.1);
  }
}

.star {
  animation: twinkle ease-in-out infinite;
}

.twinkle {
  animation: twinkle ease-in-out infinite;
}

.sparkle {
  animation: sparkle ease-in-out infinite;
}

.glow-pulse {
  animation: glow-pulse ease-in-out infinite;
}
</style>

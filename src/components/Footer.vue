<template>
  <footer class="relative overflow-hidden border-t"
          :class="footerWrapperClass">
    <div class="absolute inset-0" :class="footerBgClass">
      <div class="absolute inset-0 grid-bg opacity-20"></div>
      <div class="absolute top-0 left-1/2 transform -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-3xl"
           :class="glowOrbClass"></div>
    </div>
    
    <div class="absolute top-0 left-0 right-0 h-px"
         :class="topDividerClass">
      <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center gap-2">
        <span class="w-8 h-px" :class="lineEndClass"></span>
        <div class="w-3 h-3 rounded-full bg-neon-blue shadow-lg shadow-neon-blue/50 animate-pulse"></div>
        <span class="w-8 h-px" :class="lineEndClass"></span>
      </div>
    </div>
    
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div class="py-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
        <div class="col-span-2 md:col-span-4 lg:col-span-2">
          <div class="flex items-center space-x-2 mb-6">
            <div class="relative">
              <div class="absolute inset-0 bg-neon-blue/30 rounded-xl blur-md animate-pulse"></div>
              <div class="relative w-10 h-10 rounded-lg neon-border flex items-center justify-center pulse-glow">
                <span class="text-neon-blue font-tech font-bold text-xl">F</span>
              </div>
            </div>
            <span class="font-tech font-bold text-2xl neon-text" :class="logoTextClass">FUTURE</span>
          </div>
          
          <p class="mb-6 max-w-sm" :class="descClass">
            未来已至，驾驭非凡。FUTURE 致力于打造下一代智能电动汽车，重新定义未来出行方式。
          </p>
          
          <div class="space-y-4">
            <h4 class="font-medium" :class="subtitleClass">关注我们</h4>
            <div class="flex space-x-4">
              <a 
                v-for="social in socialLinks" 
                :key="social.id"
                href="#"
                class="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 group relative overflow-hidden"
                :class="socialLinkClass"
              >
                <div class="absolute inset-0 bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div class="absolute inset-0 rounded-full border border-neon-blue/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span class="text-lg relative z-10 group-hover:scale-110 transition-transform duration-300">{{ social.icon }}</span>
              </a>
            </div>
          </div>
          
          <div class="mt-6">
            <h4 class="font-medium mb-3" :class="subtitleClass">订阅资讯</h4>
            <div class="flex">
              <input 
                type="email"
                placeholder="输入您的邮箱"
                class="flex-1 px-4 py-2.5 rounded-l-xl input-glow transition-all duration-300"
                :class="inputClass"
              />
              <button class="px-6 py-2.5 bg-gradient-to-r from-neon-blue to-neon-purple rounded-r-xl font-medium text-dark-bg hover-lift transition-all duration-300 relative overflow-hidden group">
                <span class="relative z-10">订阅</span>
                <div class="absolute inset-0 bg-gradient-to-r from-white/20 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>
          </div>
        </div>
        
        <div>
          <h4 class="font-bold mb-6" :class="columnTitleClass">产品系列</h4>
          <ul class="space-y-3">
            <li v-for="product in products" :key="product.id">
              <a href="#" class="transition-all duration-300 group flex items-center gap-2"
                 :class="linkClass">
                <span class="w-1 h-1 rounded-full bg-neon-blue opacity-0 group-hover:opacity-100 transition-opacity"></span>
                <span class="group-hover:translate-x-1 transition-transform">{{ product.name }}</span>
              </a>
            </li>
          </ul>
        </div>
        
        <div>
          <h4 class="font-bold mb-6" :class="columnTitleClass">客户服务</h4>
          <ul class="space-y-3">
            <li v-for="service in services" :key="service.id">
              <a href="#" class="transition-all duration-300 group flex items-center gap-2"
                 :class="linkClass">
                <span class="w-1 h-1 rounded-full bg-neon-purple opacity-0 group-hover:opacity-100 transition-opacity"></span>
                <span class="group-hover:translate-x-1 transition-transform">{{ service.name }}</span>
              </a>
            </li>
          </ul>
        </div>
        
        <div>
          <h4 class="font-bold mb-6" :class="columnTitleClass">关于我们</h4>
          <ul class="space-y-3">
            <li v-for="about in aboutLinks" :key="about.id">
              <a href="#" class="transition-all duration-300 group flex items-center gap-2"
                 :class="linkClass">
                <span class="w-1 h-1 rounded-full bg-neon-cyan opacity-0 group-hover:opacity-100 transition-opacity"></span>
                <span class="group-hover:translate-x-1 transition-transform">{{ about.name }}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      
      <div class="py-8 border-t" :class="dividerClass">
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="flex items-center space-x-3 group cursor-pointer"
               v-for="contact in contactInfo"
               :key="contact.id">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                 :class="contact.bgClass"
                 :style="{ background: contact.color + '15' }">
              <span class="text-2xl group-hover:scale-110 transition-transform">{{ contact.icon }}</span>
            </div>
            <div>
              <p class="text-sm" :class="contactLabelClass">{{ contact.label }}</p>
              <p class="font-medium" :class="contactValueClass">{{ contact.value }}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div class="py-6 border-t" :class="dividerClass">
        <div class="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div class="text-center md:text-left">
            <p class="text-sm" :class="copyrightClass">
              © 2025 FUTURE 汽车. All Rights Reserved. 未来汽车科技有限公司
            </p>
          </div>
          
          <div class="flex flex-wrap justify-center gap-4 text-sm">
            <a href="#" class="transition-colors duration-300 hover:text-neon-blue"
               :class="footerLinkClass">隐私政策</a>
            <span class="text-gray-700">|</span>
            <a href="#" class="transition-colors duration-300 hover:text-neon-blue"
               :class="footerLinkClass">服务条款</a>
            <span class="text-gray-700">|</span>
            <a href="#" class="transition-colors duration-300 hover:text-neon-blue"
               :class="footerLinkClass">Cookie 设置</a>
            <span class="text-gray-700">|</span>
            <a href="#" class="transition-colors duration-300 hover:text-neon-blue"
               :class="footerLinkClass">网站地图</a>
          </div>
          
          <div class="text-center md:text-right">
            <a href="#" class="transition-colors duration-300 hover:text-neon-blue text-sm"
               :class="footerLinkClass">
              京ICP备XXXXXXXX号
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { useTheme } from '../composables/useTheme'

const { isDark } = useTheme()

const socialLinks = [
  { id: 1, icon: '📱', name: '微信' },
  { id: 2, icon: '🐦', name: '微博' },
  { id: 3, icon: '📺', name: '抖音' },
  { id: 4, icon: '📺', name: 'B站' },
]

const products = [
  { id: 1, name: 'FUTURE X' },
  { id: 2, name: 'FUTURE S' },
  { id: 3, name: 'FUTURE SUV' },
  { id: 4, name: '未来配件' },
  { id: 5, name: '充电服务' },
]

const services = [
  { id: 1, name: '预约试驾' },
  { id: 2, name: '金融服务' },
  { id: 3, name: '售后维修' },
  { id: 4, name: '道路救援' },
  { id: 5, name: '二手车' },
]

const aboutLinks = [
  { id: 1, name: '品牌故事' },
  { id: 2, name: '新闻中心' },
  { id: 3, name: '加入我们' },
  { id: 4, name: '投资者关系' },
  { id: 5, name: '联系我们' },
]

const contactInfo = [
  { id: 1, icon: '📍', label: '总部地址', value: '中国 · 北京市朝阳区', color: '#00f0ff', bgClass: 'bg-neon-blue/10' },
  { id: 2, icon: '📞', label: '客服热线', value: '400-888-FUTURE', color: '#b026ff', bgClass: 'bg-neon-purple/10' },
  { id: 3, icon: '✉️', label: '官方邮箱', value: 'service@future.com', color: '#00f0ff', bgClass: 'bg-neon-blue/10' },
  { id: 4, icon: '🕐', label: '服务时间', value: '每日 9:00 - 21:00', color: '#b026ff', bgClass: 'bg-neon-purple/10' },
]

const footerWrapperClass = computed(() => ({
  'bg-dark-card': isDark.value,
  'border-dark-border': isDark.value,
  'bg-light-card': !isDark.value,
  'border-light-border': !isDark.value,
}))

const footerBgClass = computed(() => ({
  'bg-dark-card': isDark.value,
  'bg-light-layer-1': !isDark.value,
}))

const glowOrbClass = computed(() => ({
  'bg-gradient-to-b': true,
  'from-neon-blue/5': isDark.value,
  'to-transparent': true,
  'from-neon-blue/8': !isDark.value,
}))

const topDividerClass = computed(() => ({
  'bg-gradient-to-r': true,
  'from-transparent': true,
  'via-neon-blue/30': true,
  'to-transparent': true,
}))

const lineEndClass = computed(() => ({
  'bg-gradient-to-r': true,
  'from-neon-blue': true,
  'to-transparent': true,
}))

const logoTextClass = computed(() => ({
  'text-white': isDark.value,
  'text-light-text': !isDark.value,
}))

const descClass = computed(() => ({
  'text-gray-400': isDark.value,
  'text-light-text-secondary': !isDark.value,
}))

const subtitleClass = computed(() => ({
  'text-white': isDark.value,
  'text-light-text': !isDark.value,
}))

const socialLinkClass = computed(() => ({
  'bg-dark-card': isDark.value,
  'border-dark-border': isDark.value,
  'text-gray-400': isDark.value,
  'bg-light-layer-1': !isDark.value,
  'border-light-border': !isDark.value,
  'text-light-text-secondary': !isDark.value,
}))

const inputClass = computed(() => ({
  'bg-dark-card': isDark.value,
  'border-dark-border': isDark.value,
  'text-white': isDark.value,
  'placeholder-gray-500': isDark.value,
  'bg-light-layer-2': !isDark.value,
  'border-light-border': !isDark.value,
  'text-light-text': !isDark.value,
  'placeholder-gray-400': !isDark.value,
}))

const columnTitleClass = computed(() => ({
  'text-white': isDark.value,
  'text-light-text': !isDark.value,
}))

const linkClass = computed(() => ({
  'text-gray-400': isDark.value,
  'hover:text-neon-blue': true,
  'text-light-text-secondary': !isDark.value,
}))

const dividerClass = computed(() => ({
  'border-dark-border': isDark.value,
  'border-light-border': !isDark.value,
}))

const contactLabelClass = computed(() => ({
  'text-gray-500': isDark.value,
  'text-gray-400': !isDark.value,
}))

const contactValueClass = computed(() => ({
  'text-white': isDark.value,
  'text-light-text': !isDark.value,
}))

const copyrightClass = computed(() => ({
  'text-gray-500': isDark.value,
  'text-gray-400': !isDark.value,
}))

const footerLinkClass = computed(() => ({
  'text-gray-500': isDark.value,
  'text-gray-400': !isDark.value,
}))
</script>

<style scoped>
</style>

<template>
  <footer class="relative overflow-hidden border-t border-dark-border">
    <!-- Background Effects -->
    <div class="absolute inset-0 bg-dark-card">
      <div class="absolute inset-0 grid-bg opacity-10"></div>
      <div class="absolute top-0 left-1/2 transform -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-neon-blue/5 to-transparent rounded-full blur-3xl"></div>
    </div>
    
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <!-- Main Footer Content -->
      <div class="py-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
        <!-- Brand Column -->
        <div class="col-span-2 md:col-span-4 lg:col-span-2">
          <!-- Logo -->
          <div class="flex items-center space-x-2 mb-6">
            <div class="w-10 h-10 rounded-lg neon-border flex items-center justify-center pulse-glow">
              <span class="text-neon-blue font-tech font-bold text-xl">F</span>
            </div>
            <span class="font-tech font-bold text-2xl text-white neon-text">FUTURE</span>
          </div>
          
          <p class="text-gray-400 mb-6 max-w-sm">
            未来已至，驾驭非凡。FUTURE 致力于打造下一代智能电动汽车，重新定义未来出行方式。
          </p>
          
          <!-- Social Links -->
          <div class="space-y-4">
            <h4 class="text-white font-medium">关注我们</h4>
            <div class="flex space-x-4">
              <a 
                v-for="social in socialLinks" 
                :key="social.id"
                href="#"
                class="w-10 h-10 rounded-full bg-dark-card border border-dark-border flex items-center justify-center text-gray-400 hover:border-neon-blue hover:text-neon-blue transition-all duration-300"
              >
                <span class="text-lg">{{ social.icon }}</span>
              </a>
            </div>
          </div>
          
          <!-- Newsletter -->
          <div class="mt-6">
            <h4 class="text-white font-medium mb-3">订阅资讯</h4>
            <div class="flex">
              <input 
                type="email"
                placeholder="输入您的邮箱"
                class="flex-1 px-4 py-2.5 rounded-l-xl bg-dark-card border border-dark-border text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue"
              />
              <button class="px-6 py-2.5 bg-gradient-to-r from-neon-blue to-neon-purple rounded-r-xl font-medium text-dark-bg">
                订阅
              </button>
            </div>
          </div>
        </div>
        
        <!-- Products Column -->
        <div>
          <h4 class="text-white font-bold mb-6">产品系列</h4>
          <ul class="space-y-3">
            <li v-for="product in products" :key="product.id">
              <a href="#" class="text-gray-400 hover:text-neon-blue transition-colors">
                {{ product.name }}
              </a>
            </li>
          </ul>
        </div>
        
        <!-- Services Column -->
        <div>
          <h4 class="text-white font-bold mb-6">客户服务</h4>
          <ul class="space-y-3">
            <li v-for="service in services" :key="service.id">
              <a href="#" class="text-gray-400 hover:text-neon-blue transition-colors">
                {{ service.name }}
              </a>
            </li>
          </ul>
        </div>
        
        <!-- About Column -->
        <div>
          <h4 class="text-white font-bold mb-6">关于我们</h4>
          <ul class="space-y-3">
            <li v-for="about in aboutLinks" :key="about.id">
              <a href="#" class="text-gray-400 hover:text-neon-blue transition-colors">
                {{ about.name }}
              </a>
            </li>
          </ul>
        </div>
      </div>
      
      <!-- Contact Info Bar -->
      <div class="py-8 border-t border-dark-border">
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="flex items-center space-x-3">
            <div class="w-12 h-12 rounded-xl bg-neon-blue/10 flex items-center justify-center">
              <span class="text-2xl">📍</span>
            </div>
            <div>
              <p class="text-gray-500 text-sm">总部地址</p>
              <p class="text-white">中国 · 北京市朝阳区</p>
            </div>
          </div>
          <div class="flex items-center space-x-3">
            <div class="w-12 h-12 rounded-xl bg-neon-purple/10 flex items-center justify-center">
              <span class="text-2xl">📞</span>
            </div>
            <div>
              <p class="text-gray-500 text-sm">客服热线</p>
              <p class="text-white font-tech">400-888-FUTURE</p>
            </div>
          </div>
          <div class="flex items-center space-x-3">
            <div class="w-12 h-12 rounded-xl bg-neon-blue/10 flex items-center justify-center">
              <span class="text-2xl">✉️</span>
            </div>
            <div>
              <p class="text-gray-500 text-sm">官方邮箱</p>
              <p class="text-white">service@future.com</p>
            </div>
          </div>
          <div class="flex items-center space-x-3">
            <div class="w-12 h-12 rounded-xl bg-neon-purple/10 flex items-center justify-center">
              <span class="text-2xl">🕐</span>
            </div>
            <div>
              <p class="text-gray-500 text-sm">服务时间</p>
              <p class="text-white">每日 9:00 - 21:00</p>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Bottom Bar -->
      <div class="py-6 border-t border-dark-border">
        <div class="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <!-- Copyright -->
          <div class="text-center md:text-left">
            <p class="text-gray-500 text-sm">
              © 2025 FUTURE 汽车. All Rights Reserved. 未来汽车科技有限公司
            </p>
          </div>
          
          <!-- Links -->
          <div class="flex flex-wrap justify-center gap-4 text-sm">
            <a href="#" class="text-gray-500 hover:text-neon-blue transition-colors">隐私政策</a>
            <span class="text-gray-700">|</span>
            <a href="#" class="text-gray-500 hover:text-neon-blue transition-colors">服务条款</a>
            <span class="text-gray-700">|</span>
            <a href="#" class="text-gray-500 hover:text-neon-blue transition-colors">Cookie 设置</a>
            <span class="text-gray-700">|</span>
            <a href="#" class="text-gray-500 hover:text-neon-blue transition-colors">网站地图</a>
          </div>
          
          <!-- ICP -->
          <div class="text-center md:text-right">
            <a href="#" class="text-gray-500 hover:text-neon-blue transition-colors text-sm">
              京ICP备XXXXXXXX号
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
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
</script>

<style scoped>
</style>

<template>
  <section id="models" class="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
    <div class="absolute inset-0 grid-bg-fine opacity-30"></div>
    <div class="absolute inset-0 dot-pattern opacity-15"></div>
    <div class="absolute top-0 left-0 w-[600px] h-[600px] bg-neon-blue/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
    <div class="absolute bottom-0 right-0 w-[600px] h-[600px] bg-neon-purple/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
    
    <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-blue/30 to-transparent"></div>
    <div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-purple/30 to-transparent"></div>
    
    <div class="max-w-7xl mx-auto relative">
      <div class="text-center mb-16">
        <div class="inline-flex items-center space-x-3 mb-6">
          <div class="w-16 h-px bg-gradient-to-r from-transparent to-neon-blue"></div>
          <div class="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-strong border border-glass-border">
            <span class="w-2 h-2 rounded-full bg-neon-blue animate-pulse"></span>
            <span class="text-neon-blue font-tech text-sm tracking-widest uppercase">CONCEPT SERIES</span>
            <span class="w-2 h-2 rounded-full bg-neon-purple animate-pulse" style="animation-delay: 0.5s;"></span>
          </div>
          <div class="w-16 h-px bg-gradient-to-l from-transparent to-neon-purple"></div>
        </div>
        <h2 class="text-4xl sm:text-5xl md:text-6xl font-tech font-bold mb-6">
          <span class="text-white">概念</span>
          <span class="text-gradient">车型</span>
        </h2>
        <p class="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          突破传统边界，重新定义未来出行方式。每一款车型都是科技与艺术的完美融合。
        </p>
      </div>
      
      <div class="flex flex-wrap justify-center gap-3 mb-16">
        <button
          v-for="model in models"
          :key="model.id"
          @click="selectedModelId = model.id"
          class="group relative px-6 py-3 rounded-xl font-medium transition-all duration-500"
          :class="selectedModelId === model.id 
            ? 'bg-gradient-to-r from-neon-blue/15 to-neon-purple/15 border border-neon-blue/50 text-white shadow-neon-blue-sm' 
            : 'glass-light border border-glass-border text-gray-400 hover:border-neon-blue/30 hover:text-white'"
        >
          <span class="relative z-10 flex items-center space-x-2">
            <span class="text-xl">{{ model.icon }}</span>
            <span>{{ model.name }}</span>
          </span>
          <div 
            v-if="selectedModelId === model.id"
            class="absolute inset-0 rounded-xl bg-gradient-to-r from-neon-blue/5 to-neon-purple/5 animate-pulse-slow"
          ></div>
        </button>
      </div>
      
      <div class="grid lg:grid-cols-2 gap-12 items-start">
        <div class="relative">
          <div class="absolute -inset-4 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 rounded-3xl blur-2xl opacity-50"></div>
          <div class="relative">
            <div class="relative glass-strong rounded-3xl overflow-hidden border border-glass-border shadow-card-float">
              <div class="tech-corner tech-corner-tl"></div>
              <div class="tech-corner tech-corner-tr"></div>
              <div class="tech-corner tech-corner-bl"></div>
              <div class="tech-corner tech-corner-br"></div>
              
              <div class="absolute inset-0 bg-gradient-to-br from-neon-blue/5 via-transparent to-neon-purple/5 pointer-events-none"></div>
              
              <div class="relative aspect-video">
                <img 
                  :src="selectedModel.image" 
                  :alt="selectedModel.name"
                  class="w-full h-full object-cover transition-all duration-700"
                />
                
                <div class="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <div class="flex items-center space-x-2">
                    <div class="w-2 h-2 rounded-full bg-neon-blue animate-pulse"></div>
                    <span class="text-xs text-neon-blue/80 font-tech tracking-wider">LIVE VIEW</span>
                  </div>
                  <div class="glass-strong rounded-lg px-3 py-1.5 border border-neon-blue/30">
                    <span class="text-xs text-neon-blue font-tech">{{ selectedModel.category }}</span>
                  </div>
                </div>
                
                <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark-bg via-dark-bg/90 to-transparent p-6 sm:p-8">
                  <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <div class="flex items-center space-x-2 mb-2">
                        <div class="w-1.5 h-1.5 rounded-full bg-neon-blue"></div>
                        <span class="text-xs text-gray-400 uppercase tracking-wider">FLAGSHIP MODEL</span>
                      </div>
                      <h3 class="font-tech text-3xl sm:text-4xl font-bold text-white">{{ selectedModel.name }}</h3>
                    </div>
                    <div class="text-left sm:text-right">
                      <div class="text-sm text-gray-500 mb-1">起售价</div>
                      <div class="font-tech text-3xl sm:text-4xl font-bold text-gradient">{{ selectedModel.price }}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="mt-6 grid grid-cols-4 gap-3">
              <div 
                v-for="angle in viewAngles" 
                :key="angle.id"
                class="glass-strong rounded-xl p-3 text-center border border-glass-border hover:border-neon-blue/30 transition-all duration-300 cursor-pointer group"
              >
                <div class="text-2xl mb-1 group-hover:scale-110 transition-transform">{{ angle.icon }}</div>
                <div class="text-xs text-gray-400">{{ angle.name }}</div>
              </div>
            </div>
          </div>
        </div>
        
        <div>
          <div class="relative">
            <div class="absolute -inset-4 bg-gradient-to-r from-neon-purple/10 to-neon-blue/10 rounded-3xl blur-2xl opacity-50"></div>
            <div class="relative glass-strong rounded-3xl p-6 sm:p-8 border border-glass-border shadow-card-float">
              <div class="tech-corner tech-corner-tl"></div>
              <div class="tech-corner tech-corner-tr"></div>
              <div class="tech-corner tech-corner-bl"></div>
              <div class="tech-corner tech-corner-br"></div>
              
              <div class="flex items-center justify-between mb-8">
                <div>
                  <div class="inline-flex items-center space-x-2 mb-2">
                    <div class="w-1 h-4 bg-gradient-to-b from-neon-blue to-neon-purple rounded-full"></div>
                    <h4 class="font-tech text-xl font-bold text-white">性能参数</h4>
                  </div>
                  <p class="text-gray-500 text-sm">核心性能指标一览</p>
                </div>
                <div class="hidden sm:block">
                  <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center border border-neon-blue/20">
                    <span class="text-2xl">⚡</span>
                  </div>
                </div>
              </div>
              
              <div class="space-y-6 mb-8">
                <div v-for="spec in selectedModel.specs" :key="spec.name" class="group">
                  <div class="flex justify-between items-center mb-3">
                    <div class="flex items-center space-x-2">
                      <div class="w-1.5 h-1.5 rounded-full bg-neon-blue group-hover:bg-neon-blue transition-colors"></div>
                      <span class="text-gray-300 font-medium">{{ spec.name }}</span>
                    </div>
                    <span class="font-tech font-bold text-gradient">{{ spec.value }}</span>
                  </div>
                  <div class="relative h-2 bg-dark-border/50 rounded-full overflow-hidden">
                    <div class="absolute inset-0 bg-dark-layer-2 rounded-full"></div>
                    <div 
                      class="absolute inset-y-0 left-0 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-cyan rounded-full transition-all duration-1000 progress-bar"
                      :style="{ width: `${spec.percentage}%` }"
                    ></div>
                  </div>
                </div>
              </div>
              
              <div class="grid grid-cols-2 gap-4 mb-8">
                <div 
                  v-for="(stat, index) in quickStats" 
                  :key="stat.label"
                  class="group relative glass-light rounded-2xl p-4 border border-glass-border hover:border-neon-blue/30 transition-all duration-300"
                >
                  <div class="absolute top-2 right-2">
                    <div class="w-2 h-2 rounded-full" :class="index % 2 === 0 ? 'bg-neon-blue' : 'bg-neon-purple'"></div>
                  </div>
                  <div class="text-3xl sm:text-4xl font-tech font-bold mb-1" :class="index % 2 === 0 ? 'text-gradient' : 'text-gradient-alt'">
                    {{ stat.value }}
                  </div>
                  <div class="text-sm text-gray-400">{{ stat.label }}</div>
                </div>
              </div>
              
              <div class="mb-8">
                <div class="flex items-center space-x-2 mb-4">
                  <div class="w-1 h-4 bg-gradient-to-b from-neon-purple to-neon-blue rounded-full"></div>
                  <h5 class="font-bold text-white">核心配置</h5>
                </div>
                <div class="grid grid-cols-2 gap-3">
                  <div v-for="feature in selectedModel.features" :key="feature" class="flex items-center space-x-2 glass-light rounded-lg px-3 py-2 border border-glass-border">
                    <svg class="w-4 h-4 text-neon-blue flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span class="text-gray-400 text-sm truncate">{{ feature }}</span>
                  </div>
                </div>
              </div>
              
              <div class="space-y-3">
                <a 
                  href="#test-drive"
                  class="group relative neon-button w-full py-4 rounded-xl font-bold text-base sm:text-lg text-deep-space overflow-hidden"
                >
                  <span class="relative z-10 flex items-center justify-center space-x-2">
                    <span>预约试驾</span>
                    <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </a>
                <button class="group relative w-full py-4 rounded-xl font-bold text-base sm:text-lg border border-neon-blue/40 text-neon-blue overflow-hidden transition-all duration-300 hover:bg-neon-blue/5 hover:border-neon-blue">
                  <span class="flex items-center justify-center space-x-2">
                    <span>了解更多</span>
                    <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'

const selectedModelId = ref(1)

const viewAngles = [
  { id: 1, name: '正面', icon: '🚗' },
  { id: 2, name: '侧面', icon: '↔️' },
  { id: 3, name: '尾部', icon: '🔙' },
  { id: 4, name: '内饰', icon: '💺' },
]

const models = [
  {
    id: 1,
    name: 'FUTURE X',
    icon: '🏎️',
    category: '旗舰超跑',
    price: '¥1,288,000',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=futuristic%20electric%20sports%20car%20sleek%20aerodynamic%20design%20matte%20black%20with%20neon%20blue%20accents%20studio%20lighting%20professional%20automotive%20photography&image_size=landscape_16_9',
    specs: [
      { name: '动力输出', value: '1800 HP', percentage: 95 },
      { name: '电池容量', value: '200 kWh', percentage: 90 },
      { name: '智能驾驶', value: 'L5 级别', percentage: 100 },
      { name: '充电速度', value: '15分钟满电', percentage: 85 },
    ],
    stats: {
      power: '1800',
      range: '850',
      acceleration: '0.9',
      speed: '420'
    },
    features: [
      '全自动驾驶 L5',
      '空气悬挂系统',
      '碳纤维车身',
      '全息HUD显示',
      '智能语音控制',
      '无线快充技术',
      '主动空气动力学',
      '生物识别系统'
    ]
  },
  {
    id: 2,
    name: 'FUTURE S',
    icon: '🚙',
    category: '豪华轿车',
    price: '¥888,000',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20electric%20sedan%20futuristic%20design%20elegant%20sleek%20silver%20with%20purple%20neon%20lights%20premium%20automotive%20studio%20shot&image_size=landscape_16_9',
    specs: [
      { name: '动力输出', value: '1200 HP', percentage: 75 },
      { name: '电池容量', value: '180 kWh', percentage: 85 },
      { name: '智能驾驶', value: 'L4+ 级别', percentage: 90 },
      { name: '充电速度', value: '20分钟满电', percentage: 75 },
    ],
    stats: {
      power: '1200',
      range: '750',
      acceleration: '2.1',
      speed: '320'
    },
    features: [
      '高级自动驾驶 L4+',
      '魔毯悬挂系统',
      '全铝车身',
      'AR实景导航',
      '后排娱乐系统',
      '智能香氛系统',
      '后排独立空调',
      '氛围灯系统'
    ]
  },
  {
    id: 3,
    name: 'FUTURE SUV',
    icon: '🚐',
    category: '全能越野',
    price: '¥998,000',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=futuristic%20electric%20SUV%20off-road%20capable%20rugged%20yet%20sleek%20design%20dark%20gray%20with%20cyan%20accent%20lights%20professional%20car%20photography&image_size=landscape_16_9',
    specs: [
      { name: '动力输出', value: '1500 HP', percentage: 85 },
      { name: '电池容量', value: '220 kWh', percentage: 95 },
      { name: '智能驾驶', value: 'L4 级别', percentage: 85 },
      { name: '充电速度', value: '18分钟满电', percentage: 80 },
    ],
    stats: {
      power: '1500',
      range: '800',
      acceleration: '2.5',
      speed: '280'
    },
    features: [
      '智能四驱系统',
      '空气悬挂可调',
      '高强度车身',
      '全景天幕',
      '后备箱露营模式',
      '拖挂牵引系统',
      '涉水感应系统',
      '越野巡航控制'
    ]
  }
]

const selectedModel = computed(() => models.find(m => m.id === selectedModelId.value))

const quickStats = computed(() => [
  { value: selectedModel.value?.stats.power || '1800', label: '峰值马力' },
  { value: selectedModel.value?.stats.range || '850', label: '公里续航' },
  { value: selectedModel.value?.stats.acceleration || '0.9', label: '秒百公里' },
  { value: selectedModel.value?.stats.speed || '420', label: '公里/小时' },
])
</script>

<style scoped>
</style>

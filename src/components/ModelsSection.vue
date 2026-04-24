<template>
  <section id="models" class="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
    <!-- Background Effects -->
    <div class="absolute inset-0 grid-bg opacity-20"></div>
    <div class="absolute top-0 left-0 w-96 h-96 bg-neon-blue/5 rounded-full blur-3xl"></div>
    <div class="absolute bottom-0 right-0 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl"></div>
    
    <div class="max-w-7xl mx-auto relative">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-block mb-4">
          <span class="text-neon-blue font-tech text-sm tracking-widest uppercase">CONCEPT SERIES</span>
          <div class="h-0.5 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-blue mt-2"></div>
        </div>
        <h2 class="text-4xl sm:text-5xl md:text-6xl font-tech font-bold mb-6">
          <span class="text-white">概念</span>
          <span class="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">车型</span>
        </h2>
        <p class="text-gray-400 text-lg max-w-2xl mx-auto">
          突破传统边界，重新定义未来出行方式。每一款车型都是科技与艺术的完美融合。
        </p>
      </div>
      
      <!-- Model Tabs -->
      <div class="flex flex-wrap justify-center gap-4 mb-12">
        <button
          v-for="model in models"
          :key="model.id"
          @click="selectedModelId = model.id"
          class="px-6 py-3 rounded-lg font-medium transition-all duration-300"
          :class="selectedModelId === model.id 
            ? 'bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border border-neon-blue text-white' 
            : 'bg-dark-card border border-dark-border text-gray-400 hover:border-neon-blue/50 hover:text-white'"
        >
          {{ model.name }}
        </button>
      </div>
      
      <!-- Model Display -->
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <!-- Model Image -->
        <div class="relative">
          <div class="absolute -inset-4 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 rounded-2xl blur-xl"></div>
          <div class="relative glass rounded-2xl overflow-hidden neon-border">
            <img 
              :src="selectedModel.image" 
              :alt="selectedModel.name"
              class="w-full h-auto object-cover transition-all duration-500"
            />
            <!-- Overlay Info -->
            <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark-bg to-transparent p-6">
              <div class="flex items-center justify-between">
                <div>
                  <h3 class="font-tech text-2xl font-bold text-white">{{ selectedModel.name }}</h3>
                  <p class="text-gray-400">{{ selectedModel.category }}</p>
                </div>
                <div class="text-right">
                  <div class="text-neon-blue font-tech text-3xl font-bold">{{ selectedModel.price }}</div>
                  <div class="text-gray-500 text-sm">起售价</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Model Specs -->
        <div>
          <div class="glass rounded-2xl p-8 neon-border">
            <h4 class="font-tech text-xl font-bold text-white mb-6">性能参数</h4>
            
            <!-- Spec Bars -->
            <div class="space-y-6 mb-8">
              <div v-for="spec in selectedModel.specs" :key="spec.name" class="space-y-2">
                <div class="flex justify-between items-center">
                  <span class="text-gray-300">{{ spec.name }}</span>
                  <span class="text-neon-blue font-tech font-bold">{{ spec.value }}</span>
                </div>
                <div class="h-2 bg-dark-border rounded-full overflow-hidden">
                  <div 
                    class="h-full bg-gradient-to-r from-neon-blue to-neon-purple rounded-full transition-all duration-1000"
                    :style="{ width: `${spec.percentage}%` }"
                  ></div>
                </div>
              </div>
            </div>
            
            <!-- Quick Stats -->
            <div class="grid grid-cols-2 gap-4 mb-8">
              <div class="bg-dark-card rounded-xl p-4 text-center border border-dark-border">
                <div class="text-3xl font-tech font-bold text-neon-blue">{{ selectedModel.stats.power }}</div>
                <div class="text-gray-400 text-sm">马力</div>
              </div>
              <div class="bg-dark-card rounded-xl p-4 text-center border border-dark-border">
                <div class="text-3xl font-tech font-bold text-neon-purple">{{ selectedModel.stats.range }}</div>
                <div class="text-gray-400 text-sm">公里续航</div>
              </div>
              <div class="bg-dark-card rounded-xl p-4 text-center border border-dark-border">
                <div class="text-3xl font-tech font-bold text-neon-blue">{{ selectedModel.stats.acceleration }}</div>
                <div class="text-gray-400 text-sm">秒百公里</div>
              </div>
              <div class="bg-dark-card rounded-xl p-4 text-center border border-dark-border">
                <div class="text-3xl font-tech font-bold text-neon-purple">{{ selectedModel.stats.speed }}</div>
                <div class="text-gray-400 text-sm">公里/小时</div>
              </div>
            </div>
            
            <!-- Features List -->
            <div class="mb-8">
              <h5 class="text-gray-300 mb-4 font-medium">核心配置</h5>
              <div class="grid grid-cols-2 gap-3">
                <div v-for="feature in selectedModel.features" :key="feature" class="flex items-center space-x-2">
                  <svg class="w-5 h-5 text-neon-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span class="text-gray-400 text-sm">{{ feature }}</span>
                </div>
              </div>
            </div>
            
            <!-- CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4">
              <button class="neon-button flex-1 py-3 rounded-lg font-semibold text-dark-bg">
                预约试驾
              </button>
              <button class="flex-1 py-3 rounded-lg font-semibold border-2 border-neon-blue text-neon-blue hover:bg-neon-blue/10 transition-colors">
                了解更多
              </button>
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

const models = [
  {
    id: 1,
    name: 'FUTURE X',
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
</script>

<style scoped>
</style>

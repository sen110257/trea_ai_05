<template>
  <section id="design" class="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-dark-card">
    <!-- Background Effects -->
    <div class="absolute inset-0">
      <div class="absolute inset-0 grid-bg opacity-15"></div>
      <div class="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-neon-blue/5 rounded-full blur-3xl"></div>
      <div class="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-neon-purple/5 rounded-full blur-3xl"></div>
    </div>
    
    <div class="max-w-7xl mx-auto relative">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-block mb-4">
          <span class="text-neon-blue font-tech text-sm tracking-widest uppercase">DESIGN EXCELLENCE</span>
          <div class="h-0.5 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-blue mt-2"></div>
        </div>
        <h2 class="text-4xl sm:text-5xl md:text-6xl font-tech font-bold mb-6">
          <span class="text-white">车身</span>
          <span class="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">外观内饰</span>
        </h2>
        <p class="text-gray-400 text-lg max-w-2xl mx-auto">
          每一处细节都经过精心设计，将未来美学与实用功能完美融合，打造沉浸式驾乘体验。
        </p>
      </div>
      
      <!-- Tab Navigation -->
      <div class="flex justify-center mb-12">
        <div class="inline-flex glass rounded-xl p-1.5 border border-dark-border">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            class="px-8 py-3 rounded-lg font-medium transition-all duration-300"
            :class="activeTab === tab.id 
              ? 'bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 text-white border border-neon-blue/50' 
              : 'text-gray-400 hover:text-white'"
          >
            {{ tab.name }}
          </button>
        </div>
      </div>
      
      <!-- Exterior Tab Content -->
      <div v-if="activeTab === 'exterior'" class="fade-in">
        <div class="grid lg:grid-cols-2 gap-8">
          <!-- Main Image -->
          <div class="relative">
            <div class="absolute -inset-4 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 rounded-2xl blur-xl"></div>
            <div class="relative glass rounded-2xl overflow-hidden neon-border">
              <img 
                :src="currentExteriorImage.image"
                :alt="currentExteriorImage.title"
                class="w-full aspect-video object-cover transition-all duration-500"
              />
              <!-- Overlay Info -->
              <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark-bg to-transparent p-6">
                <h3 class="font-tech text-xl font-bold text-white">{{ currentExteriorImage.title }}</h3>
                <p class="text-gray-400 text-sm">{{ currentExteriorImage.description }}</p>
              </div>
            </div>
          </div>
          
          <!-- Thumbnail Gallery -->
          <div class="space-y-6">
            <h4 class="text-lg font-bold text-white">多角度展示</h4>
            <div class="grid grid-cols-2 gap-4">
              <div 
                v-for="(img, index) in exteriorImages"
                :key="img.id"
                @click="selectedExteriorIndex = index"
                class="relative cursor-pointer group"
              >
                <div class="absolute -inset-0.5 rounded-xl transition-all duration-300"
                  :class="selectedExteriorIndex === index 
                    ? 'bg-gradient-to-r from-neon-blue to-neon-purple opacity-100' 
                    : 'opacity-0 group-hover:opacity-50'"
                ></div>
                <div class="relative glass rounded-xl overflow-hidden border transition-all duration-300"
                  :class="selectedExteriorIndex === index ? 'border-neon-blue' : 'border-dark-border group-hover:border-neon-blue/50'"
                >
                  <img 
                    :src="img.thumbnail"
                    :alt="img.title"
                    class="w-full aspect-video object-cover"
                  />
                  <!-- Overlay -->
                  <div class="absolute inset-0 bg-dark-bg/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span class="text-white font-medium text-sm">{{ img.angle }}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Exterior Features -->
            <div class="glass rounded-xl p-6 border border-dark-border">
              <h5 class="font-bold text-white mb-4">外观设计亮点</h5>
              <div class="grid grid-cols-2 gap-4">
                <div v-for="feature in exteriorFeatures" :key="feature" class="flex items-center space-x-2">
                  <svg class="w-5 h-5 text-neon-blue flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span class="text-gray-400 text-sm">{{ feature }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Interior Tab Content -->
      <div v-else class="fade-in">
        <div class="grid lg:grid-cols-2 gap-8">
          <!-- Interior Features List -->
          <div class="space-y-6">
            <h4 class="text-lg font-bold text-white">内饰配置</h4>
            
            <div 
              v-for="(feature, index) in interiorFeatures"
              :key="feature.id"
              @click="selectedInteriorIndex = index"
              class="glass rounded-xl p-6 border cursor-pointer transition-all duration-300"
              :class="selectedInteriorIndex === index 
                ? 'border-neon-blue bg-neon-blue/5' 
                : 'border-dark-border hover:border-neon-blue/50'"
            >
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-4">
                  <div class="w-12 h-12 rounded-full flex items-center justify-center"
                    :class="selectedInteriorIndex === index 
                      ? 'bg-gradient-to-r from-neon-blue to-neon-purple' 
                      : 'bg-dark-card border border-dark-border'"
                  >
                    <span class="text-xl">{{ feature.icon }}</span>
                  </div>
                  <div>
                    <h5 class="font-bold text-white">{{ feature.title }}</h5>
                    <p class="text-gray-500 text-sm">{{ feature.subtitle }}</p>
                  </div>
                </div>
                <svg 
                  class="w-5 h-5 text-gray-500 transition-transform duration-300"
                  :class="selectedInteriorIndex === index && 'text-neon-blue rotate-90'"
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
          
          <!-- Main Interior Image -->
          <div class="relative">
            <div class="absolute -inset-4 bg-gradient-to-r from-neon-purple/10 to-neon-blue/10 rounded-2xl blur-xl"></div>
            <div class="relative glass rounded-2xl overflow-hidden neon-border">
              <img 
                :src="currentInteriorImage.image"
                :alt="currentInteriorImage.title"
                class="w-full aspect-video object-cover transition-all duration-500"
              />
              <!-- Overlay Info -->
              <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark-bg to-transparent p-6">
                <h3 class="font-tech text-xl font-bold text-white">{{ currentInteriorImage.title }}</h3>
                <p class="text-gray-400 text-sm">{{ currentInteriorImage.description }}</p>
              </div>
            </div>
            
            <!-- Interior Quick Stats -->
            <div class="grid grid-cols-3 gap-4 mt-6">
              <div class="glass rounded-xl p-4 text-center border border-dark-border">
                <div class="text-2xl font-tech font-bold text-neon-blue">3200</div>
                <div class="text-gray-500 text-xs mt-1">mm 轴距</div>
              </div>
              <div class="glass rounded-xl p-4 text-center border border-dark-border">
                <div class="text-2xl font-tech font-bold text-neon-purple">14.7</div>
                <div class="text-gray-500 text-xs mt-1">m³ 空间</div>
              </div>
              <div class="glass rounded-xl p-4 text-center border border-dark-border">
                <div class="text-2xl font-tech font-bold text-neon-blue">5</div>
                <div class="text-gray-500 text-xs mt-1">座舒适布局</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Color Options -->
      <div class="mt-16 glass rounded-2xl p-8 border border-dark-border">
        <div class="text-center mb-8">
          <h3 class="text-xl font-tech font-bold text-white mb-2">车身颜色</h3>
          <p class="text-gray-400">选择您喜欢的车身配色方案</p>
        </div>
        <div class="flex flex-wrap justify-center gap-6">
          <div 
            v-for="color in colorOptions"
            :key="color.id"
            @click="selectedColor = color.id"
            class="text-center cursor-pointer group"
          >
            <div 
              class="w-20 h-20 rounded-full mx-auto mb-3 transition-all duration-300 border-4"
              :style="{ backgroundColor: color.color }"
              :class="selectedColor === color.id 
                ? 'border-neon-blue scale-110 shadow-lg shadow-neon-blue/30' 
                : 'border-dark-border group-hover:border-neon-blue/50'"
            ></div>
            <span class="text-sm" :class="selectedColor === color.id ? 'text-neon-blue font-bold' : 'text-gray-400'">
              {{ color.name }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'

const activeTab = ref('exterior')
const selectedExteriorIndex = ref(0)
const selectedInteriorIndex = ref(0)
const selectedColor = ref(1)

const tabs = [
  { id: 'exterior', name: '外观展示' },
  { id: 'interior', name: '内饰设计' },
]

const exteriorImages = [
  {
    id: 1,
    angle: '正面',
    title: '霸气前脸设计',
    description: '封闭式格栅 + 贯穿式日行灯，尽显未来科技感',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=futuristic%20electric%20car%20front%20view%20sleek%20LED%20headlights%20closed%20grille%20aggressive%20design%20matte%20black%20studio%20lighting&image_size=landscape_16_9',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=futuristic%20electric%20car%20front%20view%20sleek%20LED%20headlights%20closed%20grille%20aggressive%20design%20matte%20black%20studio%20lighting&image_size=landscape_16_9'
  },
  {
    id: 2,
    angle: '侧面',
    title: '流畅车身线条',
    description: '溜背造型 + 无框车门，风阻系数低至0.18',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=futuristic%20electric%20car%20side%20profile%20sleek%20coupe%20design%20frameless%20doors%20aerodynamic%20matte%20silver%20professional%20photo&image_size=landscape_16_9',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=futuristic%20electric%20car%20side%20profile%20sleek%20coupe%20design%20frameless%20doors%20aerodynamic%20matte%20silver%20professional%20photo&image_size=landscape_16_9'
  },
  {
    id: 3,
    angle: '尾部',
    title: '动感尾部造型',
    description: '贯穿式尾灯 + 主动式尾翼，科技感与实用性兼具',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=futuristic%20electric%20car%20rear%20view%20full%20width%20LED%20taillights%20active%20spoiler%20diffuser%20sporty%20design%20dark%20blue&image_size=landscape_16_9',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=futuristic%20electric%20car%20rear%20view%20full%20width%20LED%20taillights%20active%20spoiler%20diffuser%20sporty%20design%20dark%20blue&image_size=landscape_16_9'
  },
  {
    id: 4,
    angle: '顶部',
    title: '全景天幕设计',
    description: '超大尺寸全景玻璃天幕，可智能调节透光度',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=futuristic%20electric%20car%20top%20view%20panoramic%20glass%20roof%20sleek%20design%20aerial%20shot%20modern%20white%20color&image_size=landscape_16_9',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=futuristic%20electric%20car%20top%20view%20panoramic%20glass%20roof%20sleek%20design%20aerial%20shot%20modern%20white%20color&image_size=landscape_16_9'
  }
]

const interiorFeatures = [
  {
    id: 1,
    icon: '🖥️',
    title: '悬浮式中控屏',
    subtitle: '30英寸 8K 超高清分辨率'
  },
  {
    id: 2,
    icon: '💺',
    title: '零重力座椅',
    subtitle: '18向电动调节 + 加热通风按摩'
  },
  {
    id: 3,
    icon: '🎵',
    title: '沉浸式音响',
    subtitle: '32扬声器 3D环绕音效'
  },
  {
    id: 4,
    icon: '🌡️',
    title: '智能温控系统',
    subtitle: '四区独立空调 + 智能香氛'
  }
]

const interiorImages = [
  {
    id: 1,
    title: '豪华内饰座舱',
    description: 'Nappa真皮 + 翻毛皮材质，打造极致豪华体验',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20electric%20car%20interior%20nappa%20leather%20seats%20suede%20headliner%20ambient%20lighting%20purple%20neon%20modern%20dashboard%20wide%20angle&image_size=landscape_16_9'
  },
  {
    id: 2,
    title: '科技感仪表盘',
    description: '全液晶仪表盘 + AR-HUD 增强现实显示',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=futuristic%20car%20dashboard%20digital%20instrument%20cluster%20AR%20HUD%20display%20holographic%20interface%20blue%20neon%20lights%20steering%20wheel&image_size=landscape_16_9'
  },
  {
    id: 3,
    title: '后排娱乐系统',
    description: '后排独立娱乐屏 + 中央扶手触控面板',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20car%20rear%20seats%20entertainment%20screens%20rear%20passenger%20space%20premium%20leather%20ambient%20lighting%20comfort%20design&image_size=landscape_16_9'
  },
  {
    id: 4,
    title: '全景天幕视角',
    description: '从座舱内部欣赏星空与城市夜景',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=car%20interior%20panoramic%20glass%20roof%20view%20from%20inside%20night%20city%20lights%20ambient%20lighting%20luxury%20cabin%20atmosphere&image_size=landscape_16_9'
  }
]

const exteriorFeatures = [
  '激光矩阵大灯',
  '主动式进气格栅',
  '无框车门设计',
  '隐藏式门把手',
  '主动式尾翼',
  '贯穿式尾灯',
  '22寸空气动力学轮毂',
  '车身同色侧裙'
]

const colorOptions = [
  { id: 1, name: '深空黑', color: '#1a1a1a' },
  { id: 2, name: '极光银', color: '#c0c0c0' },
  { id: 3, name: '星云蓝', color: '#1e3a5f' },
  { id: 4, name: '量子紫', color: '#4a1f6e' },
  { id: 5, name: '纯净白', color: '#f5f5f5' },
]

const currentExteriorImage = computed(() => exteriorImages[selectedExteriorIndex.value])
const currentInteriorImage = computed(() => interiorImages[selectedInteriorIndex.value])
</script>

<style scoped>
.fade-in {
  animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>

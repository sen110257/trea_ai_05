<template>
  <section id="design" class="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-dark-bg">
    <div class="absolute inset-0 grid-bg opacity-20"></div>
    <div class="absolute inset-0 dot-pattern opacity-15"></div>
    <div class="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-neon-blue/5 rounded-full blur-3xl"></div>
    <div class="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-neon-purple/5 rounded-full blur-3xl"></div>
    
    <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-blue/30 to-transparent"></div>
    <div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-purple/30 to-transparent"></div>
    
    <div class="max-w-7xl mx-auto relative">
      <div class="text-center mb-16">
        <div class="inline-flex items-center space-x-3 mb-6">
          <div class="w-16 h-px bg-gradient-to-r from-transparent to-neon-blue"></div>
          <div class="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-strong border border-glass-border">
            <span class="w-2 h-2 rounded-full bg-neon-blue animate-pulse"></span>
            <span class="text-neon-blue font-tech text-sm tracking-widest uppercase">DESIGN EXCELLENCE</span>
            <span class="w-2 h-2 rounded-full bg-neon-purple animate-pulse" style="animation-delay: 0.5s;"></span>
          </div>
          <div class="w-16 h-px bg-gradient-to-l from-transparent to-neon-purple"></div>
        </div>
        <h2 class="text-4xl sm:text-5xl md:text-6xl font-tech font-bold mb-6">
          <span class="text-white">车身</span>
          <span class="text-gradient">外观内饰</span>
        </h2>
        <p class="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          每一处细节都经过精心设计，将未来美学与实用功能完美融合，打造沉浸式驾乘体验。
        </p>
      </div>
      
      <div class="flex justify-center mb-16">
        <div class="inline-flex glass-strong rounded-2xl p-1.5 border border-glass-border">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            class="relative px-8 py-3 rounded-xl font-medium transition-all duration-500 group"
            :class="activeTab === tab.id 
              ? 'text-white' 
              : 'text-gray-400 hover:text-white'"
          >
            <div 
              v-if="activeTab === tab.id"
              class="absolute inset-0 bg-gradient-to-r from-neon-blue/15 to-neon-purple/15 rounded-xl border border-neon-blue/40"
            ></div>
            <span class="relative z-10 flex items-center space-x-2">
              <span class="text-xl">{{ tab.icon }}</span>
              <span>{{ tab.name }}</span>
            </span>
          </button>
        </div>
      </div>
      
      <div v-if="activeTab === 'exterior'" class="fade-in">
        <div class="grid lg:grid-cols-2 gap-8 items-start">
          <div class="relative">
            <div class="absolute -inset-4 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 rounded-3xl blur-2xl opacity-50"></div>
            <div class="relative">
              <div class="relative glass-strong rounded-3xl overflow-hidden border border-glass-border shadow-card-float">
                <div class="tech-corner tech-corner-tl"></div>
                <div class="tech-corner tech-corner-tr"></div>
                <div class="tech-corner tech-corner-bl"></div>
                <div class="tech-corner tech-corner-br"></div>
                
                <div class="relative aspect-video">
                  <img 
                    :src="currentExteriorImage.image"
                    :alt="currentExteriorImage.title"
                    class="w-full h-full object-cover transition-all duration-700"
                  />
                  
                  <div class="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/40 to-transparent"></div>
                  
                  <div class="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <div class="glass-strong rounded-xl px-4 py-2 border border-neon-blue/30">
                      <div class="text-xs text-gray-400 uppercase tracking-wider">当前视角</div>
                      <div class="font-tech font-bold text-white">{{ currentExteriorImage.angle }}</div>
                    </div>
                    <div class="flex items-center space-x-2">
                      <div class="w-2 h-2 rounded-full bg-neon-blue animate-pulse"></div>
                      <span class="text-xs text-neon-blue font-tech">LIVE VIEW</span>
                    </div>
                  </div>
                  
                  <div class="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                    <div class="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
                      <div>
                        <div class="flex items-center space-x-2 mb-2">
                          <div class="w-1.5 h-1.5 rounded-full bg-neon-blue"></div>
                          <span class="text-xs text-gray-400 uppercase tracking-wider">{{ currentExteriorImage.angle }} VIEW</span>
                        </div>
                        <h3 class="font-tech text-2xl sm:text-3xl font-bold text-white">{{ currentExteriorImage.title }}</h3>
                        <p class="text-gray-400 text-sm mt-1">{{ currentExteriorImage.description }}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="mt-6 grid grid-cols-4 gap-3">
                <div 
                  v-for="(img, index) in exteriorImages"
                  :key="img.id"
                  @click="selectedExteriorIndex = index"
                  class="relative cursor-pointer group"
                >
                  <div class="absolute -inset-0.5 rounded-2xl transition-all duration-500"
                    :class="selectedExteriorIndex === index 
                      ? 'bg-gradient-to-r from-neon-blue to-neon-purple opacity-100' 
                      : 'opacity-0 group-hover:opacity-50'"
                  ></div>
                  <div class="relative glass-strong rounded-2xl overflow-hidden border transition-all duration-500"
                    :class="selectedExteriorIndex === index ? 'border-neon-blue' : 'border-glass-border group-hover:border-neon-blue/30'"
                  >
                    <img 
                      :src="img.thumbnail"
                      :alt="img.title"
                      class="w-full aspect-video object-cover"
                    />
                    <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-dark-bg/60">
                      <span class="text-white font-medium text-sm">{{ img.angle }}</span>
                    </div>
                    <div 
                      v-if="selectedExteriorIndex === index"
                      class="absolute inset-0 border-2 border-neon-blue/50 rounded-2xl"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="space-y-6">
            <div class="flex items-center space-x-3 mb-6">
              <div class="w-1 h-8 bg-gradient-to-b from-neon-blue to-neon-purple rounded-full"></div>
              <div>
                <h4 class="font-tech text-xl font-bold text-white">外观设计亮点</h4>
                <p class="text-gray-500 text-sm">未来美学的完美诠释</p>
              </div>
            </div>
            
            <div class="glass-strong rounded-3xl p-6 border border-glass-border">
              <div class="grid grid-cols-2 gap-4">
                <div v-for="feature in exteriorFeatures" :key="feature" class="flex items-center space-x-3 glass-light rounded-2xl p-4 border border-glass-border hover:border-neon-blue/30 transition-all duration-300 group">
                  <div class="w-8 h-8 rounded-xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center flex-shrink-0">
                    <svg class="w-4 h-4 text-neon-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span class="text-gray-300 text-sm group-hover:text-white transition-colors">{{ feature }}</span>
                </div>
              </div>
            </div>
            
            <div class="glass-strong rounded-3xl p-6 border border-glass-border">
              <h5 class="font-bold text-white mb-4 flex items-center space-x-2">
                <span class="text-xl">📐</span>
                <span>车身尺寸</span>
              </h5>
              <div class="grid grid-cols-3 gap-4">
                <div class="text-center glass-light rounded-2xl p-4 border border-glass-border">
                  <div class="font-tech text-2xl font-bold text-gradient">4980</div>
                  <div class="text-xs text-gray-500 mt-1">mm 车长</div>
                </div>
                <div class="text-center glass-light rounded-2xl p-4 border border-glass-border">
                  <div class="font-tech text-2xl font-bold text-gradient-alt">1980</div>
                  <div class="text-xs text-gray-500 mt-1">mm 车宽</div>
                </div>
                <div class="text-center glass-light rounded-2xl p-4 border border-glass-border">
                  <div class="font-tech text-2xl font-bold text-gradient">1450</div>
                  <div class="text-xs text-gray-500 mt-1">mm 车高</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div v-else class="fade-in">
        <div class="grid lg:grid-cols-2 gap-8 items-start">
          <div class="space-y-6">
            <div class="flex items-center space-x-3 mb-6">
              <div class="w-1 h-8 bg-gradient-to-b from-neon-purple to-neon-blue rounded-full"></div>
              <div>
                <h4 class="font-tech text-xl font-bold text-white">内饰配置</h4>
                <p class="text-gray-500 text-sm">沉浸式豪华座舱体验</p>
              </div>
            </div>
            
            <div 
              v-for="(feature, index) in interiorFeatures"
              :key="feature.id"
              @click="selectedInteriorIndex = index"
              class="group relative cursor-pointer"
            >
              <div class="absolute -inset-0.5 bg-gradient-to-r from-neon-blue/15 to-neon-purple/15 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-lg"></div>
              <div class="relative glass-strong rounded-3xl p-6 border transition-all duration-500"
                :class="selectedInteriorIndex === index 
                  ? 'border-neon-blue/50 bg-neon-blue/5 shadow-neon-blue-sm' 
                  : 'border-glass-border hover:border-neon-blue/30'"
              >
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-4">
                    <div class="relative">
                      <div 
                        class="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500"
                        :class="selectedInteriorIndex === index 
                          ? 'bg-gradient-to-br from-neon-blue to-neon-purple' 
                          : 'bg-dark-layer-2 border border-glass-border'"
                      >
                        <span class="text-2xl">{{ feature.icon }}</span>
                      </div>
                      <div 
                        v-if="selectedInteriorIndex === index"
                        class="absolute inset-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-neon-blue to-neon-purple animate-pulse opacity-30"
                      ></div>
                    </div>
                    <div>
                      <h5 class="font-bold text-white text-lg">{{ feature.title }}</h5>
                      <p class="text-gray-500 text-sm">{{ feature.subtitle }}</p>
                    </div>
                  </div>
                  <div class="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300"
                    :class="selectedInteriorIndex === index ? 'bg-neon-blue/10' : 'bg-dark-layer-2'"
                  >
                    <svg 
                      class="w-5 h-5 text-gray-500 transition-all duration-300"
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
            </div>
          </div>
          
          <div class="relative">
            <div class="absolute -inset-4 bg-gradient-to-r from-neon-purple/10 to-neon-blue/10 rounded-3xl blur-2xl opacity-50"></div>
            <div class="relative">
              <div class="relative glass-strong rounded-3xl overflow-hidden border border-glass-border shadow-card-float">
                <div class="tech-corner tech-corner-tl"></div>
                <div class="tech-corner tech-corner-tr"></div>
                <div class="tech-corner tech-corner-bl"></div>
                <div class="tech-corner tech-corner-br"></div>
                
                <div class="relative aspect-video">
                  <img 
                    :src="currentInteriorImage.image"
                    :alt="currentInteriorImage.title"
                    class="w-full h-full object-cover transition-all duration-700"
                  />
                  
                  <div class="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/40 to-transparent"></div>
                  
                  <div class="absolute top-4 left-4">
                    <div class="glass-strong rounded-xl px-4 py-2 border border-neon-purple/30">
                      <div class="text-xs text-gray-400 uppercase tracking-wider">内饰展示</div>
                      <div class="font-tech font-bold text-white">{{ currentInteriorImage.title }}</div>
                    </div>
                  </div>
                  
                  <div class="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                    <div class="glass-strong rounded-2xl p-4 border border-glass-border">
                      <div class="flex items-center justify-between">
                        <div>
                          <h4 class="font-tech font-bold text-white">{{ currentInteriorImage.title }}</h4>
                          <p class="text-gray-400 text-sm">{{ currentInteriorImage.description }}</p>
                        </div>
                        <div class="flex items-center space-x-2">
                          <div class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                          <span class="text-xs text-green-400 font-tech">LUXURY</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="mt-6 grid grid-cols-3 gap-4">
                <div class="glass-strong rounded-2xl p-4 text-center border border-glass-border hover:border-neon-blue/30 transition-all duration-300 group">
                  <div class="relative">
                    <span class="font-tech text-2xl font-bold text-gradient">3200</span>
                    <div class="absolute -top-1 -right-2 w-2 h-2 rounded-full bg-neon-blue"></div>
                  </div>
                  <div class="text-xs text-gray-500 mt-1">mm 轴距</div>
                </div>
                <div class="glass-strong rounded-2xl p-4 text-center border border-glass-border hover:border-neon-purple/30 transition-all duration-300 group">
                  <div class="relative">
                    <span class="font-tech text-2xl font-bold text-gradient-alt">14.7</span>
                    <div class="absolute -top-1 -right-2 w-2 h-2 rounded-full bg-neon-purple"></div>
                  </div>
                  <div class="text-xs text-gray-500 mt-1">m³ 空间</div>
                </div>
                <div class="glass-strong rounded-2xl p-4 text-center border border-glass-border hover:border-neon-cyan/30 transition-all duration-300 group">
                  <div class="relative">
                    <span class="font-tech text-2xl font-bold text-gradient">5</span>
                    <div class="absolute -top-1 -right-2 w-2 h-2 rounded-full bg-neon-cyan"></div>
                  </div>
                  <div class="text-xs text-gray-500 mt-1">座舒适布局</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="mt-20">
        <div class="relative glass-strong rounded-3xl p-8 border border-glass-border overflow-hidden">
          <div class="absolute inset-0 bg-gradient-to-br from-neon-blue/5 via-transparent to-neon-purple/5"></div>
          
          <div class="relative">
            <div class="text-center mb-10">
              <div class="inline-flex items-center space-x-3 mb-4">
                <div class="w-8 h-px bg-gradient-to-r from-transparent to-neon-blue"></div>
                <h3 class="font-tech text-xl font-bold text-white">车身颜色</h3>
                <div class="w-8 h-px bg-gradient-to-l from-transparent to-neon-purple"></div>
              </div>
              <p class="text-gray-500">选择您喜欢的车身配色方案</p>
            </div>
            
            <div class="flex flex-wrap justify-center gap-8">
              <div 
                v-for="color in colorOptions"
                :key="color.id"
                @click="selectedColor = color.id"
                class="text-center cursor-pointer group"
              >
                <div class="relative mb-4">
                  <div 
                    class="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 blur-lg"
                    :style="{ backgroundColor: color.color + '40' }"
                  ></div>
                  <div 
                    class="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full mx-auto transition-all duration-500 border-4"
                    :style="{ backgroundColor: color.color }"
                    :class="selectedColor === color.id 
                      ? 'border-neon-blue scale-110 shadow-xl shadow-neon-blue/30' 
                      : 'border-dark-border group-hover:border-neon-blue/40 group-hover:scale-105'"
                  >
                    <div 
                      v-if="selectedColor === color.id"
                      class="absolute inset-0 rounded-full border-2 border-white/30 animate-pulse"
                    ></div>
                    <div 
                      v-if="selectedColor === color.id"
                      class="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-neon-blue flex items-center justify-center"
                    >
                      <svg class="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                </div>
                <span class="text-sm font-medium transition-all duration-300"
                  :class="selectedColor === color.id ? 'text-neon-blue font-bold' : 'text-gray-400 group-hover:text-white'"
                >
                  {{ color.name }}
                </span>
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

const activeTab = ref('exterior')
const selectedExteriorIndex = ref(0)
const selectedInteriorIndex = ref(0)
const selectedColor = ref(1)

const tabs = [
  { id: 'exterior', name: '外观展示', icon: '🚗' },
  { id: 'interior', name: '内饰设计', icon: '💺' },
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

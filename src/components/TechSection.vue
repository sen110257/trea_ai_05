<template>
  <section id="tech" class="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-dark-card">
    <!-- Background Effects -->
    <div class="absolute inset-0">
      <div class="absolute inset-0 grid-bg opacity-20"></div>
      <div class="absolute top-1/4 right-0 w-[600px] h-[600px] bg-neon-blue/5 rounded-full blur-3xl transform translate-x-1/2"></div>
      <div class="absolute bottom-1/4 left-0 w-[600px] h-[600px] bg-neon-purple/5 rounded-full blur-3xl transform -translate-x-1/2"></div>
    </div>
    
    <div class="max-w-7xl mx-auto relative">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-block mb-4">
          <span class="text-neon-blue font-tech text-sm tracking-widest uppercase">SMART TECHNOLOGY</span>
          <div class="h-0.5 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-blue mt-2"></div>
        </div>
        <h2 class="text-4xl sm:text-5xl md:text-6xl font-tech font-bold mb-6">
          <span class="text-white">核心</span>
          <span class="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">智能科技</span>
        </h2>
        <p class="text-gray-400 text-lg max-w-2xl mx-auto">
          搭载前沿人工智能技术，重新定义驾驶体验。从全自动驾驶到智能座舱，每一项科技都是为了更美好的未来出行。
        </p>
      </div>
      
      <!-- Main Tech Features Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        <div 
          v-for="(tech, index) in techFeatures" 
          :key="tech.id"
          class="group relative"
        >
          <!-- Card Background Glow -->
          <div class="absolute -inset-0.5 bg-gradient-to-r from-neon-blue to-neon-purple rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur"></div>
          
          <!-- Card Content -->
          <div class="relative glass rounded-2xl p-8 h-full border border-dark-border group-hover:border-neon-blue/50 transition-all duration-300">
            <!-- Icon -->
            <div class="mb-6">
              <div class="w-16 h-16 rounded-xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center group-hover:from-neon-blue/30 group-hover:to-neon-purple/30 transition-all duration-300">
                <span class="text-3xl">{{ tech.icon }}</span>
              </div>
            </div>
            
            <!-- Title -->
            <h3 class="text-xl font-tech font-bold text-white mb-3 group-hover:text-neon-blue transition-colors">{{ tech.title }}</h3>
            
            <!-- Description -->
            <p class="text-gray-400 mb-6 leading-relaxed">{{ tech.description }}</p>
            
            <!-- Feature List -->
            <div class="space-y-2">
              <div v-for="feature in tech.features" :key="feature" class="flex items-center space-x-2">
                <div class="w-1.5 h-1.5 rounded-full bg-neon-blue"></div>
                <span class="text-gray-500 text-sm">{{ feature }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Central Tech Display -->
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <!-- Left: Tech Visualization -->
        <div class="relative">
          <div class="absolute -inset-4 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 rounded-2xl blur-xl"></div>
          <div class="relative glass rounded-2xl overflow-hidden neon-border p-8">
            <!-- Animated Visual -->
            <div class="aspect-video bg-dark-card rounded-xl overflow-hidden relative">
              <img 
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=holographic%20car%20interface%20futuristic%20dashboard%20blue%20neon%20hud%20display%20digital%20instrument%20technology%20concept%203d%20render&image_size=landscape_16_9"
                alt="智能驾驶界面"
                class="w-full h-full object-cover"
              />
              <!-- Overlay Elements -->
              <div class="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent"></div>
              <div class="absolute bottom-4 left-4 right-4">
                <div class="flex items-center justify-between text-sm">
                  <div class="flex items-center space-x-2">
                    <div class="w-2 h-2 rounded-full bg-neon-blue animate-pulse"></div>
                    <span class="text-neon-blue">系统正常运行</span>
                  </div>
                  <span class="text-gray-400">AI 驾驶模式</span>
                </div>
              </div>
            </div>
            
            <!-- Stats Bar -->
            <div class="mt-6 grid grid-cols-3 gap-4">
              <div class="text-center p-4 bg-dark-card rounded-xl border border-dark-border">
                <div class="text-2xl font-tech font-bold text-neon-blue">L5</div>
                <div class="text-gray-500 text-xs mt-1">自动驾驶级别</div>
              </div>
              <div class="text-center p-4 bg-dark-card rounded-xl border border-dark-border">
                <div class="text-2xl font-tech font-bold text-neon-purple">360°</div>
                <div class="text-gray-500 text-xs mt-1">环境感知</div>
              </div>
              <div class="text-center p-4 bg-dark-card rounded-xl border border-dark-border">
                <div class="text-2xl font-tech font-bold text-neon-blue">0.1s</div>
                <div class="text-gray-500 text-xs mt-1">反应时间</div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Right: Detailed Features -->
        <div class="space-y-6">
          <div 
            v-for="(detail, index) in techDetails" 
            :key="detail.id"
            class="glass rounded-xl p-6 border border-dark-border hover:border-neon-blue/50 transition-all duration-300 cursor-pointer"
            @click="selectedDetail = detail.id"
          >
            <div class="flex items-start space-x-4">
              <!-- Number Badge -->
              <div class="flex-shrink-0">
                <div 
                  class="w-12 h-12 rounded-full flex items-center justify-center font-tech font-bold"
                  :class="selectedDetail === detail.id 
                    ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-dark-bg' 
                    : 'bg-dark-card border border-dark-border text-gray-400'"
                >
                  {{ String(index + 1).padStart(2, '0') }}
                </div>
              </div>
              
              <!-- Content -->
              <div class="flex-1">
                <h4 class="text-lg font-bold text-white mb-2">{{ detail.title }}</h4>
                <p class="text-gray-400 text-sm leading-relaxed">{{ detail.description }}</p>
                
                <!-- Tags -->
                <div class="flex flex-wrap gap-2 mt-3">
                  <span 
                    v-for="tag in detail.tags" 
                    :key="tag"
                    class="px-3 py-1 rounded-full text-xs bg-neon-blue/10 text-neon-blue border border-neon-blue/20"
                  >
                    {{ tag }}
                  </span>
                </div>
              </div>
              
              <!-- Arrow Icon -->
              <div class="flex-shrink-0 mt-2">
                <svg 
                  class="w-5 h-5 text-gray-500 transition-transform duration-300"
                  :class="selectedDetail === detail.id && 'rotate-90 text-neon-blue'"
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
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const selectedDetail = ref(1)

const techFeatures = [
  {
    id: 1,
    icon: '🚗',
    title: '全自动驾驶 L5',
    description: '完全无需人工干预的全自动驾驶系统，可在任何路况下安全行驶。',
    features: ['多传感器融合', '高精度地图', '实时决策', '冗余安全系统']
  },
  {
    id: 2,
    icon: '🧠',
    title: 'AI 智能助手',
    description: '基于大语言模型的智能座舱助手，理解自然语言，预测您的需求。',
    features: ['自然语言理解', '情绪识别', '个性化推荐', '多轮对话']
  },
  {
    id: 3,
    icon: '🔌',
    title: '超级充电网络',
    description: '15分钟充满80%电量的超级快充技术，配合全国充电网络覆盖。',
    features: ['15分钟快充', '无线充电', '智能调度', '即插即充']
  },
  {
    id: 4,
    icon: '🛡️',
    title: '主动安全防护',
    description: '360°全方位安全防护系统，主动预判风险，保护每一位乘客。',
    features: ['碰撞预警', '自动紧急制动', '车道保持', '盲区监测']
  },
  {
    id: 5,
    icon: '🌐',
    title: '车路协同 V2X',
    description: '与道路基础设施实时通信，获取超视距路况信息，提前规划最优路线。',
    features: ['V2V通信', 'V2I通信', '实时路况', '协同感知']
  },
  {
    id: 6,
    icon: '🎮',
    title: '沉浸式座舱娱乐',
    description: 'AR/VR 沉浸式娱乐系统，在旅途中享受影院级视听体验。',
    features: ['AR-HUD', '后排娱乐', '游戏模式', '影院模式']
  }
]

const techDetails = [
  {
    id: 1,
    title: '多传感器融合感知系统',
    description: '融合激光雷达、摄像头、毫米波雷达、超声波传感器等多种传感器，实现360°全方位环境感知，最远探测距离达500米，全天候全天候全天候工作。',
    tags: ['激光雷达', '计算机视觉', '深度学习']
  },
  {
    id: 2,
    title: '车规级AI芯片',
    description: '搭载自研的车规级AI芯片，算力达1000TOPS，能效比提升50%，支持实时图像处理和复杂决策算法，为自动驾驶提供强大算力支持。',
    tags: ['自研芯片', '1000TOPS', '低功耗']
  },
  {
    id: 3,
    title: 'OTA云端智能升级',
    description: '支持整车OTA升级，涵盖自动驾驶、座舱娱乐、动力系统等全部模块，升级过程不影响驾驶，随时享受最新功能。',
    tags: ['整车OTA', '增量升级', '安全加密']
  }
]
</script>

<style scoped>
</style>

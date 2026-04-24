<template>
  <section id="tech" class="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-dark-bg">
    <div class="absolute inset-0 grid-bg opacity-25"></div>
    <div class="absolute inset-0 dot-pattern opacity-15"></div>
    <div class="absolute top-1/4 right-0 w-[700px] h-[700px] bg-neon-blue/5 rounded-full blur-3xl"></div>
    <div class="absolute bottom-1/4 left-0 w-[700px] h-[700px] bg-neon-purple/5 rounded-full blur-3xl"></div>
    
    <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-blue/30 to-transparent"></div>
    <div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-purple/30 to-transparent"></div>
    
    <div class="absolute top-20 left-10 w-px h-24 bg-gradient-to-b from-neon-blue/40 to-transparent hidden xl:block"></div>
    <div class="absolute top-20 right-10 w-px h-24 bg-gradient-to-b from-neon-purple/40 to-transparent hidden xl:block"></div>
    
    <div class="max-w-7xl mx-auto relative">
      <div class="text-center mb-16">
        <div class="inline-flex items-center space-x-3 mb-6">
          <div class="w-16 h-px bg-gradient-to-r from-transparent to-neon-blue"></div>
          <div class="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-strong border border-glass-border">
            <span class="w-2 h-2 rounded-full bg-neon-blue animate-pulse"></span>
            <span class="text-neon-blue font-tech text-sm tracking-widest uppercase">SMART TECHNOLOGY</span>
            <span class="w-2 h-2 rounded-full bg-neon-purple animate-pulse" style="animation-delay: 0.5s;"></span>
          </div>
          <div class="w-16 h-px bg-gradient-to-l from-transparent to-neon-purple"></div>
        </div>
        <h2 class="text-4xl sm:text-5xl md:text-6xl font-tech font-bold mb-6">
          <span class="text-white">核心</span>
          <span class="text-gradient">智能科技</span>
        </h2>
        <p class="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          搭载前沿人工智能技术，重新定义驾驶体验。从全自动驾驶到智能座舱，每一项科技都是为了更美好的未来出行。
        </p>
      </div>
      
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
        <div 
          v-for="(tech, index) in techFeatures" 
          :key="tech.id"
          class="group relative"
        >
          <div class="absolute -inset-1 bg-gradient-to-r from-neon-blue to-neon-purple rounded-3xl opacity-0 group-hover:opacity-50 transition-all duration-500 blur-xl"></div>
          
          <div class="relative glass-strong rounded-3xl p-8 h-full border border-glass-border group-hover:border-neon-blue/40 transition-all duration-500 hover-lift">
            <div class="tech-corner tech-corner-tl"></div>
            <div class="tech-corner tech-corner-br"></div>
            
            <div class="relative">
              <div class="absolute -inset-2 bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-md"></div>
              <div class="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-blue/15 to-neon-purple/15 flex items-center justify-center border border-neon-blue/20 group-hover:border-neon-blue/40 transition-all duration-500">
                <span class="text-3xl group-hover:scale-110 transition-transform duration-300">{{ tech.icon }}</span>
              </div>
            </div>
            
            <h3 class="text-xl font-tech font-bold text-white mt-6 mb-3 group-hover:text-gradient transition-all duration-300">
              {{ tech.title }}
            </h3>
            
            <p class="text-gray-400 mb-6 leading-relaxed">
              {{ tech.description }}
            </p>
            
            <div class="space-y-3">
              <div v-for="feature in tech.features" :key="feature" class="flex items-center space-x-3">
                <div class="relative">
                  <div class="w-2 h-2 rounded-full bg-neon-blue"></div>
                  <div class="absolute inset-0 w-2 h-2 rounded-full bg-neon-blue animate-ping opacity-50"></div>
                </div>
                <span class="text-gray-400 text-sm">{{ feature }}</span>
              </div>
            </div>
            
            <div class="mt-6 pt-6 border-t border-dark-border/50">
              <button class="flex items-center space-x-2 text-neon-blue group/btn">
                <span class="text-sm font-medium">了解详情</span>
                <svg class="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div class="grid lg:grid-cols-2 gap-12 items-start">
        <div class="relative">
          <div class="absolute -inset-4 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 rounded-3xl blur-2xl opacity-50"></div>
          <div class="relative glass-strong rounded-3xl overflow-hidden border border-glass-border shadow-card-float">
            <div class="tech-corner tech-corner-tl"></div>
            <div class="tech-corner tech-corner-tr"></div>
            <div class="tech-corner tech-corner-bl"></div>
            <div class="tech-corner tech-corner-br"></div>
            
            <div class="p-6 sm:p-8">
              <div class="flex items-center justify-between mb-6">
                <div>
                  <div class="inline-flex items-center space-x-2 mb-2">
                    <div class="w-1 h-4 bg-gradient-to-b from-neon-blue to-neon-purple rounded-full"></div>
                    <h4 class="font-tech text-xl font-bold text-white">智能驾驶系统</h4>
                  </div>
                  <p class="text-gray-500 text-sm">实时感知 · 智能决策 · 安全可靠</p>
                </div>
                <div class="hidden sm:flex items-center space-x-2 glass-light rounded-lg px-3 py-2 border border-glass-border">
                  <div class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                  <span class="text-xs text-green-400 font-tech">SYSTEM ONLINE</span>
                </div>
              </div>
              
              <div class="relative aspect-video rounded-2xl overflow-hidden border border-glass-border">
                <img 
                  src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=holographic%20car%20interface%20futuristic%20dashboard%20blue%20neon%20hud%20display%20digital%20instrument%20technology%20concept%203d%20render&image_size=landscape_16_9"
                  alt="智能驾驶界面"
                  class="w-full h-full object-cover"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-dark-bg/80 via-dark-bg/30 to-transparent"></div>
                
                <div class="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <div class="glass-strong rounded-lg px-3 py-2 border border-neon-blue/30">
                    <span class="text-xs text-neon-blue font-tech">L5 AUTOPILOT</span>
                  </div>
                  <div class="flex items-center space-x-1">
                    <div v-for="i in 4" :key="i" class="w-1.5 h-1.5 rounded-full" :class="i <= 3 ? 'bg-neon-blue' : 'bg-gray-600'"></div>
                  </div>
                </div>
                
                <div class="absolute bottom-4 left-4 right-4">
                  <div class="glass-strong rounded-xl p-4 border border-glass-border">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center space-x-3">
                        <div class="w-3 h-3 rounded-full bg-neon-blue animate-pulse"></div>
                        <span class="text-sm text-gray-300">自动驾驶系统正常运行</span>
                      </div>
                      <div class="flex items-center space-x-1">
                        <span class="text-xs text-gray-500">模式</span>
                        <span class="text-sm text-neon-blue font-tech font-bold">AUTO</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="mt-6 grid grid-cols-3 gap-4">
                <div class="glass-light rounded-2xl p-4 text-center border border-glass-border hover:border-neon-blue/30 transition-all duration-300 group">
                  <div class="text-2xl sm:text-3xl font-tech font-bold text-gradient mb-1">L5</div>
                  <div class="text-xs text-gray-400">自动驾驶级别</div>
                  <div class="mt-2 h-1 bg-dark-border/50 rounded-full overflow-hidden">
                    <div class="h-full w-full bg-gradient-to-r from-neon-blue to-neon-purple rounded-full"></div>
                  </div>
                </div>
                <div class="glass-light rounded-2xl p-4 text-center border border-glass-border hover:border-neon-purple/30 transition-all duration-300 group">
                  <div class="text-2xl sm:text-3xl font-tech font-bold text-gradient-alt mb-1">360°</div>
                  <div class="text-xs text-gray-400">环境感知</div>
                  <div class="mt-2 h-1 bg-dark-border/50 rounded-full overflow-hidden">
                    <div class="h-full w-full bg-gradient-to-r from-neon-purple to-neon-cyan rounded-full"></div>
                  </div>
                </div>
                <div class="glass-light rounded-2xl p-4 text-center border border-glass-border hover:border-neon-blue/30 transition-all duration-300 group">
                  <div class="text-2xl sm:text-3xl font-tech font-bold text-gradient mb-1">0.1s</div>
                  <div class="text-xs text-gray-400">反应时间</div>
                  <div class="mt-2 h-1 bg-dark-border/50 rounded-full overflow-hidden">
                    <div class="h-full w-full bg-gradient-to-r from-neon-cyan to-neon-blue rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="space-y-4">
          <div class="flex items-center space-x-3 mb-6">
            <div class="w-1 h-8 bg-gradient-to-b from-neon-purple to-neon-blue rounded-full"></div>
            <div>
              <h4 class="font-tech text-xl font-bold text-white">核心技术详解</h4>
              <p class="text-gray-500 text-sm">深入了解我们的前沿科技</p>
            </div>
          </div>
          
          <div 
            v-for="(detail, index) in techDetails" 
            :key="detail.id"
            class="glass-strong rounded-2xl p-6 border transition-all duration-500 cursor-pointer overflow-hidden"
            :class="selectedDetail === detail.id 
              ? 'border-neon-blue/50 bg-neon-blue/5 shadow-neon-blue-sm' 
              : 'border-glass-border hover:border-neon-blue/30'"
            @click="selectedDetail = detail.id"
          >
            <div class="flex items-start space-x-4">
              <div class="flex-shrink-0">
                <div 
                  class="relative w-12 h-12 rounded-xl flex items-center justify-center font-tech font-bold transition-all duration-500"
                  :class="selectedDetail === detail.id 
                    ? 'bg-gradient-to-br from-neon-blue to-neon-purple text-deep-space' 
                    : 'bg-dark-layer-2 border border-glass-border text-gray-400'"
                >
                  <span class="text-lg">{{ String(index + 1).padStart(2, '0') }}</span>
                  <div 
                    v-if="selectedDetail === detail.id"
                    class="absolute inset-0 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple animate-pulse opacity-30"
                  ></div>
                </div>
              </div>
              
              <div class="flex-1 min-w-0">
                <h5 class="font-bold text-white mb-2 flex items-center space-x-2">
                  <span>{{ detail.title }}</span>
                  <span 
                    v-if="selectedDetail === detail.id"
                    class="inline-flex items-center px-2 py-0.5 rounded-full bg-neon-blue/20 text-neon-blue text-xs"
                  >
                    展开
                  </span>
                </h5>
                <p class="text-gray-400 text-sm leading-relaxed">
                  {{ detail.description }}
                </p>
                
                <div 
                  v-if="selectedDetail === detail.id"
                  class="mt-4 flex flex-wrap gap-2"
                >
                  <span 
                    v-for="tag in detail.tags" 
                    :key="tag"
                    class="inline-flex items-center px-3 py-1.5 rounded-lg bg-neon-blue/10 text-neon-blue text-xs border border-neon-blue/20"
                  >
                    <span class="w-1.5 h-1.5 rounded-full bg-neon-blue mr-1.5"></span>
                    {{ tag }}
                  </span>
                </div>
              </div>
              
              <div class="flex-shrink-0 mt-1">
                <div class="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300" :class="selectedDetail === detail.id ? 'bg-neon-blue/10' : 'bg-dark-layer-2'">
                  <svg 
                    class="w-4 h-4 text-gray-500 transition-all duration-300"
                    :class="selectedDetail === detail.id && 'text-neon-blue rotate-90'"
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
          
          <div class="glass-strong rounded-2xl p-6 border border-glass-border mt-6">
            <div class="flex items-center justify-between mb-4">
              <h5 class="font-bold text-white">技术成熟度</h5>
              <span class="text-sm text-neon-blue font-tech">98.5%</span>
            </div>
            <div class="relative h-3 bg-dark-border/50 rounded-full overflow-hidden">
              <div class="absolute inset-0 bg-dark-layer-2 rounded-full"></div>
              <div class="absolute inset-y-0 left-0 w-[98.5%] bg-gradient-to-r from-neon-blue via-neon-purple to-neon-cyan rounded-full progress-bar"></div>
            </div>
            <div class="flex justify-between mt-2 text-xs text-gray-500">
              <span>研发阶段</span>
              <span>量产阶段</span>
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
    description: '融合激光雷达、摄像头、毫米波雷达、超声波传感器等多种传感器，实现360°全方位环境感知，最远探测距离达500米，全天候工作。',
    tags: ['激光雷达', '计算机视觉', '深度学习']
  },
  {
    id: 2,
    title: '车规级AI芯片',
    description: '搭载自研的车规级AI芯片，算力达1000TOPS，能效比提升50%，支持实时图像处理和复杂决策算法。',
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

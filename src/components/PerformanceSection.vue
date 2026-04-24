<template>
  <section id="performance" class="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
    <div class="absolute inset-0 grid-bg-fine opacity-25"></div>
    <div class="absolute inset-0 dot-pattern opacity-15"></div>
    <div class="absolute top-0 left-1/2 transform -translate-x-1/2 w-[900px] h-[900px] bg-gradient-to-b from-neon-purple/8 via-neon-blue/5 to-transparent rounded-full blur-3xl"></div>
    
    <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-purple/30 to-transparent"></div>
    <div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-blue/30 to-transparent"></div>
    
    <div class="max-w-7xl mx-auto relative">
      <div class="text-center mb-16">
        <div class="inline-flex items-center space-x-3 mb-6">
          <div class="w-16 h-px bg-gradient-to-r from-transparent to-neon-purple"></div>
          <div class="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-strong border border-glass-border">
            <span class="w-2 h-2 rounded-full bg-neon-purple animate-pulse"></span>
            <span class="text-neon-purple font-tech text-sm tracking-widest uppercase">POWER PERFORMANCE</span>
            <span class="w-2 h-2 rounded-full bg-neon-blue animate-pulse" style="animation-delay: 0.5s;"></span>
          </div>
          <div class="w-16 h-px bg-gradient-to-l from-transparent to-neon-blue"></div>
        </div>
        <h2 class="text-4xl sm:text-5xl md:text-6xl font-tech font-bold mb-6">
          <span class="text-white">超强</span>
          <span class="text-gradient-alt">动力性能</span>
        </h2>
        <p class="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          突破传统动力极限，0.9秒百公里加速，1800匹马力，让您感受前所未有的速度与激情。
        </p>
      </div>
      
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        <div 
          v-for="(stat, index) in performanceStats" 
          :key="stat.id"
          class="group relative"
        >
          <div class="absolute -inset-1 bg-gradient-to-r from-neon-purple to-neon-blue rounded-3xl opacity-0 group-hover:opacity-50 transition-all duration-500 blur-xl"></div>
          <div class="relative glass-strong rounded-3xl p-6 sm:p-8 text-center border border-glass-border group-hover:border-neon-purple/40 transition-all duration-500 hover-lift">
            <div class="tech-corner tech-corner-tl" v-if="index % 2 === 0"></div>
            <div class="tech-corner tech-corner-br" v-if="index % 2 === 1"></div>
            
            <div class="relative">
              <div class="absolute -inset-4 bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg"></div>
              <div class="relative">
                <span class="text-4xl sm:text-5xl lg:text-6xl font-tech font-black">
                  <span class="text-gradient-alt">{{ stat.value }}</span>
                  <span class="text-xl sm:text-2xl text-steel-gray font-normal">{{ stat.unit }}</span>
                </span>
              </div>
            </div>
            
            <div class="text-gray-400 text-base mt-3 font-medium">{{ stat.label }}</div>
            
            <div class="mt-4 relative h-1.5 bg-dark-border/50 rounded-full overflow-hidden">
              <div class="absolute inset-0 bg-dark-layer-2 rounded-full"></div>
              <div 
                class="absolute inset-y-0 left-0 bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan rounded-full transition-all duration-1000 progress-bar"
                :style="{ width: `${stat.percentage}%` }"
              ></div>
            </div>
            
            <div class="mt-3 flex items-center justify-center space-x-1">
              <div 
                v-for="i in 5" 
                :key="i" 
                class="w-1.5 h-1.5 rounded-full transition-all duration-300"
                :class="i <= Math.ceil(stat.percentage / 20) 
                  ? (index % 2 === 0 ? 'bg-neon-purple' : 'bg-neon-blue') 
                  : 'bg-dark-layer-2'"
              ></div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="grid lg:grid-cols-2 gap-12 items-start">
        <div class="space-y-6">
          <div class="flex items-center space-x-3 mb-6">
            <div class="w-1 h-8 bg-gradient-to-b from-neon-blue to-neon-purple rounded-full"></div>
            <div>
              <h4 class="font-tech text-xl font-bold text-white">核心动力系统</h4>
              <p class="text-gray-500 text-sm">突破极限的技术突破</p>
            </div>
          </div>
          
          <div 
            v-for="(spec, index) in performanceDetails" 
            :key="spec.id"
            class="group relative"
          >
            <div class="absolute -inset-0.5 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-lg"></div>
            <div class="relative glass-strong rounded-3xl p-6 border border-glass-border group-hover:border-neon-blue/30 transition-all duration-500">
              <div class="flex items-center justify-between mb-5">
                <div class="flex items-center space-x-4">
                  <div class="relative">
                    <div class="absolute -inset-1 bg-gradient-to-br from-neon-purple/30 to-neon-blue/30 rounded-2xl animate-pulse opacity-50"></div>
                    <div class="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-neon-purple/15 to-neon-blue/15 flex items-center justify-center border border-neon-purple/20">
                      <span class="text-2xl">{{ spec.icon }}</span>
                    </div>
                  </div>
                  <div>
                    <h5 class="font-bold text-white text-lg">{{ spec.title }}</h5>
                    <p class="text-gray-500 text-sm">{{ spec.subtitle }}</p>
                  </div>
                </div>
                <div class="text-right">
                  <div class="font-tech text-2xl sm:text-3xl font-bold text-gradient-alt">{{ spec.value }}</div>
                  <div class="text-gray-500 text-xs">{{ spec.unit }}</div>
                </div>
              </div>
              
              <div class="relative h-2.5 bg-dark-border/50 rounded-full overflow-hidden">
                <div class="absolute inset-0 bg-dark-layer-2 rounded-full"></div>
                <div 
                  class="absolute inset-y-0 left-0 bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan rounded-full transition-all duration-1000 progress-bar"
                  :style="{ width: `${spec.percentage}%` }"
                ></div>
                
                <div 
                  class="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full shadow-lg cursor-pointer group-hover:scale-110 transition-transform"
                  :style="{ left: `calc(${spec.percentage}% - 10px)` }"
                >
                  <div class="absolute inset-0 bg-neon-blue rounded-full animate-ping opacity-50"></div>
                </div>
              </div>
              
              <div class="mt-4 flex flex-wrap gap-2">
                <span 
                  v-for="feature in spec.features" 
                  :key="feature"
                  class="inline-flex items-center px-3 py-1.5 rounded-xl glass-light text-gray-400 text-xs border border-glass-border hover:border-neon-purple/30 transition-all duration-300"
                >
                  <span class="w-1 h-1 rounded-full bg-neon-purple mr-2"></span>
                  {{ feature }}
                </span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="relative">
          <div class="absolute -inset-4 bg-gradient-to-r from-neon-purple/10 to-neon-blue/10 rounded-3xl blur-2xl opacity-50"></div>
          <div class="relative glass-strong rounded-3xl overflow-hidden border border-glass-border shadow-card-float">
            <div class="tech-corner tech-corner-tl"></div>
            <div class="tech-corner tech-corner-tr"></div>
            <div class="tech-corner tech-corner-bl"></div>
            <div class="tech-corner tech-corner-br"></div>
            
            <div class="relative aspect-square">
              <img 
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=electric%20car%20motor%20engine%20cutaway%20view%20futuristic%20design%20neon%20blue%20and%20purple%20lighting%20high%20tech%20mechanical%20parts%203d%20render&image_size=square_hd"
                alt="动力系统"
                class="w-full h-full object-cover"
              />
              
              <div class="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/40 to-transparent"></div>
              
              <div class="absolute top-4 left-4 right-4 flex items-center justify-between">
                <div class="glass-strong rounded-xl px-4 py-2 border border-neon-blue/30">
                  <div class="text-xs text-gray-400">峰值扭矩</div>
                  <div class="font-tech text-xl font-bold text-gradient">3,500 Nm</div>
                </div>
                <div class="glass-strong rounded-xl px-4 py-2 border border-neon-purple/30">
                  <div class="text-xs text-gray-400">电机效率</div>
                  <div class="font-tech text-xl font-bold text-gradient-alt">98%</div>
                </div>
              </div>
              
              <div class="absolute bottom-4 left-4 right-4">
                <div class="glass-strong rounded-2xl p-4 border border-glass-border">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-3">
                      <div class="relative">
                        <div class="w-4 h-4 rounded-full bg-neon-blue"></div>
                        <div class="absolute inset-0 w-4 h-4 rounded-full bg-neon-blue animate-ping opacity-50"></div>
                      </div>
                      <span class="text-gray-300 font-medium">双电机四驱系统</span>
                    </div>
                    <div class="flex items-center space-x-2">
                      <div class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                      <span class="font-tech font-bold text-neon-blue">ACTIVE</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="p-6 sm:p-8 border-t border-glass-border">
              <div class="grid grid-cols-3 gap-4 text-center">
                <div class="glass-light rounded-2xl p-4 border border-glass-border group hover:border-neon-blue/30 transition-all duration-300">
                  <div class="relative">
                    <span class="text-3xl sm:text-4xl font-tech font-black text-white">4</span>
                    <div class="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-neon-blue"></div>
                  </div>
                  <div class="text-gray-500 text-sm mt-1">独立电机</div>
                </div>
                <div class="glass-light rounded-2xl p-4 border border-glass-border group hover:border-neon-purple/30 transition-all duration-300">
                  <div class="relative">
                    <span class="text-3xl sm:text-4xl font-tech font-black text-white">3</span>
                    <div class="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-neon-purple"></div>
                  </div>
                  <div class="text-gray-500 text-sm mt-1">驱动模式</div>
                </div>
                <div class="glass-light rounded-2xl p-4 border border-glass-border group hover:border-neon-cyan/30 transition-all duration-300">
                  <div class="relative">
                    <span class="text-3xl sm:text-4xl font-tech font-black text-white">∞</span>
                    <div class="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-neon-cyan"></div>
                  </div>
                  <div class="text-gray-500 text-sm mt-1">扭矩分配</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="mt-20">
        <div class="text-center mb-10">
          <div class="inline-flex items-center space-x-3 mb-4">
            <div class="w-8 h-px bg-gradient-to-r from-transparent to-neon-blue"></div>
            <h3 class="text-2xl font-tech font-bold text-white">驾驶模式</h3>
            <div class="w-8 h-px bg-gradient-to-l from-transparent to-neon-purple"></div>
          </div>
          <p class="text-gray-500">选择最适合您驾驶风格的模式</p>
        </div>
        
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="(mode, index) in drivingModes" 
            :key="mode.id"
            class="group relative cursor-pointer"
          >
            <div class="absolute -inset-0.5 bg-gradient-to-br from-neon-blue to-neon-purple rounded-3xl opacity-0 group-hover:opacity-50 transition-all duration-500 blur-xl"></div>
            <div class="relative glass-strong rounded-3xl p-6 sm:p-8 text-center border border-glass-border group-hover:border-neon-blue/40 transition-all duration-500 hover-lift overflow-hidden">
              <div class="absolute inset-0 bg-gradient-to-br from-neon-blue/5 to-neon-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div class="relative">
                <div class="text-5xl sm:text-6xl mb-4 group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300">
                  {{ mode.icon }}
                </div>
                <h4 class="font-bold text-white text-lg mb-2 group-hover:text-gradient transition-all duration-300">{{ mode.name }}</h4>
                <p class="text-gray-500 text-sm leading-relaxed">{{ mode.description }}</p>
                
                <div class="mt-4 flex items-center justify-center space-x-1">
                  <div 
                    v-for="i in 5" 
                    :key="i" 
                    class="w-1.5 h-4 rounded-full transition-all duration-300"
                    :class="i <= mode.level 
                      ? (index % 2 === 0 ? 'bg-gradient-to-t from-neon-blue to-neon-cyan' : 'bg-gradient-to-t from-neon-purple to-neon-blue')
                      : 'bg-dark-layer-2'"
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const performanceStats = [
  { id: 1, value: '0.9', unit: '秒', label: '百公里加速', percentage: 98 },
  { id: 2, value: '1800', unit: 'HP', label: '峰值马力', percentage: 95 },
  { id: 3, value: '420', unit: 'km/h', label: '最高时速', percentage: 90 },
  { id: 4, value: '850', unit: 'km', label: '续航里程', percentage: 88 },
]

const performanceDetails = [
  {
    id: 1,
    icon: '⚡',
    title: '双电机四驱系统',
    subtitle: '前后双电机独立驱动',
    value: '1800',
    unit: 'HP',
    percentage: 95,
    features: ['前后独立电机', '矢量扭矩分配', '毫秒级响应']
  },
  {
    id: 2,
    icon: '🔋',
    title: '固态电池技术',
    subtitle: '下一代电池科技',
    value: '200',
    unit: 'kWh',
    percentage: 90,
    features: ['固态电解质', '15分钟快充', '100万公里寿命']
  },
  {
    id: 3,
    icon: '🌬️',
    title: '主动空气动力学',
    subtitle: '智能调节车身气流',
    value: '0.18',
    unit: 'Cd',
    percentage: 92,
    features: ['主动尾翼', '自适应进气', '底盘平整化']
  }
]

const drivingModes = [
  { id: 1, icon: '🏁', name: '赛道模式', description: '极致性能释放', level: 5 },
  { id: 2, icon: '🚀', name: '狂暴模式', description: '0.9秒加速体验', level: 5 },
  { id: 3, icon: '🌿', name: '经济模式', description: '最大化续航里程', level: 3 },
  { id: 4, icon: '🛋️', name: '舒适模式', description: '丝滑平顺体验', level: 2 },
]
</script>

<style scoped>
</style>

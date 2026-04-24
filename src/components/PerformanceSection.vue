<template>
  <section id="performance" class="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
    <!-- Background Effects -->
    <div class="absolute inset-0">
      <div class="absolute inset-0 grid-bg opacity-15"></div>
      <div class="absolute top-0 left-1/2 transform -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-b from-neon-blue/5 to-transparent rounded-full blur-3xl"></div>
    </div>
    
    <div class="max-w-7xl mx-auto relative">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-block mb-4">
          <span class="text-neon-purple font-tech text-sm tracking-widest uppercase">POWER PERFORMANCE</span>
          <div class="h-0.5 bg-gradient-to-r from-neon-purple via-neon-blue to-neon-purple mt-2"></div>
        </div>
        <h2 class="text-4xl sm:text-5xl md:text-6xl font-tech font-bold mb-6">
          <span class="text-white">超强</span>
          <span class="bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent">动力性能</span>
        </h2>
        <p class="text-gray-400 text-lg max-w-2xl mx-auto">
          突破传统动力极限，0.9秒百公里加速，1800匹马力，让您感受前所未有的速度与激情。
        </p>
      </div>
      
      <!-- Main Stats Display -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        <div 
          v-for="stat in performanceStats" 
          :key="stat.id"
          class="group relative"
        >
          <div class="absolute -inset-1 bg-gradient-to-r from-neon-blue to-neon-purple rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
          <div class="relative glass rounded-2xl p-8 text-center border border-dark-border group-hover:border-neon-blue/50 transition-all duration-300">
            <div class="text-5xl sm:text-6xl font-tech font-bold mb-2">
              <span class="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">{{ stat.value }}</span>
              <span class="text-2xl text-gray-500">{{ stat.unit }}</span>
            </div>
            <div class="text-gray-400 text-lg">{{ stat.label }}</div>
            <div class="mt-4 h-1 bg-dark-border rounded-full overflow-hidden">
              <div 
                class="h-full bg-gradient-to-r from-neon-blue to-neon-purple rounded-full transition-all duration-1000"
                :style="{ width: `${stat.percentage}%` }"
              ></div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Performance Detail Section -->
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <!-- Left: Detailed Specs -->
        <div class="space-y-8">
          <div 
            v-for="(spec, index) in performanceDetails" 
            :key="spec.id"
            class="glass rounded-xl p-6 border border-dark-border hover:border-neon-purple/50 transition-all duration-300"
          >
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center space-x-3">
                <div class="w-12 h-12 rounded-full bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 flex items-center justify-center">
                  <span class="text-2xl">{{ spec.icon }}</span>
                </div>
                <div>
                  <h4 class="text-lg font-bold text-white">{{ spec.title }}</h4>
                  <p class="text-gray-500 text-sm">{{ spec.subtitle }}</p>
                </div>
              </div>
              <div class="text-right">
                <div class="text-2xl font-tech font-bold text-neon-purple">{{ spec.value }}</div>
                <div class="text-gray-500 text-xs">{{ spec.unit }}</div>
              </div>
            </div>
            
            <!-- Progress Bar -->
            <div class="relative h-2 bg-dark-border rounded-full overflow-hidden">
              <div 
                class="absolute inset-y-0 left-0 bg-gradient-to-r from-neon-purple to-neon-blue rounded-full transition-all duration-1000"
                :style="{ width: `${spec.percentage}%` }"
              ></div>
              <!-- Animated Glow Effect -->
              <div 
                class="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg"
                :style="{ left: `calc(${spec.percentage}% - 8px)` }"
              >
                <div class="absolute inset-0 bg-neon-blue rounded-full animate-ping opacity-75"></div>
              </div>
            </div>
            
            <!-- Features -->
            <div class="mt-4 flex flex-wrap gap-2">
              <span 
                v-for="feature in spec.features" 
                :key="feature"
                class="px-3 py-1 rounded-full text-xs bg-dark-card text-gray-400 border border-dark-border"
              >
                {{ feature }}
              </span>
            </div>
          </div>
        </div>
        
        <!-- Right: Visual Display -->
        <div class="relative">
          <div class="absolute -inset-4 bg-gradient-to-r from-neon-purple/10 to-neon-blue/10 rounded-2xl blur-xl"></div>
          <div class="relative glass rounded-2xl overflow-hidden neon-border">
            <!-- Main Image -->
            <div class="aspect-square relative">
              <img 
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=electric%20car%20motor%20engine%20cutaway%20view%20futuristic%20design%20neon%20blue%20and%20purple%20lighting%20high%20tech%20mechanical%20parts%203d%20render&image_size=square_hd"
                alt="动力系统"
                class="w-full h-full object-cover"
              />
              
              <!-- Overlay Info Cards -->
              <div class="absolute top-4 left-4 glass rounded-lg p-3 border border-neon-blue/30">
                <div class="text-xs text-gray-400">峰值扭矩</div>
                <div class="text-xl font-tech font-bold text-neon-blue">3,500 Nm</div>
              </div>
              
              <div class="absolute top-4 right-4 glass rounded-lg p-3 border border-neon-purple/30">
                <div class="text-xs text-gray-400">电机效率</div>
                <div class="text-xl font-tech font-bold text-neon-purple">98%</div>
              </div>
              
              <div class="absolute bottom-4 left-4 right-4 glass rounded-lg p-4 border border-dark-border">
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-2">
                    <div class="w-3 h-3 rounded-full bg-neon-blue animate-pulse"></div>
                    <span class="text-sm text-gray-300">双电机四驱系统</span>
                  </div>
                  <span class="text-neon-blue font-tech font-bold">ACTIVE</span>
                </div>
              </div>
            </div>
            
            <!-- Bottom Stats -->
            <div class="p-6 border-t border-dark-border">
              <div class="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div class="text-3xl font-tech font-bold text-white">4</div>
                  <div class="text-gray-500 text-sm mt-1">独立电机</div>
                </div>
                <div>
                  <div class="text-3xl font-tech font-bold text-white">3</div>
                  <div class="text-gray-500 text-sm mt-1">驱动模式</div>
                </div>
                <div>
                  <div class="text-3xl font-tech font-bold text-white">∞</div>
                  <div class="text-gray-500 text-sm mt-1">扭矩分配</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Driving Modes -->
      <div class="mt-16">
        <h3 class="text-2xl font-tech font-bold text-white text-center mb-8">驾驶模式</h3>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="mode in drivingModes" 
            :key="mode.id"
            class="glass rounded-xl p-6 text-center border border-dark-border hover:border-neon-blue/50 transition-all duration-300 cursor-pointer group"
          >
            <div class="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{{ mode.icon }}</div>
            <h4 class="text-lg font-bold text-white mb-2">{{ mode.name }}</h4>
            <p class="text-gray-500 text-sm">{{ mode.description }}</p>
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
  { id: 1, icon: '🏁', name: '赛道模式', description: '极致性能释放' },
  { id: 2, icon: '🚀', name: '狂暴模式', description: '0.9秒加速体验' },
  { id: 3, icon: '🌿', name: '经济模式', description: '最大化续航里程' },
  { id: 4, icon: '🛋️', name: '舒适模式', description: '丝滑平顺体验' },
]
</script>

<style scoped>
</style>

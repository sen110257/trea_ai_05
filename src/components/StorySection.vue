<template>
  <section id="story" class="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
    <!-- Background Effects -->
    <div class="absolute inset-0">
      <div class="absolute inset-0 grid-bg opacity-10"></div>
      <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-to-b from-neon-blue/3 to-transparent rounded-full blur-3xl"></div>
    </div>
    
    <div class="max-w-7xl mx-auto relative">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-block mb-4">
          <span class="text-neon-purple font-tech text-sm tracking-widest uppercase">BRAND STORY</span>
          <div class="h-0.5 bg-gradient-to-r from-neon-purple via-neon-blue to-neon-purple mt-2"></div>
        </div>
        <h2 class="text-4xl sm:text-5xl md:text-6xl font-tech font-bold mb-6">
          <span class="text-white">品牌</span>
          <span class="bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent">理念故事</span>
        </h2>
        <p class="text-gray-400 text-lg max-w-2xl mx-auto">
          从一个梦想开始，到改变世界的品牌。FUTURE 的故事，就是一部关于勇气、创新与未来的史诗。
        </p>
      </div>
      
      <!-- Timeline / Story Journey -->
      <div class="grid lg:grid-cols-2 gap-12 items-center mb-16">
        <!-- Left: Timeline -->
        <div class="space-y-8">
          <div 
            v-for="(milestone, index) in milestones"
            :key="milestone.id"
            class="relative pl-8 border-l-2 border-dark-border"
          >
            <!-- Timeline Dot -->
            <div class="absolute left-0 top-0 w-4 h-4 rounded-full transform -translate-x-[9px]"
              :class="index % 2 === 0 ? 'bg-neon-blue shadow-lg shadow-neon-blue/50' : 'bg-neon-purple shadow-lg shadow-neon-purple/50'"
            ></div>
            
            <!-- Content -->
            <div class="glass rounded-xl p-6 border border-dark-border hover:border-neon-blue/30 transition-all duration-300">
              <div class="flex items-center space-x-3 mb-3">
                <span class="font-tech font-bold text-neon-blue">{{ milestone.year }}</span>
                <span class="text-gray-500">·</span>
                <h4 class="font-bold text-white">{{ milestone.title }}</h4>
              </div>
              <p class="text-gray-400 text-sm leading-relaxed">{{ milestone.description }}</p>
            </div>
          </div>
        </div>
        
        <!-- Right: Brand Vision -->
        <div class="relative">
          <div class="absolute -inset-4 bg-gradient-to-r from-neon-purple/10 to-neon-blue/10 rounded-2xl blur-xl"></div>
          <div class="relative glass rounded-2xl overflow-hidden neon-border">
            <!-- Hero Image -->
            <div class="aspect-video relative">
              <img 
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=visionary%20electric%20car%20company%20founders%20futuristic%20design%20studio%20modern%20workspace%20neon%20blue%20lighting%20innovation%20atmosphere&image_size=landscape_16_9"
                alt="品牌故事"
                class="w-full h-full object-cover"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/50 to-transparent"></div>
              
              <!-- Overlay Quote -->
              <div class="absolute bottom-0 left-0 right-0 p-8">
                <div class="text-neon-blue text-4xl mb-4">"</div>
                <p class="text-xl font-light text-white italic leading-relaxed mb-4">
                  我们不只是制造汽车，我们是在创造未来的出行方式。
                </p>
                <p class="text-neon-blue font-tech">— FUTURE 创始人</p>
              </div>
            </div>
          </div>
          
          <!-- Vision Cards -->
          <div class="grid grid-cols-2 gap-4 mt-6">
            <div class="glass rounded-xl p-5 text-center border border-dark-border">
              <div class="text-4xl mb-3">🎯</div>
              <h5 class="font-bold text-white mb-2">我们的愿景</h5>
              <p class="text-gray-500 text-sm">让智能出行触手可及，让未来生活更加美好</p>
            </div>
            <div class="glass rounded-xl p-5 text-center border border-dark-border">
              <div class="text-4xl mb-3">💡</div>
              <h5 class="font-bold text-white mb-2">我们的使命</h5>
              <p class="text-gray-500 text-sm">用科技创新推动人类出行方式的革命性变革</p>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Brand Values -->
      <div class="glass rounded-2xl p-8 border border-dark-border">
        <h3 class="text-2xl font-tech font-bold text-white text-center mb-8">品牌核心价值观</h3>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="value in brandValues"
            :key="value.id"
            class="text-center group"
          >
            <div class="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center group-hover:from-neon-blue/30 group-hover:to-neon-purple/30 transition-all duration-300">
              <span class="text-4xl">{{ value.icon }}</span>
            </div>
            <h4 class="font-bold text-white mb-2 group-hover:text-neon-blue transition-colors">{{ value.title }}</h4>
            <p class="text-gray-500 text-sm">{{ value.description }}</p>
          </div>
        </div>
      </div>
      
      <!-- Global Presence -->
      <div class="mt-16 text-center">
        <h3 class="text-2xl font-tech font-bold text-white mb-8">全球布局</h3>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div class="glass rounded-xl p-6 border border-dark-border">
            <div class="text-4xl font-tech font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent mb-2">50+</div>
            <div class="text-gray-400">全球市场</div>
          </div>
          <div class="glass rounded-xl p-6 border border-dark-border">
            <div class="text-4xl font-tech font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent mb-2">2000+</div>
            <div class="text-gray-400">门店网络</div>
          </div>
          <div class="glass rounded-xl p-6 border border-dark-border">
            <div class="text-4xl font-tech font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent mb-2">1000万+</div>
            <div class="text-gray-400">用户信赖</div>
          </div>
          <div class="glass rounded-xl p-6 border border-dark-border">
            <div class="text-4xl font-tech font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent mb-2">98%</div>
            <div class="text-gray-400">用户满意度</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const milestones = [
  {
    id: 1,
    year: '2015',
    title: '梦想启航',
    description: 'FUTURE 品牌在硅谷创立，三位创始人怀揣着改变世界出行方式的梦想，开始了这段非凡的旅程。'
  },
  {
    id: 2,
    year: '2018',
    title: '首款概念车发布',
    description: 'FUTURE 概念车首次亮相全球，其突破性的设计理念和前沿科技震撼了整个汽车行业。'
  },
  {
    id: 3,
    year: '2020',
    title: '量产车正式交付',
    description: 'FUTURE 首款量产车型正式交付用户，标志着我们从概念走向现实，开启了智能出行的新纪元。'
  },
  {
    id: 4,
    year: '2023',
    title: '全球化布局',
    description: 'FUTURE 进入全球50+国家和地区市场，成为全球领先的智能电动汽车品牌。'
  },
  {
    id: 5,
    year: '2025',
    title: '定义未来',
    description: 'FUTURE X 系列全新发布，搭载 L5 级全自动驾驶技术，真正实现了"未来已至"的品牌承诺。'
  }
]

const brandValues = [
  {
    id: 1,
    icon: '🚀',
    title: '创新引领',
    description: '持续突破技术边界，引领行业发展方向'
  },
  {
    id: 2,
    icon: '🌟',
    title: '品质至上',
    description: '每一个细节都追求极致完美'
  },
  {
    id: 3,
    icon: '🌍',
    title: '可持续发展',
    description: '为地球的未来贡献力量'
  },
  {
    id: 4,
    icon: '❤️',
    title: '用户为本',
    description: '一切从用户需求出发'
  }
]
</script>

<style scoped>
</style>

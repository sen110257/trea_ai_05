<template>
  <section id="story" class="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
    <div class="absolute inset-0 grid-bg opacity-15"></div>
    <div class="absolute inset-0 dot-pattern opacity-10"></div>
    <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-gradient-to-b from-neon-blue/3 via-neon-purple/2 to-transparent rounded-full blur-3xl"></div>
    
    <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-blue/30 to-transparent"></div>
    <div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-purple/30 to-transparent"></div>
    
    <div class="max-w-7xl mx-auto relative">
      <div class="text-center mb-16">
        <div class="inline-flex items-center space-x-3 mb-6">
          <div class="w-16 h-px bg-gradient-to-r from-transparent to-neon-purple"></div>
          <div class="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-strong border border-glass-border">
            <span class="w-2 h-2 rounded-full bg-neon-purple animate-pulse"></span>
            <span class="text-neon-purple font-tech text-sm tracking-widest uppercase">BRAND STORY</span>
            <span class="w-2 h-2 rounded-full bg-neon-blue animate-pulse" style="animation-delay: 0.5s;"></span>
          </div>
          <div class="w-16 h-px bg-gradient-to-l from-transparent to-neon-blue"></div>
        </div>
        <h2 class="text-4xl sm:text-5xl md:text-6xl font-tech font-bold mb-6">
          <span class="text-white">品牌</span>
          <span class="text-gradient-alt">理念故事</span>
        </h2>
        <p class="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          从一个梦想开始，到改变世界的品牌。FUTURE 的故事，就是一部关于勇气、创新与未来的史诗。
        </p>
      </div>
      
      <div class="grid lg:grid-cols-2 gap-12 items-start mb-20">
        <div class="space-y-6">
          <div class="flex items-center space-x-3 mb-8">
            <div class="w-1 h-8 bg-gradient-to-b from-neon-blue to-neon-purple rounded-full"></div>
            <div>
              <h4 class="font-tech text-xl font-bold text-white">发展历程</h4>
              <p class="text-gray-500 text-sm">从梦想到现实的旅程</p>
            </div>
          </div>
          
          <div class="relative">
            <div class="absolute left-2 top-0 bottom-0 w-px bg-gradient-to-b from-neon-blue via-neon-purple to-neon-cyan"></div>
            
            <div class="space-y-8">
              <div 
                v-for="(milestone, index) in milestones"
                :key="milestone.id"
                class="relative pl-10 group"
              >
                <div class="absolute left-0 top-0 w-5 h-5 rounded-full transform -translate-x-[6px]"
                  :class="index % 2 === 0 ? 'bg-neon-blue shadow-lg shadow-neon-blue/50' : 'bg-neon-purple shadow-lg shadow-neon-purple/50'"
                >
                  <div class="absolute inset-0 rounded-full animate-ping opacity-50"
                    :class="index % 2 === 0 ? 'bg-neon-blue' : 'bg-neon-purple'"
                  ></div>
                </div>
                
                <div class="relative glass-strong rounded-2xl p-6 border border-glass-border hover:border-neon-blue/30 transition-all duration-500 group-hover:translate-x-2">
                  <div class="flex items-center space-x-3 mb-3">
                    <span class="font-tech font-bold text-xl" :class="index % 2 === 0 ? 'text-gradient' : 'text-gradient-alt'">{{ milestone.year }}</span>
                    <span class="w-1 h-1 rounded-full bg-gray-600"></span>
                    <h5 class="font-bold text-white text-lg">{{ milestone.title }}</h5>
                  </div>
                  <p class="text-gray-400 text-sm leading-relaxed">{{ milestone.description }}</p>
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
                  src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=visionary%20electric%20car%20company%20founders%20futuristic%20design%20studio%20modern%20workspace%20neon%20blue%20lighting%20innovation%20atmosphere&image_size=landscape_16_9"
                  alt="品牌故事"
                  class="w-full h-full object-cover"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/60 to-transparent"></div>
                
                <div class="absolute inset-0 flex items-center justify-center">
                  <div class="text-center px-8">
                    <div class="text-6xl sm:text-7xl text-gradient mb-4">"</div>
                    <p class="text-xl sm:text-2xl font-light text-white italic leading-relaxed mb-4 max-w-xl mx-auto">
                      我们不只是制造汽车，我们是在创造未来的出行方式。
                    </p>
                    <div class="inline-flex items-center space-x-2">
                      <div class="w-8 h-px bg-gradient-to-r from-transparent to-neon-blue"></div>
                      <p class="text-gradient font-tech font-bold">— FUTURE 创始人</p>
                      <div class="w-8 h-px bg-gradient-to-l from-transparent to-neon-purple"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="mt-6 grid grid-cols-2 gap-4">
              <div class="glass-strong rounded-2xl p-6 text-center border border-glass-border hover:border-neon-blue/30 transition-all duration-300 group">
                <div class="relative">
                  <div class="absolute -inset-2 bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg"></div>
                  <div class="relative text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">🎯</div>
                </div>
                <h5 class="font-bold text-white text-lg mb-2">我们的愿景</h5>
                <p class="text-gray-500 text-sm leading-relaxed">让智能出行触手可及，让未来生活更加美好</p>
              </div>
              <div class="glass-strong rounded-2xl p-6 text-center border border-glass-border hover:border-neon-purple/30 transition-all duration-300 group">
                <div class="relative">
                  <div class="absolute -inset-2 bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg"></div>
                  <div class="relative text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">💡</div>
                </div>
                <h5 class="font-bold text-white text-lg mb-2">我们的使命</h5>
                <p class="text-gray-500 text-sm leading-relaxed">用科技创新推动人类出行方式的革命性变革</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="relative glass-strong rounded-3xl p-8 border border-glass-border overflow-hidden mb-16">
        <div class="absolute inset-0 bg-gradient-to-br from-neon-blue/5 via-transparent to-neon-purple/5"></div>
        
        <div class="relative">
          <div class="text-center mb-12">
            <div class="inline-flex items-center space-x-3 mb-4">
              <div class="w-8 h-px bg-gradient-to-r from-transparent to-neon-blue"></div>
              <h3 class="font-tech text-2xl font-bold text-white">品牌核心价值观</h3>
              <div class="w-8 h-px bg-gradient-to-l from-transparent to-neon-purple"></div>
            </div>
            <p class="text-gray-500">我们坚守的信念与追求</p>
          </div>
          
          <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div 
              v-for="(value, index) in brandValues"
              :key="value.id"
              class="text-center group cursor-pointer"
            >
              <div class="relative inline-block mb-4">
                <div class="absolute -inset-2 bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg"></div>
                <div class="relative w-20 h-20 rounded-full bg-gradient-to-br from-neon-blue/15 to-neon-purple/15 flex items-center justify-center border border-neon-blue/20 group-hover:border-neon-blue/40 transition-all duration-500">
                  <span class="text-4xl group-hover:scale-110 transition-transform duration-300">{{ value.icon }}</span>
                </div>
              </div>
              <h4 class="font-bold text-white text-lg mb-2 group-hover:text-gradient transition-all duration-300">{{ value.title }}</h4>
              <p class="text-gray-500 text-sm leading-relaxed">{{ value.description }}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div class="text-center mb-10">
        <div class="inline-flex items-center space-x-3 mb-4">
          <div class="w-8 h-px bg-gradient-to-r from-transparent to-neon-blue"></div>
          <h3 class="font-tech text-2xl font-bold text-white">全球布局</h3>
          <div class="w-8 h-px bg-gradient-to-l from-transparent to-neon-purple"></div>
        </div>
      </div>
      
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div class="group relative">
          <div class="absolute -inset-0.5 bg-gradient-to-br from-neon-blue to-neon-purple rounded-2xl opacity-0 group-hover:opacity-50 transition-all duration-500 blur-xl"></div>
          <div class="relative glass-strong rounded-2xl p-6 sm:p-8 text-center border border-glass-border hover:border-neon-blue/30 transition-all duration-500 hover-lift">
            <div class="font-tech text-3xl sm:text-4xl font-black mb-2">
              <span class="text-gradient">50+</span>
            </div>
            <div class="text-gray-400 font-medium">全球市场</div>
            <div class="mt-4 h-1 bg-dark-border/50 rounded-full overflow-hidden">
              <div class="h-full w-4/5 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full"></div>
            </div>
          </div>
        </div>
        <div class="group relative">
          <div class="absolute -inset-0.5 bg-gradient-to-br from-neon-purple to-neon-cyan rounded-2xl opacity-0 group-hover:opacity-50 transition-all duration-500 blur-xl"></div>
          <div class="relative glass-strong rounded-2xl p-6 sm:p-8 text-center border border-glass-border hover:border-neon-purple/30 transition-all duration-500 hover-lift">
            <div class="font-tech text-3xl sm:text-4xl font-black mb-2">
              <span class="text-gradient-alt">2000+</span>
            </div>
            <div class="text-gray-400 font-medium">门店网络</div>
            <div class="mt-4 h-1 bg-dark-border/50 rounded-full overflow-hidden">
              <div class="h-full w-[85%] bg-gradient-to-r from-neon-purple to-neon-blue rounded-full"></div>
            </div>
          </div>
        </div>
        <div class="group relative">
          <div class="absolute -inset-0.5 bg-gradient-to-br from-neon-cyan to-neon-blue rounded-2xl opacity-0 group-hover:opacity-50 transition-all duration-500 blur-xl"></div>
          <div class="relative glass-strong rounded-2xl p-6 sm:p-8 text-center border border-glass-border hover:border-neon-cyan/30 transition-all duration-500 hover-lift">
            <div class="font-tech text-3xl sm:text-4xl font-black mb-2">
              <span class="text-gradient">1000万+</span>
            </div>
            <div class="text-gray-400 font-medium">用户信赖</div>
            <div class="mt-4 h-1 bg-dark-border/50 rounded-full overflow-hidden">
              <div class="h-full w-[90%] bg-gradient-to-r from-neon-cyan to-neon-blue rounded-full"></div>
            </div>
          </div>
        </div>
        <div class="group relative">
          <div class="absolute -inset-0.5 bg-gradient-to-br from-neon-blue to-neon-purple rounded-2xl opacity-0 group-hover:opacity-50 transition-all duration-500 blur-xl"></div>
          <div class="relative glass-strong rounded-2xl p-6 sm:p-8 text-center border border-glass-border hover:border-neon-blue/30 transition-all duration-500 hover-lift">
            <div class="font-tech text-3xl sm:text-4xl font-black mb-2">
              <span class="text-gradient-alt">98%</span>
            </div>
            <div class="text-gray-400 font-medium">用户满意度</div>
            <div class="mt-4 h-1 bg-dark-border/50 rounded-full overflow-hidden">
              <div class="h-full w-[98%] bg-gradient-to-r from-neon-blue to-neon-purple rounded-full"></div>
            </div>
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

<template>
  <section id="test-drive" class="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-dark-bg">
    <div class="absolute inset-0 grid-bg opacity-20"></div>
    <div class="absolute inset-0 dot-pattern opacity-15"></div>
    <div class="absolute top-0 right-0 w-[700px] h-[700px] bg-neon-blue/5 rounded-full blur-3xl"></div>
    <div class="absolute bottom-0 left-0 w-[700px] h-[700px] bg-neon-purple/5 rounded-full blur-3xl"></div>
    
    <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-blue/30 to-transparent"></div>
    <div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-purple/30 to-transparent"></div>
    
    <div class="max-w-7xl mx-auto relative">
      <div class="text-center mb-16">
        <div class="inline-flex items-center space-x-3 mb-6">
          <div class="w-16 h-px bg-gradient-to-r from-transparent to-neon-blue"></div>
          <div class="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-strong border border-glass-border">
            <span class="w-2 h-2 rounded-full bg-neon-blue animate-pulse"></span>
            <span class="text-neon-blue font-tech text-sm tracking-widest uppercase">BOOK A TEST DRIVE</span>
            <span class="w-2 h-2 rounded-full bg-neon-purple animate-pulse" style="animation-delay: 0.5s;"></span>
          </div>
          <div class="w-16 h-px bg-gradient-to-l from-transparent to-neon-purple"></div>
        </div>
        <h2 class="text-4xl sm:text-5xl md:text-6xl font-tech font-bold mb-6">
          <span class="text-white">预约</span>
          <span class="text-gradient">试驾体验</span>
        </h2>
        <p class="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          填写以下信息，我们将在24小时内与您联系，为您安排专属试驾体验。
        </p>
      </div>
      
      <div class="grid lg:grid-cols-2 gap-12 items-start">
        <div class="relative">
          <div class="absolute -inset-4 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 rounded-3xl blur-2xl opacity-50"></div>
          <div class="relative glass-strong rounded-3xl p-6 sm:p-8 border border-glass-border shadow-card-float">
            <div class="tech-corner tech-corner-tl"></div>
            <div class="tech-corner tech-corner-tr"></div>
            <div class="tech-corner tech-corner-bl"></div>
            <div class="tech-corner tech-corner-br"></div>
            
            <div class="flex items-center space-x-3 mb-8">
              <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center border border-neon-blue/20">
                <span class="text-2xl">📋</span>
              </div>
              <div>
                <h3 class="font-tech text-xl font-bold text-white">填写预约信息</h3>
                <p class="text-gray-500 text-sm">带 <span class="text-neon-blue">*</span> 为必填项</p>
              </div>
            </div>
            
            <form @submit.prevent="submitForm" class="space-y-5">
              <div class="grid sm:grid-cols-2 gap-5">
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">
                    您的姓名 <span class="text-neon-blue">*</span>
                  </label>
                  <input 
                    v-model="form.name"
                    type="text"
                    placeholder="请输入您的姓名"
                    class="w-full px-4 py-3.5 rounded-xl bg-dark-layer-2 border border-glass-border text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/20 transition-all duration-300 input-glow"
                    required
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">
                    手机号码 <span class="text-neon-blue">*</span>
                  </label>
                  <input 
                    v-model="form.phone"
                    type="tel"
                    placeholder="请输入您的手机号码"
                    class="w-full px-4 py-3.5 rounded-xl bg-dark-layer-2 border border-glass-border text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/20 transition-all duration-300 input-glow"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">
                  所在城市 <span class="text-neon-blue">*</span>
                </label>
                <select 
                  v-model="form.city"
                  class="w-full px-4 py-3.5 rounded-xl bg-dark-layer-2 border border-glass-border text-white focus:outline-none focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/20 transition-all duration-300 input-glow"
                  required
                >
                  <option value="" disabled>请选择您所在的城市</option>
                  <option v-for="city in cities" :key="city" :value="city">{{ city }}</option>
                </select>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-3">
                  意向车型
                </label>
                <div class="grid grid-cols-3 gap-3">
                  <button
                    v-for="model in models"
                    :key="model.id"
                    type="button"
                    @click="form.preferredModel = model.id"
                    class="px-4 py-3.5 rounded-xl border transition-all duration-300 text-sm font-medium"
                    :class="form.preferredModel === model.id 
                      ? 'bg-gradient-to-r from-neon-blue/15 to-neon-purple/15 border-neon-blue/50 text-white shadow-neon-blue-sm' 
                      : 'bg-dark-layer-2 border-glass-border text-gray-400 hover:border-neon-blue/30 hover:text-white'"
                  >
                    {{ model.name }}
                  </button>
                </div>
              </div>
              
              <div class="grid sm:grid-cols-2 gap-5">
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">
                    预约日期
                  </label>
                  <input 
                    v-model="form.date"
                    type="date"
                    class="w-full px-4 py-3.5 rounded-xl bg-dark-layer-2 border border-glass-border text-white focus:outline-none focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/20 transition-all duration-300 input-glow"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">
                    预约时间
                  </label>
                  <select 
                    v-model="form.time"
                    class="w-full px-4 py-3.5 rounded-xl bg-dark-layer-2 border border-glass-border text-white focus:outline-none focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/20 transition-all duration-300 input-glow"
                  >
                    <option value="" disabled>选择时间</option>
                    <option v-for="time in timeSlots" :key="time" :value="time">{{ time }}</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">
                  留言备注
                </label>
                <textarea 
                  v-model="form.message"
                  rows="3"
                  placeholder="如有其他需求，请在此说明..."
                  class="w-full px-4 py-3.5 rounded-xl bg-dark-layer-2 border border-glass-border text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/20 transition-all duration-300 input-glow resize-none"
                ></textarea>
              </div>
              
              <div class="flex items-start space-x-3">
                <input 
                  v-model="form.agreed"
                  type="checkbox"
                  id="agreement"
                  class="mt-1 w-5 h-5 rounded-lg border-glass-border bg-dark-layer-2 text-neon-blue focus:ring-neon-blue focus:ring-offset-0 cursor-pointer"
                />
                <label for="agreement" class="text-sm text-gray-400 leading-relaxed">
                  我已阅读并同意 <a href="#" class="text-neon-blue hover:underline">《用户隐私政策》</a> 和 <a href="#" class="text-neon-blue hover:underline">《预约试驾服务条款》</a>
                </label>
              </div>
              
              <button 
                type="submit"
                :disabled="!isFormValid || isSubmitting"
                class="w-full neon-button py-4 rounded-xl font-bold text-lg text-deep-space transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                <span v-if="!isSubmitting">立即预约试驾</span>
                <span v-else>
                  <svg class="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                </span>
              </button>
              
              <Transition name="slide-fade">
                <div 
                  v-if="submitSuccess"
                  class="p-5 rounded-2xl bg-green-500/10 border border-green-500/30 text-center"
                >
                  <div class="text-3xl mb-3">✅</div>
                  <p class="font-medium text-green-400 text-lg">预约成功！</p>
                  <p class="text-sm text-green-400/80 mt-1">我们的顾问将在24小时内与您联系。</p>
                </div>
              </Transition>
            </form>
          </div>
        </div>
        
        <div class="space-y-6">
          <div class="relative glass-strong rounded-3xl overflow-hidden border border-glass-border shadow-card-float">
            <div class="absolute inset-0 bg-gradient-to-br from-neon-blue/5 via-transparent to-neon-purple/5"></div>
            
            <div class="relative p-6 sm:p-8">
              <div class="flex items-center space-x-3 mb-6">
                <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 flex items-center justify-center border border-neon-purple/20">
                  <span class="text-2xl">🎁</span>
                </div>
                <div>
                  <h4 class="font-tech text-xl font-bold text-white">预约试驾专享礼遇</h4>
                  <p class="text-gray-500 text-sm">到店即享多重专属福利</p>
                </div>
              </div>
              
              <div class="space-y-4">
                <div class="flex items-start space-x-4 p-4 rounded-2xl glass-light border border-glass-border hover:border-neon-blue/30 transition-all duration-300 group">
                  <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center flex-shrink-0">
                    <span class="text-xl text-neon-blue">🎁</span>
                  </div>
                  <div>
                    <h5 class="font-medium text-white group-hover:text-gradient transition-all duration-300">到店即享精美礼品</h5>
                    <p class="text-gray-500 text-sm mt-1">FUTURE 定制周边等您来拿</p>
                  </div>
                </div>
                
                <div class="flex items-start space-x-4 p-4 rounded-2xl glass-light border border-glass-border hover:border-neon-purple/30 transition-all duration-300 group">
                  <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 flex items-center justify-center flex-shrink-0">
                    <span class="text-xl text-neon-purple">💰</span>
                  </div>
                  <div>
                    <h5 class="font-medium text-white group-hover:text-gradient-alt transition-all duration-300">订车专享优惠</h5>
                    <p class="text-gray-500 text-sm mt-1">试驾当天下订享额外优惠</p>
                  </div>
                </div>
                
                <div class="flex items-start space-x-4 p-4 rounded-2xl glass-light border border-glass-border hover:border-neon-cyan/30 transition-all duration-300 group">
                  <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-cyan/20 to-neon-blue/20 flex items-center justify-center flex-shrink-0">
                    <span class="text-xl text-neon-cyan">👤</span>
                  </div>
                  <div>
                    <h5 class="font-medium text-white group-hover:text-gradient transition-all duration-300">专属顾问服务</h5>
                    <p class="text-gray-500 text-sm mt-1">一对一专业讲解，贴心服务</p>
                  </div>
                </div>
                
                <div class="flex items-start space-x-4 p-4 rounded-2xl glass-light border border-glass-border hover:border-neon-blue/30 transition-all duration-300 group">
                  <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center flex-shrink-0">
                    <span class="text-xl text-neon-blue">🚗</span>
                  </div>
                  <div>
                    <h5 class="font-medium text-white group-hover:text-gradient-alt transition-all duration-300">免费上门取送</h5>
                    <p class="text-gray-500 text-sm mt-1">指定区域可享上门试驾服务</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="relative glass-strong rounded-3xl overflow-hidden border border-glass-border">
            <div class="p-6 sm:p-8">
              <div class="flex items-center space-x-3 mb-6">
                <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center border border-neon-blue/20">
                  <span class="text-2xl">📞</span>
                </div>
                <div>
                  <h4 class="font-tech text-xl font-bold text-white">联系方式</h4>
                  <p class="text-gray-500 text-sm">随时为您提供服务</p>
                </div>
              </div>
              
              <div class="space-y-4">
                <div class="flex items-center space-x-4 p-4 rounded-2xl glass-light border border-glass-border hover:border-neon-blue/30 transition-all duration-300 group">
                  <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-neon-blue/15 to-neon-cyan/15 flex items-center justify-center">
                    <span class="text-2xl">📞</span>
                  </div>
                  <div>
                    <p class="text-gray-500 text-sm">客服热线</p>
                    <p class="text-white font-bold text-lg font-tech group-hover:text-gradient transition-all duration-300">400-888-FUTURE</p>
                  </div>
                </div>
                
                <div class="flex items-center space-x-4 p-4 rounded-2xl glass-light border border-glass-border hover:border-neon-purple/30 transition-all duration-300 group">
                  <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-neon-purple/15 to-neon-blue/15 flex items-center justify-center">
                    <span class="text-2xl">✉️</span>
                  </div>
                  <div>
                    <p class="text-gray-500 text-sm">电子邮箱</p>
                    <p class="text-white font-bold text-lg group-hover:text-gradient-alt transition-all duration-300">service@future.com</p>
                  </div>
                </div>
                
                <div class="flex items-center space-x-4 p-4 rounded-2xl glass-light border border-glass-border hover:border-neon-cyan/30 transition-all duration-300 group">
                  <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-neon-cyan/15 to-neon-blue/15 flex items-center justify-center">
                    <span class="text-2xl">🕐</span>
                  </div>
                  <div>
                    <p class="text-gray-500 text-sm">服务时间</p>
                    <p class="text-white font-bold text-lg group-hover:text-gradient transition-all duration-300">每日 9:00 - 21:00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="relative glass-strong rounded-3xl overflow-hidden border border-glass-border">
            <div class="relative aspect-video">
              <img 
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20luxury%20car%20showroom%20interior%20futuristic%20design%20neon%20blue%20lighting%20sleek%20electric%20cars%20on%20display%20premium%20atmosphere&image_size=landscape_16_9"
                alt="展厅"
                class="w-full h-full object-cover"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-dark-bg/80 via-dark-bg/30 to-transparent"></div>
              
              <div class="absolute bottom-0 left-0 right-0 p-6">
                <h5 class="font-bold text-white text-xl mb-1">FUTURE 体验中心</h5>
                <p class="text-gray-400 text-sm">全国 2000+ 门店，等您莅临体验</p>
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

const form = ref({
  name: '',
  phone: '',
  city: '',
  preferredModel: null,
  date: '',
  time: '',
  message: '',
  agreed: false
})

const isSubmitting = ref(false)
const submitSuccess = ref(false)

const cities = [
  '北京', '上海', '广州', '深圳', '杭州', '南京', '成都', '武汉', 
  '西安', '重庆', '苏州', '天津', '郑州', '长沙', '东莞', '青岛',
  '沈阳', '宁波', '昆明', '大连', '厦门', '济南', '哈尔滨', '福州'
]

const models = [
  { id: 1, name: 'FUTURE X' },
  { id: 2, name: 'FUTURE S' },
  { id: 3, name: 'FUTURE SUV' },
]

const timeSlots = [
  '09:00 - 10:00',
  '10:00 - 11:00',
  '11:00 - 12:00',
  '14:00 - 15:00',
  '15:00 - 16:00',
  '16:00 - 17:00',
  '17:00 - 18:00',
  '19:00 - 20:00'
]

const isFormValid = computed(() => {
  return form.value.name && 
         form.value.phone && 
         form.value.city && 
         form.value.agreed
})

const submitForm = () => {
  if (!isFormValid.value) return
  
  isSubmitting.value = true
  
  setTimeout(() => {
    isSubmitting.value = false
    submitSuccess.value = true
    
    setTimeout(() => {
      form.value = {
        name: '',
        phone: '',
        city: '',
        preferredModel: null,
        date: '',
        time: '',
        message: '',
        agreed: false
      }
      submitSuccess.value = false
    }, 5000)
  }, 1500)
}
</script>

<style scoped>
.slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.2s ease-in;
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>

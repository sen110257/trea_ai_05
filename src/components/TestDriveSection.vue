<template>
  <section id="test-drive" class="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-dark-card">
    <!-- Background Effects -->
    <div class="absolute inset-0">
      <div class="absolute inset-0 grid-bg opacity-15"></div>
      <div class="absolute top-0 right-0 w-[600px] h-[600px] bg-neon-blue/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
      <div class="absolute bottom-0 left-0 w-[600px] h-[600px] bg-neon-purple/5 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
    </div>
    
    <div class="max-w-7xl mx-auto relative">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-block mb-4">
          <span class="text-neon-blue font-tech text-sm tracking-widest uppercase">BOOK A TEST DRIVE</span>
          <div class="h-0.5 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-blue mt-2"></div>
        </div>
        <h2 class="text-4xl sm:text-5xl md:text-6xl font-tech font-bold mb-6">
          <span class="text-white">预约</span>
          <span class="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">试驾体验</span>
        </h2>
        <p class="text-gray-400 text-lg max-w-2xl mx-auto">
          填写以下信息，我们将在24小时内与您联系，为您安排专属试驾体验。
        </p>
      </div>
      
      <div class="grid lg:grid-cols-2 gap-12 items-start">
        <!-- Left: Form -->
        <div class="relative">
          <div class="absolute -inset-4 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 rounded-2xl blur-xl"></div>
          <div class="relative glass rounded-2xl p-8 border border-dark-border">
            <h3 class="text-xl font-bold text-white mb-6">填写预约信息</h3>
            
            <form @submit.prevent="submitForm" class="space-y-6">
              <!-- Name -->
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">
                  您的姓名 <span class="text-neon-blue">*</span>
                </label>
                <input 
                  v-model="form.name"
                  type="text"
                  placeholder="请输入您的姓名"
                  class="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue transition-colors"
                  required
                />
              </div>
              
              <!-- Phone -->
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">
                  手机号码 <span class="text-neon-blue">*</span>
                </label>
                <input 
                  v-model="form.phone"
                  type="tel"
                  placeholder="请输入您的手机号码"
                  class="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue transition-colors"
                  required
                />
              </div>
              
              <!-- City -->
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">
                  所在城市 <span class="text-neon-blue">*</span>
                </label>
                <select 
                  v-model="form.city"
                  class="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white focus:outline-none focus:border-neon-blue transition-colors"
                  required
                >
                  <option value="" disabled>请选择您所在的城市</option>
                  <option v-for="city in cities" :key="city" :value="city">{{ city }}</option>
                </select>
              </div>
              
              <!-- Preferred Model -->
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">
                  意向车型
                </label>
                <div class="grid grid-cols-3 gap-3">
                  <button
                    v-for="model in models"
                    :key="model.id"
                    type="button"
                    @click="form.preferredModel = model.id"
                    class="px-4 py-3 rounded-xl border transition-all duration-300 text-sm"
                    :class="form.preferredModel === model.id 
                      ? 'bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border-neon-blue text-white' 
                      : 'bg-dark-card border-dark-border text-gray-400 hover:border-neon-blue/50'"
                  >
                    {{ model.name }}
                  </button>
                </div>
              </div>
              
              <!-- Preferred Time -->
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">
                    预约日期
                  </label>
                  <input 
                    v-model="form.date"
                    type="date"
                    class="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white focus:outline-none focus:border-neon-blue transition-colors"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">
                    预约时间
                  </label>
                  <select 
                    v-model="form.time"
                    class="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white focus:outline-none focus:border-neon-blue transition-colors"
                  >
                    <option value="" disabled>选择时间</option>
                    <option v-for="time in timeSlots" :key="time" :value="time">{{ time }}</option>
                  </select>
                </div>
              </div>
              
              <!-- Message -->
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">
                  留言备注
                </label>
                <textarea 
                  v-model="form.message"
                  rows="3"
                  placeholder="如有其他需求，请在此说明..."
                  class="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue transition-colors resize-none"
                ></textarea>
              </div>
              
              <!-- Agreement -->
              <div class="flex items-start space-x-3">
                <input 
                  v-model="form.agreed"
                  type="checkbox"
                  id="agreement"
                  class="mt-1 w-4 h-4 rounded border-dark-border bg-dark-card text-neon-blue focus:ring-neon-blue focus:ring-offset-0"
                />
                <label for="agreement" class="text-sm text-gray-400">
                  我已阅读并同意 <a href="#" class="text-neon-blue hover:underline">《用户隐私政策》</a> 和 <a href="#" class="text-neon-blue hover:underline">《预约试驾服务条款》</a>
                </label>
              </div>
              
              <!-- Submit Button -->
              <button 
                type="submit"
                :disabled="!isFormValid || isSubmitting"
                class="w-full neon-button py-4 rounded-xl font-bold text-lg text-dark-bg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                <span v-if="!isSubmitting">立即预约试驾</span>
                <span v-else>
                  <svg class="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                </span>
              </button>
              
              <!-- Success Message -->
              <div 
                v-if="submitSuccess"
                class="p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-center"
              >
                <div class="text-2xl mb-2">✅</div>
                <p class="font-medium">预约成功！</p>
                <p class="text-sm mt-1">我们的顾问将在24小时内与您联系。</p>
              </div>
            </form>
          </div>
        </div>
        
        <!-- Right: Info Cards -->
        <div class="space-y-6">
          <!-- Benefits Card -->
          <div class="glass rounded-2xl p-6 border border-dark-border">
            <h4 class="text-lg font-bold text-white mb-4">预约试驾专享礼遇</h4>
            <div class="space-y-4">
              <div class="flex items-start space-x-3">
                <div class="w-10 h-10 rounded-full bg-neon-blue/20 flex items-center justify-center flex-shrink-0">
                  <span class="text-neon-blue">🎁</span>
                </div>
                <div>
                  <h5 class="font-medium text-white">到店即享精美礼品</h5>
                  <p class="text-gray-500 text-sm">FUTURE 定制周边等您来拿</p>
                </div>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-10 h-10 rounded-full bg-neon-purple/20 flex items-center justify-center flex-shrink-0">
                  <span class="text-neon-purple">💰</span>
                </div>
                <div>
                  <h5 class="font-medium text-white">订车专享优惠</h5>
                  <p class="text-gray-500 text-sm">试驾当天下订享额外优惠</p>
                </div>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-10 h-10 rounded-full bg-neon-blue/20 flex items-center justify-center flex-shrink-0">
                  <span class="text-neon-blue">👤</span>
                </div>
                <div>
                  <h5 class="font-medium text-white">专属顾问服务</h5>
                  <p class="text-gray-500 text-sm">一对一专业讲解，贴心服务</p>
                </div>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-10 h-10 rounded-full bg-neon-purple/20 flex items-center justify-center flex-shrink-0">
                  <span class="text-neon-purple">🚗</span>
                </div>
                <div>
                  <h5 class="font-medium text-white">免费上门取送</h5>
                  <p class="text-gray-500 text-sm">指定区域可享上门试驾服务</p>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Contact Info Card -->
          <div class="glass rounded-2xl p-6 border border-dark-border">
            <h4 class="text-lg font-bold text-white mb-4">联系方式</h4>
            <div class="space-y-4">
              <div class="flex items-center space-x-4">
                <div class="w-12 h-12 rounded-xl bg-neon-blue/10 flex items-center justify-center">
                  <span class="text-2xl">📞</span>
                </div>
                <div>
                  <p class="text-gray-500 text-sm">客服热线</p>
                  <p class="text-white font-bold">400-888-FUTURE</p>
                </div>
              </div>
              <div class="flex items-center space-x-4">
                <div class="w-12 h-12 rounded-xl bg-neon-purple/10 flex items-center justify-center">
                  <span class="text-2xl">✉️</span>
                </div>
                <div>
                  <p class="text-gray-500 text-sm">电子邮箱</p>
                  <p class="text-white font-bold">service@future.com</p>
                </div>
              </div>
              <div class="flex items-center space-x-4">
                <div class="w-12 h-12 rounded-xl bg-neon-blue/10 flex items-center justify-center">
                  <span class="text-2xl">🕐</span>
                </div>
                <div>
                  <p class="text-gray-500 text-sm">服务时间</p>
                  <p class="text-white font-bold">每日 9:00 - 21:00</p>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Location Preview -->
          <div class="glass rounded-2xl overflow-hidden border border-dark-border">
            <img 
              src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20luxury%20car%20showroom%20interior%20futuristic%20design%20neon%20blue%20lighting%20sleek%20electric%20cars%20on%20display%20premium%20atmosphere&image_size=landscape_16_9"
              alt="展厅"
              class="w-full h-48 object-cover"
            />
            <div class="p-4">
              <h5 class="font-bold text-white mb-1">FUTURE 体验中心</h5>
              <p class="text-gray-500 text-sm">全国 2000+ 门店，等您莅临体验</p>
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
</style>

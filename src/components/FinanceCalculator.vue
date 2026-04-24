<template>
  <section id="finance" class="relative py-24 overflow-hidden"
           :class="sectionClass">
    <div class="absolute inset-0" :class="bgDecorClass">
      <div class="absolute inset-0 grid-bg-fine opacity-30"></div>
    </div>
    
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div class="text-center mb-16 scroll-reveal">
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
             :class="badgeClass">
          <span class="text-lg">💰</span>
          <span class="text-sm font-medium" :class="badgeTextClass">金融方案</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-bold mb-4" :class="titleClass">
          <span class="text-gradient">金融购车计算器</span>
        </h2>
        <p class="text-lg max-w-2xl mx-auto" :class="subtitleClass">
          智能计算最优购车方案，灵活分期，轻松拥有未来座驾
        </p>
      </div>
      
      <div class="grid lg:grid-cols-2 gap-8">
        <div class="glass-strong rounded-3xl p-8 relative overflow-hidden scroll-reveal">
          <div class="tech-corner tech-corner-tl"></div>
          <div class="tech-corner tech-corner-tr"></div>
          <div class="tech-corner tech-corner-bl"></div>
          <div class="tech-corner tech-corner-br"></div>
          
          <div class="relative z-10">
            <h3 class="text-xl font-bold mb-6 flex items-center gap-3" :class="formTitleClass">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center"
                   :class="iconBgClass">
                <span class="text-xl">📊</span>
              </div>
              贷款方案配置
            </h3>
            
            <div class="space-y-6">
              <div>
                <label class="block text-sm font-medium mb-3" :class="labelClass">
                  车型选择
                </label>
                <select 
                  v-model="selectedCar"
                  class="w-full px-4 py-3 rounded-xl input-glow transition-all duration-300"
                  :class="selectClass"
                >
                  <option v-for="car in carModels" :key="car.id" :value="car.id">
                    {{ car.name }} - {{ car.price.toLocaleString() }} 万元
                  </option>
                </select>
              </div>
              
              <div>
                <label class="block text-sm font-medium mb-3" :class="labelClass">
                  指导价格：<span class="text-gradient font-bold">{{ currentCar.price.toLocaleString() }}</span> 万元
                </label>
              </div>
              
              <div>
                <label class="block text-sm font-medium mb-3" :class="labelClass">
                  首付比例：<span class="text-gradient font-bold">{{ downPaymentPercent }}%</span>
                </label>
                <input 
                  type="range" 
                  v-model="downPaymentPercent"
                  min="20" 
                  max="80" 
                  step="10"
                  class="w-full h-2 rounded-full appearance-none cursor-pointer"
                  :class="sliderClass"
                />
                <div class="flex justify-between mt-2 text-xs" :class="sliderLabelClass">
                  <span>20%</span>
                  <span>40%</span>
                  <span>60%</span>
                  <span>80%</span>
                </div>
              </div>
              
              <div>
                <label class="block text-sm font-medium mb-3" :class="labelClass">
                  贷款期限
                </label>
                <div class="grid grid-cols-4 gap-3">
                  <button 
                    v-for="term in loanTerms"
                    :key="term.months"
                    @click="selectedTerm = term.months"
                    class="px-4 py-3 rounded-xl font-medium transition-all duration-300"
                    :class="selectedTerm === term.months ? activeTermClass : termClass"
                  >
                    <div class="text-lg font-bold">{{ term.months }}</div>
                    <div class="text-xs opacity-70">{{ term.label }}</div>
                  </button>
                </div>
              </div>
              
              <div>
                <label class="block text-sm font-medium mb-3" :class="labelClass">
                  年利率：<span class="text-gradient font-bold">{{ interestRate.toFixed(1) }}%</span>
                </label>
                <input 
                  type="range" 
                  v-model="interestRate"
                  min="2.9" 
                  max="6.0" 
                  step="0.1"
                  class="w-full h-2 rounded-full appearance-none cursor-pointer"
                  :class="sliderClass"
                />
              </div>
            </div>
          </div>
        </div>
        
        <div class="glass-strong rounded-3xl p-8 relative overflow-hidden scroll-reveal">
          <div class="tech-corner tech-corner-tl"></div>
          <div class="tech-corner tech-corner-tr"></div>
          <div class="tech-corner tech-corner-bl"></div>
          <div class="tech-corner tech-corner-br"></div>
          
          <div class="absolute inset-0 overflow-hidden opacity-30">
            <div class="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-neon-blue/10 blur-3xl"></div>
            <div class="absolute -left-20 -bottom-20 w-64 h-64 rounded-full bg-neon-purple/10 blur-3xl"></div>
          </div>
          
          <div class="relative z-10">
            <h3 class="text-xl font-bold mb-6 flex items-center gap-3" :class="formTitleClass">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center"
                   :class="iconBgClass">
                <span class="text-xl">💳</span>
              </div>
              计算结果
            </h3>
            
            <div class="mb-8 text-center">
              <p class="text-sm mb-2" :class="monthlyLabelClass">月供金额</p>
              <div class="flex items-center justify-center gap-2">
                <span class="text-5xl font-bold text-gradient font-tech">{{ monthlyPayment.toLocaleString() }}</span>
                <span class="text-xl" :class="currencyClass">元/月</span>
              </div>
            </div>
            
            <div class="grid grid-cols-2 gap-4 mb-8">
              <div class="glass-light rounded-2xl p-4 text-center">
                <p class="text-xs mb-1" :class="detailLabelClass">首付金额</p>
                <p class="text-xl font-bold" :class="detailValueClass">{{ downPaymentAmount.toLocaleString() }}</p>
                <p class="text-xs opacity-60">万元</p>
              </div>
              <div class="glass-light rounded-2xl p-4 text-center">
                <p class="text-xs mb-1" :class="detailLabelClass">贷款金额</p>
                <p class="text-xl font-bold" :class="detailValueClass">{{ loanAmount.toLocaleString() }}</p>
                <p class="text-xs opacity-60">万元</p>
              </div>
              <div class="glass-light rounded-2xl p-4 text-center">
                <p class="text-xs mb-1" :class="detailLabelClass">贷款期限</p>
                <p class="text-xl font-bold" :class="detailValueClass">{{ selectedTerm }}</p>
                <p class="text-xs opacity-60">期</p>
              </div>
              <div class="glass-light rounded-2xl p-4 text-center">
                <p class="text-xs mb-1" :class="detailLabelClass">总利息</p>
                <p class="text-xl font-bold" :class="detailValueClass">{{ totalInterest.toFixed(2) }}</p>
                <p class="text-xs opacity-60">万元</p>
              </div>
            </div>
            
            <div class="glass-light rounded-2xl p-4 mb-6">
              <div class="flex items-center justify-between mb-3">
                <span class="text-sm font-medium" :class="totalLabelClass">购车总成本</span>
                <span class="text-2xl font-bold text-gradient font-tech">{{ totalCost.toFixed(2) }} 万元</span>
              </div>
              <div class="w-full h-2 rounded-full overflow-hidden"
                   :class="progressBgClass">
                <div class="h-full rounded-full bg-gradient-to-r from-neon-blue to-neon-purple transition-all duration-500"
                     :style="{ width: '100%' }"></div>
              </div>
            </div>
            
            <div class="flex gap-4">
              <button class="flex-1 py-4 rounded-xl neon-button font-bold text-lg hover-lift">
                立即申请贷款
              </button>
              <button class="px-6 py-4 rounded-xl neon-button-outline font-medium hover-lift">
                保存方案
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div class="grid md:grid-cols-3 gap-6 mt-12">
        <div 
          v-for="feature in financeFeatures"
          :key="feature.id"
          class="glass-strong rounded-2xl p-6 relative overflow-hidden hover-lift scroll-reveal"
          :style="{ animationDelay: feature.delay + 'ms' }"
        >
          <div class="absolute top-0 right-0 w-20 h-20 rounded-full opacity-10"
               :style="{ background: feature.color }"></div>
          <div class="relative z-10">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                 :class="feature.bgClass"
                 :style="{ background: feature.color + '20' }">
              <span class="text-2xl">{{ feature.icon }}</span>
            </div>
            <h4 class="text-lg font-bold mb-2" :class="featureTitleClass">{{ feature.title }}</h4>
            <p class="text-sm opacity-70" :class="featureDescClass">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTheme } from '../composables/useTheme'

const { isDark } = useTheme()

const carModels = ref([
  { id: 1, name: 'FUTURE X', price: 39.8 },
  { id: 2, name: 'FUTURE S', price: 52.8 },
  { id: 3, name: 'FUTURE SUV', price: 45.8 },
  { id: 4, name: 'FUTURE GT', price: 68.8 },
])

const loanTerms = ref([
  { months: 12, label: '1年' },
  { months: 24, label: '2年' },
  { months: 36, label: '3年' },
  { months: 60, label: '5年' },
])

const selectedCar = ref(1)
const downPaymentPercent = ref(30)
const selectedTerm = ref(36)
const interestRate = ref(3.5)

const financeFeatures = ref([
  { id: 1, icon: '⚡', title: '极速审批', description: '在线提交申请，最快24小时完成审批，无需繁琐流程', color: '#00f0ff', bgClass: 'bg-neon-blue/10' },
  { id: 2, icon: '💎', title: '低息方案', description: '厂商金融贴息，利率低至2.9%，最高可享36期免息', color: '#b026ff', bgClass: 'bg-neon-purple/10' },
  { id: 3, icon: '🔒', title: '灵活还款', description: '支持等额本息、等额本金等多种还款方式，灵活调配', color: '#00ffd5', bgClass: 'bg-neon-cyan/10' },
])

const currentCar = computed(() => {
  return carModels.value.find(c => c.id === selectedCar.value) || carModels.value[0]
})

const downPaymentAmount = computed(() => {
  return (currentCar.value.price * downPaymentPercent.value / 100).toFixed(2)
})

const loanAmount = computed(() => {
  return (currentCar.value.price * (100 - downPaymentPercent.value) / 100).toFixed(2)
})

const monthlyPayment = computed(() => {
  const principal = parseFloat(loanAmount.value) * 10000
  const monthlyRate = interestRate.value / 100 / 12
  const months = selectedTerm.value
  
  if (monthlyRate === 0) {
    return Math.round(principal / months)
  }
  
  const payment = principal * monthlyRate * Math.pow(1 + monthlyRate, months) / 
                   (Math.pow(1 + monthlyRate, months) - 1)
  
  return Math.round(payment)
})

const totalInterest = computed(() => {
  const totalPayments = monthlyPayment.value * selectedTerm.value
  const loan = parseFloat(loanAmount.value) * 10000
  return (totalPayments - loan) / 10000
})

const totalCost = computed(() => {
  return currentCar.value.price + totalInterest.value
})

const sectionClass = computed(() => isDark.value ? 'bg-dark-layer-1' : 'bg-light-layer-2')

const bgDecorClass = computed(() => isDark.value ? 'opacity-50' : 'opacity-30')

const badgeClass = computed(() => isDark.value 
  ? 'glass-light border border-neon-blue/20' 
  : 'bg-white/60 backdrop-blur-sm border border-neon-blue/20')

const badgeTextClass = computed(() => isDark.value ? 'text-neon-blue' : 'text-neon-blue-dark')

const titleClass = computed(() => isDark.value ? 'text-white' : 'text-light-text')

const subtitleClass = computed(() => isDark.value ? 'text-gray-400' : 'text-light-text-secondary')

const formTitleClass = computed(() => isDark.value ? 'text-white' : 'text-light-text')

const iconBgClass = computed(() => isDark.value ? 'bg-neon-blue/10' : 'bg-neon-blue/15')

const labelClass = computed(() => isDark.value ? 'text-gray-300' : 'text-light-text-secondary')

const selectClass = computed(() => isDark.value
  ? 'bg-dark-layer-2 border border-dark-border text-white placeholder-gray-500'
  : 'bg-white border border-light-border text-light-text placeholder-gray-400')

const sliderClass = computed(() => isDark.value
  ? 'bg-dark-layer-3'
  : 'bg-light-layer-3')

const sliderLabelClass = computed(() => isDark.value ? 'text-gray-500' : 'text-gray-400')

const activeTermClass = computed(() => [
  'bg-gradient-to-br',
  'from-neon-blue',
  'to-neon-purple',
  'text-dark-bg',
  'shadow-lg',
  'shadow-neon-blue/30'
])

const termClass = computed(() => isDark.value
  ? 'glass-light text-gray-300 hover:border-neon-blue/50 hover:text-neon-blue'
  : 'bg-white/50 backdrop-blur-sm text-light-text-secondary hover:border-neon-blue/50 hover:text-neon-blue')

const monthlyLabelClass = computed(() => isDark.value ? 'text-gray-400' : 'text-light-text-secondary')

const currencyClass = computed(() => isDark.value ? 'text-gray-400' : 'text-light-text-secondary')

const detailLabelClass = computed(() => isDark.value ? 'text-gray-400' : 'text-light-text-secondary')

const detailValueClass = computed(() => isDark.value ? 'text-white' : 'text-light-text')

const totalLabelClass = computed(() => isDark.value ? 'text-gray-300' : 'text-light-text-secondary')

const progressBgClass = computed(() => isDark.value ? 'bg-dark-layer-3' : 'bg-light-layer-3')

const featureTitleClass = computed(() => isDark.value ? 'text-white' : 'text-light-text')

const featureDescClass = computed(() => isDark.value ? 'text-gray-400' : 'text-light-text-secondary')
</script>

<style scoped>
input[type="range"] {
  -webkit-appearance: none;
  appearance: none;
}

input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: linear-gradient(135deg, #00f0ff, #b026ff);
  cursor: pointer;
  box-shadow: 0 0 10px rgba(0, 240, 255, 0.5);
  transition: transform 0.2s ease;
}

input[type="range"]::-webkit-slider-thumb:hover {
  transform: scale(1.2);
}

input[type="range"]::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: linear-gradient(135deg, #00f0ff, #b026ff);
  cursor: pointer;
  border: none;
  box-shadow: 0 0 10px rgba(0, 240, 255, 0.5);
}
</style>

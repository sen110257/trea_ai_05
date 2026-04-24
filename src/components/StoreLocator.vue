<template>
  <section id="stores" class="relative py-24 overflow-hidden"
           :class="sectionClass">
    <div class="absolute inset-0" :class="bgDecorClass">
      <div class="absolute inset-0 grid-bg opacity-20"></div>
    </div>
    
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div class="text-center mb-16 scroll-reveal">
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
             :class="badgeClass">
          <span class="text-lg">📍</span>
          <span class="text-sm font-medium" :class="badgeTextClass">门店网络</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-bold mb-4" :class="titleClass">
          <span class="text-gradient">线下门店查询</span>
        </h2>
        <p class="text-lg max-w-2xl mx-auto" :class="subtitleClass">
          全国布局，服务触达您身边。查找最近的 FUTURE 体验中心
        </p>
      </div>
      
      <div class="glass-strong rounded-3xl p-6 mb-8 relative overflow-hidden scroll-reveal">
        <div class="tech-corner tech-corner-tl"></div>
        <div class="tech-corner tech-corner-tr"></div>
        <div class="tech-corner tech-corner-bl"></div>
        <div class="tech-corner tech-corner-br"></div>
        
        <div class="relative z-10">
          <div class="flex flex-col md:flex-row gap-4">
            <div class="flex-1 relative">
              <span class="absolute left-4 top-1/2 transform -translate-y-1/2 text-xl">🔍</span>
              <input 
                type="text"
                v-model="searchQuery"
                placeholder="输入城市名称搜索门店..."
                class="w-full pl-12 pr-4 py-4 rounded-xl input-glow transition-all duration-300"
                :class="inputClass"
                @keyup.enter="searchStores"
              />
            </div>
            
            <div class="flex gap-3">
              <select 
                v-model="selectedProvince"
                class="px-4 py-4 rounded-xl input-glow transition-all duration-300"
                :class="selectClass"
                @change="filterByProvince"
              >
                <option value="">全部省份</option>
                <option v-for="province in provinces" :key="province" :value="province">
                  {{ province }}
                </option>
              </select>
              
              <button 
                @click="searchStores"
                class="px-8 py-4 rounded-xl neon-button font-bold hover-lift flex items-center gap-2"
              >
                <span>搜索</span>
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>
          
          <div v-if="searchQuery || selectedProvince" 
               class="mt-4 flex items-center gap-2 text-sm" :class="resultCountClass">
            <span>搜索结果：</span>
            <span class="text-gradient font-bold">{{ filteredStores.length }}</span>
            <span>家门店</span>
            <button 
              v-if="searchQuery || selectedProvince"
              @click="clearFilters"
              class="ml-4 px-3 py-1 rounded-lg text-xs hover:bg-neon-blue/10 transition-colors"
              :class="clearButtonClass"
            >
              清除筛选
            </button>
          </div>
        </div>
      </div>
      
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="(store, index) in paginatedStores"
          :key="store.id"
          class="glass-strong rounded-2xl p-6 relative overflow-hidden hover-lift hover-glow scroll-reveal cursor-pointer group"
          :class="storeCardClass"
          :style="{ animationDelay: (index * 100) + 'ms' }"
          @click="selectStore(store)"
        >
          <div class="absolute inset-0 bg-gradient-to-br from-neon-blue/5 to-neon-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <div class="relative z-10">
            <div class="flex items-start justify-between mb-4">
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-xl flex items-center justify-center"
                     :class="storeIconClass">
                  <span class="text-2xl">{{ getStoreTypeIcon(store.type) }}</span>
                </div>
                <div>
                  <h4 class="font-bold text-lg" :class="storeNameClass">{{ store.name }}</h4>
                  <span class="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full mt-1"
                        :class="storeBadgeClass">
                    <span class="w-1.5 h-1.5 rounded-full"
                          :class="store.type === '体验中心' ? 'bg-neon-blue' : 'bg-neon-purple'"></span>
                    {{ store.type }}
                  </span>
                </div>
              </div>
              
              <div class="w-10 h-10 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                   :class="arrowClass">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
            
            <div class="space-y-3 mb-5">
              <div class="flex items-start gap-3">
                <span class="text-lg mt-0.5">📍</span>
                <p class="text-sm" :class="storeInfoClass">{{ store.address }}</p>
              </div>
              
              <div class="flex items-center gap-3">
                <span class="text-lg">📞</span>
                <p class="text-sm font-mono" :class="storeInfoClass">{{ store.phone }}</p>
              </div>
              
              <div class="flex items-center gap-3">
                <span class="text-lg">🕐</span>
                <p class="text-sm" :class="storeInfoClass">{{ store.businessHours }}</p>
              </div>
            </div>
            
            <div class="flex flex-wrap gap-2 mb-5">
              <span 
                v-for="service in store.services"
                :key="service"
                class="text-xs px-3 py-1 rounded-full"
                :class="serviceTagClass"
              >
                {{ service }}
              </span>
            </div>
            
            <div class="flex items-center justify-between pt-4 border-t"
                 :class="dividerClass">
              <div class="flex items-center gap-2">
                <div class="flex">
                  <span v-for="star in 5" :key="star" class="text-lg"
                        :class="star <= store.rating ? 'text-amber-400' : 'text-gray-600'">
                    ★
                  </span>
                </div>
                <span class="text-sm" :class="ratingClass">{{ store.rating }}</span>
                <span class="text-xs opacity-60">({{ store.reviews }}条评价)</span>
              </div>
              
              <div class="text-sm font-medium" :class="distanceClass">
                {{ store.distance }}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="flex justify-center items-center gap-2 mt-10">
        <button 
          @click="currentPage = Math.max(1, currentPage - 1)"
          :disabled="currentPage === 1"
          class="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300"
          :class="currentPage === 1 ? disabledPaginationClass : paginationButtonClass"
        >
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <button 
          v-for="page in totalPages"
          :key="page"
          @click="currentPage = page"
          class="w-10 h-10 rounded-xl flex items-center justify-center font-medium transition-all duration-300"
          :class="currentPage === page ? activePaginationClass : paginationButtonClass"
        >
          {{ page }}
        </button>
        
        <button 
          @click="currentPage = Math.min(totalPages, currentPage + 1)"
          :disabled="currentPage === totalPages"
          class="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300"
          :class="currentPage === totalPages ? disabledPaginationClass : paginationButtonClass"
        >
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      
      <div class="mt-16 text-center scroll-reveal">
        <div class="glass-strong rounded-3xl p-8 relative overflow-hidden inline-block">
          <div class="absolute inset-0 bg-gradient-to-r from-neon-blue/5 to-neon-purple/5"></div>
          <div class="relative z-10">
            <p class="text-sm mb-4" :class="ctaSubtitleClass">想要了解更多？</p>
            <h3 class="text-2xl font-bold mb-6" :class="ctaTitleClass">
              查看全部 <span class="text-gradient">{{ totalStores }}+</span> 家门店
            </h3>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <button class="px-8 py-4 rounded-xl neon-button font-bold hover-lift">
                查看完整地图
              </button>
              <button class="px-8 py-4 rounded-xl neon-button-outline font-medium hover-lift">
                预约到店体验
              </button>
            </div>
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

const searchQuery = ref('')
const selectedProvince = ref('')
const currentPage = ref(1)
const itemsPerPage = 6

const stores = ref([
  { id: 1, name: 'FUTURE 北京朝阳体验中心', type: '体验中心', province: '北京市', city: '北京市', address: '朝阳区建国路88号SOHO现代城A座1层', phone: '400-888-0001', businessHours: '10:00 - 22:00', services: ['试驾体验', '车辆展示', '配件选购', '充电服务'], rating: 4.9, reviews: 1256, distance: '约2.3km' },
  { id: 2, name: 'FUTURE 上海浦东服务中心', type: '服务中心', province: '上海市', city: '上海市', address: '浦东新区张江高科技园区科苑路88号', phone: '400-888-0002', businessHours: '09:00 - 21:00', services: ['售后维修', '保养服务', '道路救援', '二手车'], rating: 4.8, reviews: 892, distance: '约5.1km' },
  { id: 3, name: 'FUTURE 深圳南山体验中心', type: '体验中心', province: '广东省', city: '深圳市', address: '南山区科技园南区高新技术园A栋', phone: '400-888-0003', businessHours: '10:00 - 22:00', services: ['试驾体验', '车辆展示', '金融咨询', '预约试驾'], rating: 4.9, reviews: 1567, distance: '约1.8km' },
  { id: 4, name: 'FUTURE 广州天河服务中心', type: '服务中心', province: '广东省', city: '广州市', address: '天河区珠江新城华夏路30号', phone: '400-888-0004', businessHours: '09:00 - 21:00', services: ['售后维修', '保养服务', '充电服务', '道路救援'], rating: 4.7, reviews: 645, distance: '约3.6km' },
  { id: 5, name: 'FUTURE 杭州西湖体验中心', type: '体验中心', province: '浙江省', city: '杭州市', address: '西湖区文三路90号东部软件园', phone: '400-888-0005', businessHours: '10:00 - 22:00', services: ['试驾体验', '车辆展示', '配件选购'], rating: 4.8, reviews: 723, distance: '约4.2km' },
  { id: 6, name: 'FUTURE 成都高新服务中心', type: '服务中心', province: '四川省', city: '成都市', address: '高新区天府大道北段1700号', phone: '400-888-0006', businessHours: '09:00 - 21:00', services: ['售后维修', '保养服务', '二手车'], rating: 4.6, reviews: 534, distance: '约6.8km' },
  { id: 7, name: 'FUTURE 武汉光谷体验中心', type: '体验中心', province: '湖北省', city: '武汉市', address: '东湖高新技术开发区关山大道1号', phone: '400-888-0007', businessHours: '10:00 - 22:00', services: ['试驾体验', '车辆展示', '金融咨询'], rating: 4.9, reviews: 412, distance: '约2.9km' },
  { id: 8, name: 'FUTURE 南京江宁服务中心', type: '服务中心', province: '江苏省', city: '南京市', address: '江宁经济技术开发区将军大道', phone: '400-888-0008', businessHours: '09:00 - 21:00', services: ['售后维修', '保养服务', '道路救援'], rating: 4.7, reviews: 389, distance: '约7.3km' },
  { id: 9, name: 'FUTURE 重庆渝北体验中心', type: '体验中心', province: '重庆市', city: '重庆市', address: '渝北区龙溪街道龙华大道999号', phone: '400-888-0009', businessHours: '10:00 - 22:00', services: ['试驾体验', '车辆展示', '充电服务'], rating: 4.8, reviews: 298, distance: '约5.5km' },
])

const provinces = computed(() => {
  const unique = [...new Set(stores.value.map(s => s.province))]
  return unique.sort()
})

const totalStores = computed(() => stores.value.length)

const filteredStores = computed(() => {
  let result = stores.value
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(store => 
      store.name.toLowerCase().includes(query) ||
      store.city.toLowerCase().includes(query) ||
      store.address.toLowerCase().includes(query)
    )
  }
  
  if (selectedProvince.value) {
    result = result.filter(store => store.province === selectedProvince.value)
  }
  
  return result
})

const totalPages = computed(() => {
  return Math.ceil(filteredStores.value.length / itemsPerPage) || 1
})

const paginatedStores = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredStores.value.slice(start, end)
})

const getStoreTypeIcon = (type) => {
  return type === '体验中心' ? '🏢' : '🔧'
}

const searchStores = () => {
  currentPage.value = 1
}

const filterByProvince = () => {
  currentPage.value = 1
}

const clearFilters = () => {
  searchQuery.value = ''
  selectedProvince.value = ''
  currentPage.value = 1
}

const selectStore = (store) => {
  console.log('Selected store:', store)
}

const sectionClass = computed(() => isDark.value ? 'bg-dark-bg' : 'bg-light-bg')

const bgDecorClass = computed(() => isDark.value ? 'opacity-50' : 'opacity-30')

const badgeClass = computed(() => isDark.value 
  ? 'glass-light border border-neon-purple/20' 
  : 'bg-white/60 backdrop-blur-sm border border-neon-purple/20')

const badgeTextClass = computed(() => isDark.value ? 'text-neon-purple' : 'text-neon-purple-dark')

const titleClass = computed(() => isDark.value ? 'text-white' : 'text-light-text')

const subtitleClass = computed(() => isDark.value ? 'text-gray-400' : 'text-light-text-secondary')

const inputClass = computed(() => isDark.value
  ? 'bg-dark-layer-2 border border-dark-border text-white placeholder-gray-500'
  : 'bg-white border border-light-border text-light-text placeholder-gray-400')

const selectClass = computed(() => isDark.value
  ? 'bg-dark-layer-2 border border-dark-border text-white'
  : 'bg-white border border-light-border text-light-text')

const resultCountClass = computed(() => isDark.value ? 'text-gray-400' : 'text-light-text-secondary')

const clearButtonClass = computed(() => isDark.value
  ? 'text-neon-blue hover:text-neon-blue-light'
  : 'text-neon-blue-dark hover:text-neon-blue')

const storeCardClass = computed(() => ({
  'border': true,
  'border-dark-border': isDark.value,
  'border-light-border': !isDark.value,
}))

const storeIconClass = computed(() => isDark.value ? 'bg-neon-blue/10' : 'bg-neon-blue/15')

const storeNameClass = computed(() => isDark.value ? 'text-white' : 'text-light-text')

const storeBadgeClass = computed(() => isDark.value ? 'glass-light text-gray-300' : 'bg-light-layer-2 text-light-text-secondary')

const arrowClass = computed(() => isDark.value ? 'bg-neon-blue/20 text-neon-blue' : 'bg-neon-blue/15 text-neon-blue-dark')

const storeInfoClass = computed(() => isDark.value ? 'text-gray-400' : 'text-light-text-secondary')

const serviceTagClass = computed(() => isDark.value
  ? 'glass-light text-neon-blue text-xs'
  : 'bg-neon-blue/10 text-neon-blue-dark')

const dividerClass = computed(() => isDark.value ? 'border-dark-border' : 'border-light-border')

const ratingClass = computed(() => isDark.value ? 'text-white font-medium' : 'text-light-text font-medium')

const distanceClass = computed(() => isDark.value ? 'text-neon-blue' : 'text-neon-blue-dark')

const paginationButtonClass = computed(() => isDark.value
  ? 'glass-light text-gray-400 hover:border-neon-blue/50 hover:text-neon-blue'
  : 'bg-light-layer-2 text-light-text-secondary hover:border-neon-blue/50 hover:text-neon-blue')

const activePaginationClass = computed(() => [
  'bg-gradient-to-br',
  'from-neon-blue',
  'to-neon-purple',
  'text-dark-bg',
  'shadow-lg',
  'shadow-neon-blue/30'
])

const disabledPaginationClass = computed(() => isDark.value
  ? 'glass-light text-gray-600 cursor-not-allowed'
  : 'bg-light-layer-3 text-gray-400 cursor-not-allowed')

const ctaSubtitleClass = computed(() => isDark.value ? 'text-gray-400' : 'text-light-text-secondary')

const ctaTitleClass = computed(() => isDark.value ? 'text-white' : 'text-light-text')
</script>

<style scoped>
</style>

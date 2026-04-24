import { ref, onMounted, onUnmounted } from 'vue'

const revealedElements = ref([])
const isInitialized = ref(false)

const initScrollReveal = () => {
  if (isInitialized.value) return
  
  isInitialized.value = true
  
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px',
    threshold: 0.1
  }
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed')
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)
  
  const selectors = [
    '.scroll-reveal',
    '.scroll-reveal-up',
    '.scroll-reveal-left',
    '.scroll-reveal-right',
    '.scroll-reveal-scale'
  ]
  
  selectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      observer.observe(el)
      revealedElements.value.push(el)
    })
  })
}

const reinitScrollReveal = () => {
  isInitialized.value = false
  revealedElements.value = []
  initScrollReveal()
}

export function useScrollReveal() {
  return {
    initScrollReveal,
    reinitScrollReveal,
    revealedElements
  }
}

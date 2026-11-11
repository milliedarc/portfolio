import type { Directive } from 'vue'

const stops = new WeakMap<HTMLElement, () => void>()

/**
 * `v-reveal` fades an element up the first time it scrolls into view.
 * Pass a delay in ms (`v-reveal="i * 80"`) to stagger a list.
 *
 * The server renders everything visible, so the page still works without JS. On mount,
 * only elements below the fold are hidden; anything already on screen is left alone
 * so it never flickers.
 */
const reveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, { value: delay = 0 }) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight) return

    el.style.setProperty('--reveal-delay', `${delay}ms`)
    el.dataset.reveal = 'pending'

    function onIntersect([entry]: IntersectionObserverEntry[]) {
      if (!entry?.isIntersecting) return
      el.dataset.reveal = 'shown'
      stop()
    }

    const { stop } = useIntersectionObserver(el, onIntersect, {
      rootMargin: '0px 0px -10% 0px'
    })
    stops.set(el, stop)
  },
  unmounted(el) {
    stops.get(el)?.()
    stops.delete(el)
  }
}

export default defineNuxtPlugin(function setupReveal(nuxtApp) {
  nuxtApp.vueApp.directive('reveal', reveal)
})

import type { RouterConfig } from '@nuxt/schema'
import type { RouteLocationNormalized } from 'vue-router'
import { START_LOCATION } from 'vue-router'

/**
 * Same as Nuxt's default scroll behaviour, except that page changes jump to their position
 * with `behavior: 'instant'`. The global `scroll-behavior: smooth` (main.css) would otherwise
 * animate the reset, so opening a project from part-way down the home page showed the new page
 * mid-scroll and then glided it to the top. Same-page #anchor links stay smooth.
 */
export default <RouterConfig>{
  scrollBehavior(to, from, savedPosition) {
    // In-page anchor links: let the CSS smooth scroll do its thing
    if (to.path.replace(/\/$/, '') === from.path.replace(/\/$/, '')) {
      if (to.hash) return { el: to.hash, top: hashMarginTop(to.hash) }
      if (from.hash) return savedPosition ?? { left: 0, top: 0 }
      return false
    }

    if (from === START_LOCATION) return position(to, savedPosition)

    // Wait for the new page to render before moving, like Nuxt does
    const nuxtApp = useNuxtApp()
    const router = useRouter()
    return new Promise((resolve) => {
      nuxtApp.hooks.hookOnce('page:loading:end', () => {
        requestAnimationFrame(() => {
          resolve(
            router.currentRoute.value.fullPath === to.fullPath ? position(to, savedPosition) : false
          )
        })
      })
    })
  }
}

function position(
  to: RouteLocationNormalized,
  savedPosition: { left: number; top: number } | null
) {
  if (savedPosition) return { ...savedPosition, behavior: 'instant' as const }
  if (to.hash) return { el: to.hash, top: hashMarginTop(to.hash), behavior: 'instant' as const }
  return { left: 0, top: 0, behavior: 'instant' as const }
}

/** The sticky-header offset from `scroll-margin-top`, which Vue Router doesn't apply itself */
function hashMarginTop(hash: string) {
  const el = document.getElementById(decodeURIComponent(hash.slice(1)))
  if (!el) return 0
  return (
    (Number.parseFloat(getComputedStyle(el).scrollMarginTop) || 0) +
    (Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0)
  )
}

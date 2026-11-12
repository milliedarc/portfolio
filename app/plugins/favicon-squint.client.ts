const HAPPY_HREF = '/favicon-happy.svg'

/**
 * The favicon cat waits with its usual `< >` eyes while the tab is in the background,
 * and switches to a happy `> <` squint once the visitor comes back, staying that way
 * until they leave again. Browsers don't animate SVG favicons or let you hover them,
 * so this swaps the icon's href instead.
 */
export default defineNuxtPlugin(function setupFaviconSquint() {
  const visibility = useDocumentVisibility()

  watch(visibility, (state) => {
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]')
    if (!icon) return

    const defaultHref = icon.dataset.defaultHref ?? icon.getAttribute('href') ?? '/favicon.svg'
    icon.dataset.defaultHref = defaultHref

    icon.href = state === 'visible' ? HAPPY_HREF : defaultHref
  })
})

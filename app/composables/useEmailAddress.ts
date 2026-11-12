/**
 * My email address, joined in the browser once the page has mounted. The prerendered HTML and
 * the JS bundles never hold it whole, so scrapers that grep pages for addresses don't find it.
 * Empty during prerender and hydration, so server and client markup still match.
 */
export function useEmailAddress() {
  const { site } = useAppConfig()
  const mounted = useMounted()

  return computed(() => (mounted.value ? `${site.email.user}@${site.email.domain}` : ''))
}

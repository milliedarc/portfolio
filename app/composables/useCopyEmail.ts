/** Copies my email address and confirms with a toast. `copied` stays true for a moment after. */
export function useCopyEmail() {
  const { site } = useAppConfig()
  const toast = useToast()

  // legacy falls back to execCommand where the async Clipboard API isn't available
  const { copy, copied } = useClipboard({ legacy: true })

  async function copyEmail() {
    await copy(site.email)
    toast.add({ title: 'Email address copied', icon: 'i-lucide-check', color: 'success' })
  }

  return { copyEmail, copied }
}

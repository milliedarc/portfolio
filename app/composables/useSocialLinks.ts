export interface SocialLink {
  label: string
  icon: string
  /** Missing only for email before the page mounts (see useEmailAddress) */
  to?: string
  target?: '_blank'
}

/**
 * The ways to reach me, built from the site config. Returned by name rather than as one
 * list because each place shows a different subset, in its own order and style.
 */
export function useSocialLinks() {
  const { site } = useAppConfig()
  const address = useEmailAddress()

  const email = computed<SocialLink>(() => ({
    label: 'Email',
    icon: 'i-lucide-mail',
    to: address.value ? `mailto:${address.value}` : undefined
  }))
  const github: SocialLink = {
    label: 'GitHub',
    icon: 'i-simple-icons-github',
    to: site.github,
    target: '_blank'
  }
  const linkedin: SocialLink = {
    label: 'LinkedIn',
    icon: 'i-simple-icons-linkedin',
    to: site.linkedin,
    target: '_blank'
  }

  return { email, github, linkedin }
}

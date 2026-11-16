<script setup lang="ts">
const { site } = useAppConfig()
const { email, github, linkedin } = useSocialLinks()

const siteTitle = `${site.name} - Portfolio`

function formatTitle(title?: string) {
  return title && title !== siteTitle ? `${title} · ${siteTitle}` : siteTitle
}

useHead({
  titleTemplate: formatTitle
})

useSeoMeta({
  // Pages can be indexed, but their screenshots should stay out of image search (see robots.txt)
  robots: 'noimageindex',
  title: siteTitle,
  description: site.intro,
  ogTitle: siteTitle,
  ogDescription: site.intro,
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <UApp>
    <SiteHeader />

    <UMain>
      <NuxtPage />
    </UMain>

    <UFooter>
      <template #left>
        <div class="space-y-1 text-sm text-muted">
          <p>© {{ new Date().getFullYear() }} {{ site.name }} · Built with Nuxt &amp; Nuxt UI</p>
          <p class="text-xs text-dimmed">
            Screenshots are my own work and may not be reused without permission.
          </p>
        </div>
      </template>

      <template #right>
        <SocialButtons :links="[email, linkedin, github]" />
      </template>
    </UFooter>
  </UApp>
</template>

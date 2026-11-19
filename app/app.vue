<script setup lang="ts">
const { site } = useAppConfig()
const { email, github, linkedin } = useSocialLinks()

const route = useRoute()

// Sub-pages get a short suffix; the home page uses the full site.title on its own
const titleSuffix = `${site.name} - Portfolio`
const ogImage = `${site.url}/og-image.png`

function formatTitle(title?: string) {
  return title && title !== site.title ? `${title} · ${titleSuffix}` : site.title
}

useHead({
  titleTemplate: formatTitle
})

useSeoMeta({
  // Pages can be indexed, but their screenshots should stay out of image search (see robots.txt)
  robots: 'noimageindex',
  title: site.title,
  description: site.description,
  ogTitle: site.title,
  ogDescription: site.description,
  ogSiteName: site.name,
  ogType: 'website',
  ogUrl: () => `${site.url}${route.path}`,
  ogImage,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: `${site.firstName}, full-stack engineer`,
  twitterCard: 'summary_large_image',
  twitterImage: ogImage,
  twitterImageAlt: `${site.firstName}, full-stack engineer`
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

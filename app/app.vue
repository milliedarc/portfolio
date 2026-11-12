<script setup lang="ts">
const { site } = useAppConfig()
const { email, github, linkedin } = useSocialLinks()

function formatTitle(title?: string) {
  return title && title !== site.name ? `${title} · ${site.name}` : site.name
}

useHead({
  titleTemplate: formatTitle
})

useSeoMeta({
  // Pages can be indexed, but their screenshots should stay out of image search (see robots.txt)
  robots: 'noimageindex',
  title: site.name,
  description: site.intro,
  ogTitle: site.name,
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
        <p class="text-sm text-muted">
          © {{ new Date().getFullYear() }} {{ site.name }} · Built with Nuxt &amp; Nuxt UI
        </p>
      </template>

      <template #right>
        <SocialButtons :links="[email, linkedin, github]" />
      </template>
    </UFooter>
  </UApp>
</template>

<script setup lang="ts">
const { site } = useAppConfig()

function formatTitle(title?: string) {
  return title && title !== site.name ? `${title} · ${site.name}` : site.name
}

useHead({
  titleTemplate: formatTitle
})

useSeoMeta({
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
        <UButton
          :to="`mailto:${site.email}`"
          icon="i-lucide-mail"
          aria-label="Email"
          color="neutral"
          variant="ghost"
        />
        <UButton
          :to="site.linkedin"
          target="_blank"
          icon="i-simple-icons-linkedin"
          aria-label="LinkedIn"
          color="neutral"
          variant="ghost"
        />
        <UButton
          :to="site.github"
          target="_blank"
          icon="i-simple-icons-github"
          aria-label="GitHub"
          color="neutral"
          variant="ghost"
        />
      </template>
    </UFooter>
  </UApp>
</template>

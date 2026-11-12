<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const { site } = useAppConfig()
const { github } = useSocialLinks()

// active: false because every /#anchor link counts as active on the home page
const items: NavigationMenuItem[] = siteSections.map((section) => ({
  label: section.navLabel,
  to: `/#${section.id}`,
  active: false
}))
</script>

<template>
  <UHeader :title="site.name" to="/">
    <template #title>
      <span class="group/cat flex items-center gap-2">
        <SiteLogo class="size-7 shrink-0" />
        {{ site.name }}
      </span>
    </template>

    <UNavigationMenu :items="items" variant="link" :highlight="false" />

    <template #right>
      <SiteCommandPalette />
      <UColorModeButton />
      <SocialButtons :links="[github]" />
    </template>

    <template #body>
      <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />
    </template>
  </UHeader>
</template>

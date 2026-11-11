<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const { site } = useAppConfig()

const items: NavigationMenuItem[] = [
  { label: 'Work', to: '/#work', active: false },
  { label: 'About', to: '/#about', active: false },
  { label: 'Experience', to: '/#experience', active: false },
  { label: 'Skills', to: '/#skills', active: false },
  { label: 'Contact', to: '/#contact', active: false }
]
</script>

<template>
  <UHeader :title="site.name" to="/">
    <template #title>
      <span class="flex items-center gap-2">
        <SiteLogo class="size-7 shrink-0" />
        {{ site.name }}
      </span>
    </template>

    <UNavigationMenu :items="items" variant="link" :highlight="false" />

    <template #right>
      <SiteCommandPalette />
      <UColorModeButton />
      <UButton
        :to="site.github"
        target="_blank"
        icon="i-simple-icons-github"
        aria-label="GitHub"
        color="neutral"
        variant="ghost"
      />
    </template>

    <template #body>
      <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />
    </template>
  </UHeader>
</template>

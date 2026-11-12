<script setup lang="ts">
import type { SocialLink } from '~/composables/useSocialLinks'

/** Icon-only buttons for the header and footer; the label becomes the accessible name */
const props = defineProps<{ links: SocialLink[] }>()
</script>

<template>
  <UButton
    v-for="link in props.links"
    :key="link.label"
    :to="link.to"
    :target="link.target"
    :icon="link.icon"
    :aria-label="link.label"
    color="neutral"
    variant="ghost"
  />
</template>

<script setup lang="ts">
import type { BadgeProps } from '@nuxt/ui'

const props = defineProps<{
  stack: string[]
  size?: BadgeProps['size']
}>()
</script>

<template>
  <ul
    class="flex flex-wrap"
    :class="props.size === 'sm' ? 'gap-1.5' : 'gap-2'"
    aria-label="Tech stack"
  >
    <li v-for="tech in props.stack" :key="tech">
      <UBadge :label="tech" color="neutral" variant="outline" :size="props.size" />
    </li>
  </ul>
</template>

<script setup lang="ts">
const props = defineProps<{ award: string }>()

// Medal-coloured awards get a metallic finish; anything else uses the brand colour
const isSilver = computed(() => /\bsilver\b/i.test(props.award))
</script>

<template>
  <UBadge
    :label="props.award"
    icon="i-lucide-award"
    :color="isSilver ? 'neutral' : 'primary'"
    variant="subtle"
    size="sm"
    :class="
      isSilver &&
      'bg-linear-to-b from-neutral-100 to-neutral-300 text-neutral-700 ring-neutral-400/70 dark:from-neutral-500 dark:to-neutral-700 dark:text-neutral-50 dark:ring-neutral-400/60'
    "
  />
</template>

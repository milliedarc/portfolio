<script setup lang="ts">
const props = defineProps<{ award: string }>()

// DMA awards borrow the DMA artwork's colours (stone, navy, and trophy red); other medal-coloured
// awards get a metallic finish, and anything else uses the brand colour
const isDma = computed(() => /\bDMA\b/.test(props.award))
const isSilver = computed(() => /\bsilver\b/i.test(props.award))

const styleClass = computed(() => {
  if (isDma.value) {
    return 'bg-[#e1e0d7] text-[#000629] ring-[#000629]/25 dark:bg-[#000629] dark:text-[#e1e0d7] dark:ring-[#e1e0d7]/25'
  }
  if (isSilver.value) {
    return 'bg-linear-to-b from-neutral-100 to-neutral-300 text-neutral-700 ring-neutral-400/70 dark:from-neutral-500 dark:to-neutral-700 dark:text-neutral-50 dark:ring-neutral-400/60'
  }
  return undefined
})
</script>

<template>
  <UBadge
    :label="props.award"
    icon="i-lucide-award"
    :color="isDma || isSilver ? 'neutral' : 'primary'"
    variant="subtle"
    size="sm"
    :class="styleClass"
    :ui="isDma ? { leadingIcon: 'text-[#d0021b] dark:text-[#ff3b4f]' } : undefined"
  />
</template>

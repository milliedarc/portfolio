<script setup lang="ts">
const props = defineProps<{ award: string }>()
</script>

<template>
  <UBadge :label="props.award" icon="i-lucide-award" color="primary" variant="subtle" size="sm" />
</template>

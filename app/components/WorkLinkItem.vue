<script setup lang="ts">
/** A piece of work as a compact link: a cover thumbnail (or icon), its title, and a label */
export interface WorkLinkItemProps {
  title: string
  to: string
  label: string
  image?: string
  icon?: string
  external?: boolean
}

const props = defineProps<WorkLinkItemProps>()
</script>

<template>
  <NuxtLink
    :to="props.to"
    :target="props.external ? '_blank' : undefined"
    class="group flex items-center gap-3 rounded-md p-2 transition-colors hover:bg-elevated focus-visible:outline-2 focus-visible:outline-primary"
  >
    <NuxtImg
      v-if="props.image"
      :src="props.image"
      alt=""
      width="64"
      height="40"
      format="webp"
      class="h-10 w-16 shrink-0 rounded border border-default object-cover object-top"
    />
    <span
      v-else
      class="grid h-10 w-16 shrink-0 place-items-center rounded border border-default bg-primary/10"
    >
      <UIcon :name="props.icon ?? 'i-lucide-globe'" class="size-5 text-primary" />
    </span>
    <span class="min-w-0">
      <span class="block truncate text-sm font-medium text-highlighted group-hover:text-primary">
        {{ props.title }}
      </span>
      <span class="block text-xs text-muted">
        {{ props.label }}
      </span>
    </span>
  </NuxtLink>
</template>

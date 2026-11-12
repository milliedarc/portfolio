<script setup lang="ts">
import type { BadgeProps } from '@nuxt/ui'

const props = defineProps<{
  stack: ProjectStack
  size?: BadgeProps['size']
  /** Label each group by purpose; otherwise one compact row of badges, for cards */
  grouped?: boolean
}>()

const groups = computed(() => stackGroups(props.stack))
const flat = computed(() => flattenStack(props.stack))
</script>

<template>
  <dl
    v-if="props.grouped"
    class="grid gap-x-6 gap-y-3 sm:grid-cols-[auto_1fr]"
    aria-label="Tech stack"
  >
    <div
      v-for="group in groups"
      :key="group.category"
      class="grid gap-1.5 sm:col-span-2 sm:grid-cols-subgrid sm:items-center"
    >
      <dt class="flex items-center gap-1.5 text-sm font-medium text-muted">
        <UIcon :name="group.icon" class="size-4 text-primary" aria-hidden="true" />
        {{ group.label }}
      </dt>
      <dd>
        <ul class="flex flex-wrap gap-2">
          <li v-for="tech in group.items" :key="tech">
            <UBadge :label="tech" color="neutral" variant="outline" :size="props.size" />
          </li>
        </ul>
      </dd>
    </div>
  </dl>

  <ul
    v-else
    class="flex flex-wrap"
    :class="props.size === 'sm' ? 'gap-1.5' : 'gap-2'"
    aria-label="Tech stack"
  >
    <li v-for="tech in flat" :key="tech">
      <UBadge :label="tech" color="neutral" variant="outline" :size="props.size" />
    </li>
  </ul>
</template>

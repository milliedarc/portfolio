<script setup lang="ts">
import type { ProjectsCollectionItem } from '@nuxt/content'

const props = defineProps<{
  project: ProjectsCollectionItem
  featured?: boolean
  /** Spans a full grid row on large screens, using the featured side-by-side layout at normal size */
  wide?: boolean
}>()

const isFeatured = computed(() => props.featured ?? false)
/** Image beside the text on large screens */
const isHorizontal = computed(() => isFeatured.value || (props.wide ?? false))
</script>

<template>
  <NuxtLink
    :to="props.project.path"
    class="group grid overflow-hidden rounded-xl border border-default bg-elevated/40 transition-colors hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    :class="isHorizontal ? 'lg:grid-cols-5' : ''"
  >
    <div
      class="aspect-16/10 overflow-hidden border-b border-default bg-muted"
      :class="isHorizontal ? 'lg:col-span-3 lg:border-r lg:border-b-0' : ''"
    >
      <!-- decorative: the link text below already names the project -->
      <NuxtImg
        format="webp"
        :src="props.project.cover"
        alt=""
        width="1440"
        height="900"
        :sizes="
          isFeatured
            ? '100vw lg:760px'
            : props.wide
              ? '100vw md:50vw lg:760px'
              : '100vw md:50vw lg:600px'
        "
        :loading="isFeatured ? 'eager' : 'lazy'"
        :fetchpriority="isFeatured ? 'high' : 'auto'"
        class="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
      />
    </div>

    <div
      class="flex flex-col gap-3 p-5 sm:p-6"
      :class="isHorizontal ? 'lg:col-span-2 lg:justify-center lg:p-8' : ''"
    >
      <div class="flex flex-wrap gap-1.5">
        <UBadge
          :label="projectKindMeta[props.project.kind].label"
          :color="projectKindMeta[props.project.kind].color"
          variant="subtle"
          size="sm"
        />
        <UBadge
          v-if="props.project.award"
          :label="props.project.award"
          icon="i-lucide-award"
          color="primary"
          variant="subtle"
          size="sm"
        />
      </div>

      <h3 class="font-semibold text-highlighted" :class="isFeatured ? 'text-2xl' : 'text-xl'">
        {{ project.title }}
      </h3>

      <p class="text-muted">
        {{ project.tagline }}
      </p>

      <ul class="flex flex-wrap gap-1.5" aria-label="Tech stack">
        <li v-for="tech in project.stack" :key="tech">
          <UBadge :label="tech" color="neutral" variant="outline" size="sm" />
        </li>
      </ul>

      <span
        class="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-primary"
        :class="isHorizontal ? 'lg:mt-0' : ''"
      >
        See project
        <UIcon
          name="i-lucide-arrow-right"
          class="size-4 transition-transform group-hover:translate-x-0.5"
        />
      </span>
    </div>
  </NuxtLink>
</template>

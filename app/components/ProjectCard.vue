<script setup lang="ts">
import type { ProjectsCollectionItem } from '@nuxt/content'

defineProps<{
  project: ProjectsCollectionItem
  featured?: boolean
}>()
</script>

<template>
  <NuxtLink
    :to="project.path"
    class="group grid overflow-hidden rounded-xl border border-default bg-elevated/40 transition-colors hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    :class="featured ? 'lg:grid-cols-5' : ''"
  >
    <div
      class="aspect-[16/10] overflow-hidden border-b border-default bg-muted"
      :class="featured ? 'lg:col-span-3 lg:border-r lg:border-b-0' : ''"
    >
      <!-- decorative: the link text below already names the project -->
      <NuxtImg
        format="webp"
        :src="project.cover"
        alt=""
        width="1440"
        height="900"
        :sizes="featured ? '100vw lg:760px' : '100vw md:50vw lg:600px'"
        :loading="featured ? 'eager' : 'lazy'"
        :fetchpriority="featured ? 'high' : 'auto'"
        class="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
      />
    </div>

    <div
      class="flex flex-col gap-3 p-5 sm:p-6"
      :class="featured ? 'lg:col-span-2 lg:justify-center lg:p-8' : ''"
    >
      <UBadge
        :label="project.kind === 'personal' ? 'Personal project' : 'Built at work'"
        :color="project.kind === 'personal' ? 'primary' : 'neutral'"
        variant="subtle"
        size="sm"
        class="self-start"
      />

      <h3
        class="font-semibold text-highlighted"
        :class="featured ? 'text-2xl' : 'text-xl'"
      >
        {{ project.title }}
      </h3>

      <p class="text-muted">
        {{ project.tagline }}
      </p>

      <ul
        class="flex flex-wrap gap-1.5"
        aria-label="Tech stack"
      >
        <li
          v-for="tech in project.stack"
          :key="tech"
        >
          <UBadge
            :label="tech"
            color="neutral"
            variant="outline"
            size="sm"
          />
        </li>
      </ul>

      <span
        class="inline-flex items-center gap-1 pt-2 text-sm font-medium text-primary"
        :class="featured ? '' : 'mt-auto'"
      >
        Read the case study
        <UIcon
          name="i-lucide-arrow-right"
          class="size-4 transition-transform group-hover:translate-x-0.5"
        />
      </span>
    </div>
  </NuxtLink>
</template>

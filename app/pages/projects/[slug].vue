<script setup lang="ts">
import type { ButtonProps } from '@nuxt/ui'

const route = useRoute()

function fetchProject() {
  return queryCollection('projects').path(route.path).first()
}

function fetchSurround() {
  return queryCollectionItemSurroundings('projects', route.path, { fields: ['tagline'] }).order(
    'order',
    'ASC'
  )
}

const { data: project } = await useAsyncData(route.path, fetchProject)

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

const { data: surround } = await useAsyncData(`${route.path}-surround`, fetchSurround)

const surroundLinks = computed(() =>
  (surround.value ?? []).map(
    (item) => item && { ...item, description: item.tagline as string | undefined }
  )
)

const links = computed(() => {
  const out: ButtonProps[] = []
  // Projects with an "Under the hood" section get a shortcut to it, so the backend
  // write-up is visible from the top of the page
  if (project.value?.body.toc?.links.some((link) => link.id === 'under-the-hood')) {
    out.push({
      label: 'Under the hood',
      to: '#under-the-hood',
      icon: 'i-lucide-database',
      color: 'neutral',
      variant: 'outline'
    })
  }
  if (project.value?.demo) {
    out.push({
      label: 'Live demo',
      to: project.value.demo,
      target: '_blank',
      icon: 'i-lucide-external-link'
    })
  }
  if (project.value?.repo) {
    out.push({
      label: 'Source on GitHub',
      to: project.value.repo,
      target: '_blank',
      icon: 'i-simple-icons-github',
      color: 'neutral',
      variant: 'subtle'
    })
  }
  return out
})

useSeoMeta({
  title: project.value.title,
  description: project.value.tagline,
  ogTitle: project.value.title,
  ogDescription: project.value.tagline,
  ogImage: project.value.cover
})
</script>

<template>
  <UContainer v-if="project">
    <UPage>
      <UPageHeader :title="project.title" :description="project.tagline" :links="links">
        <template #headline>
          <UButton
            to="/#work"
            icon="i-lucide-arrow-left"
            label="All projects"
            color="neutral"
            variant="link"
            class="-ms-2.5"
          />
          <span class="text-dimmed">·</span>
          <span>{{ projectKindMeta[project.kind].label }}</span>
          <UBadge
            v-if="project.award"
            :label="project.award"
            icon="i-lucide-award"
            color="primary"
            variant="subtle"
            size="sm"
            class="ms-1"
          />
        </template>

        <ul class="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
          <li v-for="tech in project.stack" :key="tech">
            <UBadge :label="tech" color="neutral" variant="outline" />
          </li>
        </ul>
      </UPageHeader>

      <UPageBody>
        <section aria-label="Screenshots" class="pb-8">
          <ScreenshotGallery :images="project.gallery" />
        </section>

        <div class="max-w-3xl">
          <ContentRenderer :value="project" />
        </div>

        <USeparator class="mt-16" />

        <UContentSurround :surround="surroundLinks" />
      </UPageBody>
    </UPage>
  </UContainer>
</template>

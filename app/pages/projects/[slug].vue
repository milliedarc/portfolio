<script setup lang="ts">
import type { ButtonProps } from '@nuxt/ui'

const route = useRoute()

const { data: project } = await useAsyncData(route.path, () =>
  queryCollection('projects').path(route.path).first()
)

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

const { data: surround } = await useAsyncData(`${route.path}-surround`, () =>
  queryCollectionItemSurroundings('projects', route.path, { fields: ['tagline'] })
    .order('order', 'ASC')
)

const surroundLinks = computed(() =>
  (surround.value ?? []).map(item => item && { ...item, description: item.tagline as string | undefined })
)

const links = computed(() => {
  const out: ButtonProps[] = []
  if (project.value?.demo) {
    out.push({ label: 'Live demo', to: project.value.demo, target: '_blank', icon: 'i-lucide-external-link' })
  }
  if (project.value?.repo) {
    out.push({ label: 'Source on GitHub', to: project.value.repo, target: '_blank', icon: 'i-simple-icons-github', color: 'neutral', variant: 'subtle' })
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
      <UPageHeader
        :title="project.title"
        :description="project.tagline"
        :links="links"
      >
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
          <span>{{ project.kind === 'personal' ? 'Personal project' : 'Built at work' }}</span>
        </template>

        <ul
          class="mt-6 flex flex-wrap gap-2"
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
            />
          </li>
        </ul>
      </UPageHeader>

      <UPageBody>
        <section
          aria-label="Screenshots"
          class="pb-8"
        >
          <ScreenshotGallery :images="project.gallery" />
        </section>

        <div class="mx-auto max-w-3xl">
          <ContentRenderer :value="project" />
        </div>

        <USeparator class="mt-16" />

        <UContentSurround :surround="surroundLinks" />
      </UPageBody>
    </UPage>
  </UContainer>
</template>

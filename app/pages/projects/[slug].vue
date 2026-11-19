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

provide(projectStackKey, project.value.stack)

const { site } = useAppConfig()
// Social crawlers need an absolute URL. Covers aren't 1200×630, so drop the generic size tags
const cover = `${site.url}${project.value.cover}`

useSeoMeta({
  title: project.value.title,
  description: project.value.tagline,
  ogTitle: project.value.title,
  ogDescription: project.value.tagline,
  ogImage: cover,
  ogImageWidth: null,
  ogImageHeight: null,
  ogImageAlt: `${project.value.title} screenshot`,
  twitterImage: cover,
  twitterImageAlt: `${project.value.title} screenshot`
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
          <AwardBadge v-if="project.award" :award="project.award" class="ms-1" />
        </template>

        <TechStack :stack="project.stack" class="mt-6" />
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

      <template v-if="project.body?.toc?.links?.length" #right>
        <UContentToc
          :links="project.body.toc.links"
          highlight
          :ui="{
            root: 'bg-elevated/80 lg:bg-[initial] lg:py-8',
            container:
              'border-solid lg:rounded-xl lg:border lg:border-default lg:bg-elevated/40 lg:p-5',
            // Indent matches the list's ms-2.5 so the title lines up with the progress line
            trigger: 'ms-2.5',
            linkText: 'whitespace-normal text-clip'
          }"
        />
      </template>
    </UPage>
  </UContainer>
</template>

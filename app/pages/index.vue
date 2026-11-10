<script setup lang="ts">
const { data: projects } = await useAsyncData('projects', () =>
  queryCollection('projects').order('order', 'ASC').all()
)

const featured = computed(() => projects.value?.[0])
const rest = computed(() => projects.value?.slice(1) ?? [])
</script>

<template>
  <div>
    <HeroSection />

    <UPageSection
      id="work"
      title="Selected work"
      description="One personal project and three tools I built for the agency I work at."
    >
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ProjectCard
          v-if="featured"
          :project="featured"
          featured
          class="md:col-span-2 lg:col-span-3"
        />
        <ProjectCard
          v-for="project in rest"
          :key="project.path"
          :project="project"
        />
      </div>
    </UPageSection>

    <SkillsSection />

    <ContactSection />
  </div>
</template>

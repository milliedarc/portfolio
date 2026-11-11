<script setup lang="ts">
function fetchProjects() {
  return queryCollection('projects').order('order', 'ASC').all()
}

const { data: projects } = await useAsyncData('projects', fetchProjects)

const featured = computed(() => projects.value?.[0])
const rest = computed(() => projects.value?.slice(1) ?? [])
</script>

<template>
  <div>
    <HeroSection />

    <UPageSection
      id="work"
      title="Selected work"
      description="Two personal projects and two platforms I designed and built at work."
    >
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ProjectCard
          v-if="featured"
          v-reveal
          :project="featured"
          featured
          class="md:col-span-2 lg:col-span-3"
        />
        <ProjectCard
          v-for="(project, i) in rest"
          :key="project.path"
          v-reveal="i * 80"
          :project="project"
        />
      </div>
    </UPageSection>

    <AboutSection />

    <ExperienceSection />

    <SkillsSection />

    <ContactSection />
  </div>
</template>

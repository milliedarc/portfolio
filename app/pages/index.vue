<script setup lang="ts">
const { data: projects } = await useProjects()

const featured = computed(() => projects.value?.[0])
const rest = computed(() => projects.value?.slice(1) ?? [])

/** On large screens (3 columns), a card left alone on the last row stretches across it */
function isWide(i: number) {
  const count = rest.value.length
  return count % 3 === 1 && i === count - 1
}
</script>

<template>
  <div>
    <HeroSection />

    <UPageSection
      id="work"
      title="Selected work"
      description="Two personal projects, plus two platforms and a campaign microsite I built at work."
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
          :wide="isWide(i)"
          :class="isWide(i) ? 'lg:col-span-3' : ''"
        />
      </div>
    </UPageSection>

    <AboutSection />

    <ExperienceSection />

    <SkillsSection />

    <ContactSection />
  </div>
</template>

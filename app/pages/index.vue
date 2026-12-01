<script setup lang="ts">
const { data: projects } = await useProjects()

/** Projects split by kind, in `projectKindOrder`, skipping kinds with none */
const groups = computed(() =>
  projectKindOrder
    .map((kind) => ({
      kind,
      ...projectKindMeta[kind],
      projects: projects.value?.filter((project) => project.kind === kind) ?? []
    }))
    .filter((group) => group.projects.length > 0)
)

/** The first project on the page gets the large featured card */
function isFeatured(groupIndex: number, i: number) {
  return groupIndex === 0 && i === 0
}

/**
 * On md+ (2 columns), each later group leads with a full-width card, and a card
 * left alone on a group's last row stretches across it
 */
function isWide(groupIndex: number, i: number) {
  if (isFeatured(groupIndex, i)) return false
  if (i === 0) return true
  const rest = groups.value[groupIndex]!.projects.length - 1
  return rest % 2 === 1 && i === rest
}
</script>

<template>
  <div>
    <HeroSection />

    <UPageSection
      id="work"
      title="Selected work"
      description="Two platforms and a campaign microsite I built at work, plus three personal projects."
    >
      <div class="space-y-14">
        <section
          v-for="(group, g) in groups"
          :key="group.kind"
          :aria-labelledby="`work-${group.kind}`"
        >
          <USeparator v-reveal class="mb-8">
            <h3
              :id="`work-${group.kind}`"
              class="flex items-center gap-2 text-lg font-semibold text-highlighted"
            >
              <UIcon :name="group.icon" class="size-5 text-primary" />
              {{ group.groupTitle }}
            </h3>
          </USeparator>

          <div class="grid gap-6 md:grid-cols-2">
            <ProjectCard
              v-for="(project, i) in group.projects"
              :key="project.path"
              v-reveal="i * 80"
              :project="project"
              :featured="isFeatured(g, i)"
              :wide="isWide(g, i)"
              :class="isFeatured(g, i) || isWide(g, i) ? 'md:col-span-2' : ''"
            />
          </div>
        </section>
      </div>
    </UPageSection>

    <AboutSection />

    <ExperienceSection />

    <SkillsSection />

    <ContactSection />
  </div>
</template>

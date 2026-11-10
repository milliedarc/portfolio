<script setup lang="ts">
const groups = [
  { title: 'Backend', icon: 'i-lucide-server', skills: ['PHP', 'Laravel', 'MariaDB', 'Pest'] },
  { title: 'Frontend', icon: 'i-lucide-layout-template', skills: ['Vue 3', 'Svelte 5', 'Inertia', 'TypeScript', 'Tailwind CSS', 'Nuxt UI', 'GSAP'] },
  { title: 'Tooling', icon: 'i-lucide-wrench', skills: ['Docker', 'Vite', 'Puppeteer', 'Git'] }
]
</script>

<template>
  <UPageSection
    id="skills"
    title="Skills"
    description="The tools I reach for most."
  >
    <UPageGrid>
      <UCard
        v-for="group in groups"
        :key="group.title"
        variant="subtle"
      >
        <div class="mb-4 flex items-center gap-2">
          <UIcon
            :name="group.icon"
            class="size-5 text-primary"
          />
          <h3 class="font-semibold text-highlighted">
            {{ group.title }}
          </h3>
        </div>
        <ul class="flex flex-wrap gap-2">
          <li
            v-for="skill in group.skills"
            :key="skill"
          >
            <UBadge
              :label="skill"
              color="neutral"
              variant="soft"
              size="lg"
            />
          </li>
        </ul>
      </UCard>
    </UPageGrid>
  </UPageSection>
</template>

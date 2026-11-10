<script setup lang="ts">
interface SkillGroup {
  title: string
  icon: string
  skills: string[]
}

const groups: SkillGroup[] = [
  {
    title: 'Frontend',
    icon: 'i-lucide-layout-template',
    skills: [
      'TypeScript',
      'Vue.js',
      'Svelte',
      'Inertia.js',
      'Tailwind CSS',
      'Nuxt UI',
      'PrimeVue',
      'Chart.js',
      'GSAP',
      'Figma to code'
    ]
  },
  {
    title: 'Backend',
    icon: 'i-lucide-server',
    skills: ['PHP', 'Laravel', 'REST APIs', 'Authentication & authorisation']
  },
  {
    title: 'Data',
    icon: 'i-lucide-database',
    skills: ['MariaDB', 'SQL', 'Database design', 'Data modelling']
  },
  {
    title: 'Testing & delivery',
    icon: 'i-lucide-flask-conical',
    skills: ['PHPUnit', 'Pest', 'Vitest', 'Git', 'CI/CD', 'Jenkins', 'Jira', 'Agile']
  },
  {
    title: 'Integrations',
    icon: 'i-lucide-plug',
    skills: ['Microsoft Entra ID', 'OAuth 2.0', 'Firebase', 'Mailgun', 'Spotify API']
  },
  {
    title: 'AI',
    icon: 'i-lucide-sparkles',
    skills: [
      'LLM integration',
      'AI-powered development',
      'Claude Code',
      'OpenCode',
      'Prompt engineering'
    ]
  }
]
</script>

<template>
  <UPageSection id="skills" title="Skills" description="The tools I reach for most.">
    <UPageGrid>
      <UCard v-for="(group, i) in groups" :key="group.title" v-reveal="i * 80" variant="subtle">
        <div class="mb-4 flex items-center gap-2">
          <UIcon :name="group.icon" class="size-5 text-primary" />
          <h3 class="font-semibold text-highlighted">
            {{ group.title }}
          </h3>
        </div>
        <ul class="flex flex-wrap gap-2">
          <li v-for="skill in group.skills" :key="skill">
            <UBadge :label="skill" color="neutral" variant="soft" size="lg" />
          </li>
        </ul>
      </UCard>
    </UPageGrid>
  </UPageSection>
</template>

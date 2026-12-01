<script setup lang="ts">
import type { WorkLinkItemProps } from '~/components/WorkLinkItem.vue'

/** Project pages by slug, plus this website */
type WorkId =
  | 'vinyl-shelf'
  | 'word-guesser'
  | 'job-tracker'
  | 'proofsite'
  | 'lner-perks'
  | 'pets-for-vets'
  | 'portfolio'

interface Skill {
  name: string
  usedIn?: WorkId[]
}

interface SkillGroup {
  title: string
  icon: string
  skills: Skill[]
}

/** Something a skill links to in its popover */
interface WorkLink extends WorkLinkItemProps {
  id: WorkId
}

/** The Laravel + Inertia apps */
const main: WorkId[] = ['vinyl-shelf', 'word-guesser', 'job-tracker', 'proofsite']
const everything: WorkId[] = [...main, 'lner-perks', 'portfolio']
/** Vue on a Go API, so it shares the frontend and data skills but not Laravel */
const petsForVets: WorkId = 'pets-for-vets'
/** Shipped as Docker images through GitLab CI */
const containerised: WorkId[] = ['word-guesser', 'job-tracker', 'proofsite', 'lner-perks']

const groups: SkillGroup[] = [
  {
    title: 'Frontend',
    icon: 'i-lucide-layout-template',
    skills: [
      { name: 'TypeScript', usedIn: [...everything, petsForVets] },
      { name: 'Vue.js', usedIn: [...main, petsForVets, 'portfolio'] },
      { name: 'Nuxt', usedIn: ['portfolio'] },
      { name: 'Svelte & SvelteKit', usedIn: ['lner-perks'] },
      { name: 'Inertia.js', usedIn: main },
      { name: 'Tailwind CSS', usedIn: everything },
      { name: 'Nuxt UI', usedIn: ['job-tracker', 'portfolio'] },
      { name: 'PrimeVue', usedIn: [petsForVets] },
      { name: 'Vite', usedIn: [...everything, petsForVets] },
      { name: 'Chart.js', usedIn: ['job-tracker'] },
      { name: 'GSAP', usedIn: ['vinyl-shelf'] },
      { name: 'Figma to code', usedIn: ['lner-perks'] }
    ]
  },
  {
    title: 'Backend',
    icon: 'i-lucide-server',
    skills: [
      { name: 'PHP', usedIn: main },
      { name: 'Laravel', usedIn: main },
      { name: 'REST APIs', usedIn: ['lner-perks', petsForVets] },
      { name: 'Queues & jobs', usedIn: ['vinyl-shelf', 'proofsite'] },
      { name: 'Spatie Permission', usedIn: ['proofsite'] },
      { name: 'WordPress' },
      { name: 'Authentication & authorisation', usedIn: [...main, petsForVets] }
    ]
  },
  {
    title: 'Data',
    icon: 'i-lucide-database',
    skills: [
      { name: 'MariaDB', usedIn: main },
      { name: 'SQL', usedIn: [...main, petsForVets] },
      { name: 'Database design & modelling', usedIn: [...main, petsForVets] }
    ]
  },
  {
    title: 'Testing & delivery',
    icon: 'i-lucide-flask-conical',
    skills: [
      { name: 'PHPUnit', usedIn: ['job-tracker', 'proofsite', 'vinyl-shelf'] },
      { name: 'Pest', usedIn: ['word-guesser'] },
      { name: 'Vitest', usedIn: ['vinyl-shelf', 'word-guesser', 'proofsite'] },
      { name: 'Linting & formatting (ESLint, Prettier, Pint)', usedIn: everything },
      { name: 'Git', usedIn: everything },
      { name: 'CI/CD', usedIn: containerised },
      { name: 'Docker', usedIn: containerised },
      { name: 'GitLab CI', usedIn: containerised },
      { name: 'Jenkins', usedIn: ['job-tracker', 'word-guesser', 'proofsite', 'lner-perks'] },
      { name: 'Agile & Jira', usedIn: ['proofsite', 'job-tracker', 'word-guesser', 'lner-perks'] }
    ]
  },
  {
    title: 'Integrations',
    icon: 'i-lucide-plug',
    skills: [
      { name: 'Microsoft Entra ID', usedIn: ['job-tracker', 'proofsite', 'word-guesser'] },
      { name: 'OAuth 2.0', usedIn: main },
      { name: 'Firebase', usedIn: ['word-guesser'] },
      { name: 'Jira API', usedIn: ['word-guesser'] },
      { name: 'Mailgun', usedIn: ['proofsite'] },
      { name: 'Spotify API', usedIn: ['vinyl-shelf'] },
      { name: 'Pardot' }
    ]
  },
  {
    title: 'AI',
    icon: 'i-lucide-sparkles',
    skills: [
      { name: 'LLM integration', usedIn: ['word-guesser', 'proofsite'] },
      { name: 'Azure OpenAI', usedIn: ['word-guesser', 'proofsite'] },
      { name: 'Laravel AI SDK', usedIn: ['word-guesser'] },
      { name: 'Claude Code' },
      { name: 'OpenCode' },
      { name: 'Laravel Boost', usedIn: main },
      { name: 'Agent skills', usedIn: main }
    ]
  }
]

const { site } = useAppConfig()
const { data: projects } = await useProjects()

/** This site has no project page, so it links to its public source */
const portfolio: WorkLink = {
  id: 'portfolio',
  title: 'This website',
  to: `${site.github}/portfolio`,
  label: 'Source on GitHub',
  icon: 'i-lucide-globe',
  external: true
}

/** Every linkable piece of work, in the same order as the work grid, with this site last */
const work = computed<WorkLink[]>(function toLinks() {
  const pages = (projects.value ?? []).map((project) => ({
    id: project.stem.split('/').pop() as WorkId,
    title: project.title,
    to: project.path,
    label: projectLabel(project),
    image: project.cover
  }))
  return [...pages, portfolio]
})

function workFor(skill: Skill) {
  const ids = skill.usedIn ?? []
  return work.value.filter((item) => ids.includes(item.id))
}
</script>

<template>
  <UPageSection
    id="skills"
    title="Skills"
    description="The tools I reach for most. The folder count shows how many of my projects use each one — click it to see which."
  >
    <UPageGrid>
      <UCard v-for="(group, i) in groups" :key="group.title" v-reveal="i * 80" variant="subtle">
        <div class="mb-4 flex items-center gap-2">
          <UIcon :name="group.icon" class="size-5 text-primary" />
          <h3 class="font-semibold text-highlighted">
            {{ group.title }}
          </h3>
        </div>
        <ul class="flex flex-wrap gap-2">
          <li v-for="skill in group.skills" :key="skill.name">
            <UPopover v-if="workFor(skill).length" :content="{ side: 'top', sideOffset: 6 }" arrow>
              <UButton
                :label="skill.name"
                :aria-label="`${skill.name}: used in ${workFor(skill).length} of my projects`"
                color="neutral"
                variant="soft"
                size="md"
                class="gap-1.5 rounded-md px-2 py-1 hover:text-primary data-[state=open]:bg-primary/15 data-[state=open]:text-primary"
              >
                <template #trailing>
                  <span
                    class="inline-flex h-4 items-center gap-0.5 rounded-full bg-primary/15 px-1.5 text-[0.625rem] font-semibold text-primary tabular-nums"
                    aria-hidden="true"
                  >
                    <UIcon name="i-lucide-folder" class="size-2.5" />
                    {{ workFor(skill).length }}
                  </span>
                </template>
              </UButton>

              <template #content="{ close }">
                <div class="w-64 p-2">
                  <p class="px-2 pt-1 pb-2 text-xs text-muted">Used in</p>
                  <ul class="flex flex-col gap-0.5">
                    <li v-for="item in workFor(skill)" :key="item.id">
                      <WorkLinkItem v-bind="item" @click="close" />
                    </li>
                  </ul>
                </div>
              </template>
            </UPopover>
            <UBadge v-else :label="skill.name" color="neutral" variant="soft" size="lg" />
          </li>
        </ul>
      </UCard>
    </UPageGrid>
  </UPageSection>
</template>

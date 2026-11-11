<script setup lang="ts">
/** Project pages by slug, plus this website */
type WorkId =
  'vinyl-shelf' | 'word-guesser' | 'job-tracker' | 'proofsite' | 'lner-perks' | 'portfolio'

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
interface WorkLink {
  id: WorkId
  title: string
  to: string
  label: string
  image?: string
  icon?: string
  external?: boolean
}

/** The Laravel + Inertia apps */
const main: WorkId[] = ['vinyl-shelf', 'word-guesser', 'job-tracker', 'proofsite']
const everything: WorkId[] = [...main, 'lner-perks', 'portfolio']
/** Shipped as Docker images through GitLab CI */
const containerised: WorkId[] = ['word-guesser', 'job-tracker', 'proofsite', 'lner-perks']

const groups: SkillGroup[] = [
  {
    title: 'Frontend',
    icon: 'i-lucide-layout-template',
    skills: [
      { name: 'TypeScript', usedIn: everything },
      { name: 'Vue.js', usedIn: [...main, 'portfolio'] },
      { name: 'Nuxt', usedIn: ['portfolio'] },
      { name: 'Svelte & SvelteKit', usedIn: ['lner-perks'] },
      { name: 'Inertia.js', usedIn: main },
      { name: 'Tailwind CSS', usedIn: everything },
      { name: 'Nuxt UI', usedIn: ['job-tracker', 'portfolio'] },
      { name: 'PrimeVue' },
      { name: 'Vite', usedIn: everything },
      { name: 'Chart.js', usedIn: ['job-tracker'] },
      { name: 'GSAP', usedIn: ['vinyl-shelf'] },
      { name: 'tsParticles', usedIn: ['lner-perks'] },
      { name: 'ffmpeg video encoding', usedIn: ['lner-perks'] },
      { name: 'Figma to code', usedIn: ['lner-perks'] }
    ]
  },
  {
    title: 'Backend',
    icon: 'i-lucide-server',
    skills: [
      { name: 'PHP', usedIn: main },
      { name: 'Laravel', usedIn: main },
      { name: 'REST APIs', usedIn: ['lner-perks'] },
      { name: 'Authentication & authorisation', usedIn: main }
    ]
  },
  {
    title: 'Data',
    icon: 'i-lucide-database',
    skills: [
      { name: 'MariaDB', usedIn: main },
      { name: 'SQL', usedIn: main },
      { name: 'Database design', usedIn: main },
      { name: 'Data modelling', usedIn: main }
    ]
  },
  {
    title: 'Testing & delivery',
    icon: 'i-lucide-flask-conical',
    skills: [
      { name: 'PHPUnit', usedIn: ['job-tracker', 'proofsite', 'vinyl-shelf'] },
      { name: 'Pest', usedIn: ['word-guesser'] },
      { name: 'Vitest', usedIn: ['vinyl-shelf', 'word-guesser', 'proofsite'] },
      { name: 'Git', usedIn: everything },
      { name: 'CI/CD', usedIn: containerised },
      { name: 'Docker', usedIn: containerised },
      { name: 'GitLab CI', usedIn: containerised },
      { name: 'Jenkins', usedIn: ['job-tracker', 'word-guesser', 'proofsite', 'lner-perks'] },
      { name: 'Jira', usedIn: ['proofsite', 'job-tracker', 'word-guesser', 'lner-perks'] },
      { name: 'Agile', usedIn: ['proofsite', 'job-tracker', 'word-guesser', 'lner-perks'] }
    ]
  },
  {
    title: 'Integrations',
    icon: 'i-lucide-plug',
    skills: [
      { name: 'Microsoft Entra ID', usedIn: ['job-tracker', 'proofsite', 'word-guesser'] },
      { name: 'OAuth 2.0', usedIn: main },
      { name: 'Firebase', usedIn: ['word-guesser'] },
      { name: 'Mailgun', usedIn: ['proofsite'] },
      { name: 'Spotify API', usedIn: ['vinyl-shelf'] }
    ]
  },
  {
    title: 'AI',
    icon: 'i-lucide-sparkles',
    skills: [
      { name: 'LLM integration', usedIn: ['word-guesser', 'proofsite'] },
      { name: 'AI-powered development' },
      { name: 'Claude Code' },
      { name: 'OpenCode' },
      { name: 'Prompt engineering' }
    ]
  }
]

const { data: projects } = await useProjects()

/** This site has no project page, so it links to its public source */
const portfolio: WorkLink = {
  id: 'portfolio',
  title: 'This website',
  to: 'https://github.com/milliedarc/portfolio',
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
    label: projectKindMeta[project.kind].label,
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
    description="The tools I reach for most. Numbered ones link to the projects that use them."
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
                    class="grid size-4 place-items-center rounded-full bg-primary/20 text-[0.625rem] font-semibold text-primary tabular-nums"
                    aria-hidden="true"
                  >
                    {{ workFor(skill).length }}
                  </span>
                </template>
              </UButton>

              <template #content="{ close }">
                <div class="w-64 p-2">
                  <p class="px-2 pt-1 pb-2 text-xs text-muted">Used in</p>
                  <ul class="flex flex-col gap-0.5">
                    <li v-for="item in workFor(skill)" :key="item.id">
                      <NuxtLink
                        :to="item.to"
                        :target="item.external ? '_blank' : undefined"
                        class="group flex items-center gap-3 rounded-md p-2 transition-colors hover:bg-elevated focus-visible:outline-2 focus-visible:outline-primary"
                        @click="close"
                      >
                        <NuxtImg
                          v-if="item.image"
                          :src="item.image"
                          alt=""
                          width="64"
                          height="40"
                          format="webp"
                          class="h-10 w-16 shrink-0 rounded border border-default object-cover object-top"
                        />
                        <span
                          v-else
                          class="grid h-10 w-16 shrink-0 place-items-center rounded border border-default bg-primary/10"
                        >
                          <UIcon
                            :name="item.icon ?? 'i-lucide-globe'"
                            class="size-5 text-primary"
                          />
                        </span>
                        <span class="min-w-0">
                          <span
                            class="block truncate text-sm font-medium text-highlighted group-hover:text-primary"
                          >
                            {{ item.title }}
                          </span>
                          <span class="block text-xs text-muted">
                            {{ item.label }}
                          </span>
                        </span>
                      </NuxtLink>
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

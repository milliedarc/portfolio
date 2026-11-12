<script setup lang="ts">
interface Fact {
  label: string
  value: string
  icon: string
}

const { site } = useAppConfig()

const facts: Fact[] = [
  { label: 'Based in', value: site.location, icon: 'i-lucide-map-pin' },
  { label: 'Working at', value: 'Havas CX helia', icon: 'i-lucide-briefcase' },
  { label: 'Main stack', value: 'TypeScript, Vue, PHP, and Laravel', icon: 'i-lucide-code' },
  {
    label: 'Learning next',
    value: 'Go for fast backend services and C# for game development',
    icon: 'i-lucide-sprout'
  },
  {
    label: 'Off the clock',
    value: 'Piano, guitar, singing, acting, playing videogames',
    icon: 'i-lucide-headphones'
  },
  { label: 'Favourite animal', value: 'Cats (I have three)', icon: 'i-lucide-cat' }
]
</script>

<template>
  <UPageSection id="about" title="About me">
    <div class="grid gap-8 lg:grid-cols-5 lg:gap-12">
      <div v-reveal class="space-y-4 text-lg text-muted lg:col-span-3">
        <p>
          I'm a self-taught full-stack engineer, passionate about tech, science, art, and animal
          welfare. I enjoy finding practical solutions that make people's lives easier, whether
          that's family, a client's customers, or colleagues using a tool every day.
        </p>
        <p>
          Most of my side projects start with something in my own life that I want to work better.
          As a music lover, I missed flicking through real records, so I built
          <NuxtLink to="/projects/vinyl-shelf" class="link">Vinyl Shelf</NuxtLink>.
        </p>
        <p>
          I build with care, using types, tests, and clean structure, but I care just as much about
          how an app feels. I want people to enjoy using it, not just get through it.
        </p>
        <p>
          I'm also interested in how AI fits into development, from adding an AI assistant to
          <NuxtLink to="/projects/word-guesser" class="link">Word Guesser</NuxtLink>
          to working day to day with Claude Code.
        </p>
      </div>

      <UCard v-reveal="80" variant="subtle" class="self-start lg:col-span-2">
        <dl class="space-y-4">
          <div v-for="fact in facts" :key="fact.label" class="flex gap-3">
            <UIcon :name="fact.icon" class="mt-0.5 size-5 shrink-0 text-primary" />
            <div>
              <dt class="text-sm text-muted">{{ fact.label }}</dt>
              <dd class="font-medium text-highlighted">{{ fact.value }}</dd>
            </div>
          </div>
        </dl>
      </UCard>
    </div>
  </UPageSection>
</template>

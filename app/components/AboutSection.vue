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
          welfare. What I enjoy most is finding practical solutions that make people's lives easier
          and better, whether they're family members, a client's customers, or colleagues using a
          tool every day.
        </p>
        <p>
          Most of my side projects start the same way, with something in my own life that I want to
          work better. My
          <NuxtLink to="/projects/vinyl-shelf" class="link">Vinyl Shelf</NuxtLink> project started
          for this reason — as a music lover, missing the feel of flicking through a real record
          made me want to replicate that experience.
        </p>
        <p>
          I try to build applications with a lot of care, with types, tests, proper file
          organisation, and linting (such as ESLint, Prettier, or Pint), following best code
          practices. However, I also want to give attention to how they feel to use. I want users to
          not only have a seamless experience but also have a sense of satisfaction while using
          them.
        </p>
        <p>
          I'm also interested in how AI fits into everyday development, from adding an LLM-powered
          helper to
          <NuxtLink to="/projects/word-guesser" class="link">Word Guesser</NuxtLink>
          to working with tools like Claude Code. I think AI is here to stay, so I value learning to
          work with it, and also see the value in building AI-powered applications to help enhance
          people's lives through tech.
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

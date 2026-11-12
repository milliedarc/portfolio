<script setup lang="ts">
import type { ButtonProps } from '@nuxt/ui'

const { site } = useAppConfig()
const { github, linkedin } = useSocialLinks()

const links: ButtonProps[] = [
  { label: 'See my work', to: '/#work', trailingIcon: 'i-lucide-arrow-down', size: 'xl' },
  ...[github, linkedin].map((link) => ({
    ...link,
    size: 'xl' as const,
    color: 'neutral' as const,
    variant: 'subtle' as const
  }))
]

// The intro is also the plain-text meta description, so bold the role here rather than in config.
// If the phrase is ever reworded out of the intro, the whole intro just renders unbolded.
const role = 'full-stack engineer'
const [beforeRole, afterRole] = site.intro.includes(role)
  ? site.intro.split(role, 2)
  : [site.intro, undefined]
</script>

<template>
  <div class="relative isolate overflow-hidden">
    <!-- soft burgundy glow, a nod to the album-tinted glow in Vinyl Shelf -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 -top-40 -z-10 mx-auto h-112 max-w-4xl rounded-full bg-primary/20 blur-3xl"
    />

    <UPageHero
      orientation="horizontal"
      :description="site.intro"
      :links="links"
      :ui="{
        container: 'lg:items-center',
        wrapper: 'order-last lg:order-first',
        title: 'motion-safe:animate-rise motion-safe:[animation-delay:80ms]',
        description: 'motion-safe:animate-rise motion-safe:[animation-delay:160ms]',
        links: 'motion-safe:animate-rise motion-safe:[animation-delay:240ms]'
      }"
    >
      <template #title>
        <TypewriterText :text="`Hi, I’m ${site.name.split(' ')[0]}.`" />
      </template>

      <template #description>
        {{ beforeRole
        }}<template v-if="afterRole !== undefined"
          ><strong class="font-semibold text-highlighted">{{ role }}</strong
          >{{ afterRole }}</template
        >
      </template>

      <figure
        class="mx-auto flex flex-col items-center gap-3 motion-safe:animate-rise motion-safe:[animation-delay:200ms]"
      >
        <!--
          Avataaars draws its circle off-centre (cx 132 in a 280 box), so shift right by 8/280
          to line the circle up with the caption.
        -->
        <img
          src="/images/avatar.svg"
          alt="My cartoon avatar: long dark brown hair, white-framed glasses, and a black hoodie"
          width="280"
          height="280"
          class="size-48 translate-x-[2.857%] sm:size-64 lg:size-72"
        />
        <figcaption class="text-sm text-muted">
          Made with the avatar customiser I built for
          <NuxtLink to="/projects/word-guesser" class="link">Word Guesser</NuxtLink>
        </figcaption>
      </figure>
    </UPageHero>
  </div>
</template>

<script setup lang="ts">
const { site } = useAppConfig()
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
      :headline="site.role"
      :title="`Hi, I'm ${site.name.split(' ')[0]}.`"
      :description="site.intro"
      :links="[
        { label: 'See my work', to: '/#work', trailingIcon: 'i-lucide-arrow-down', size: 'xl' },
        {
          label: 'GitHub',
          to: site.github,
          target: '_blank',
          icon: 'i-simple-icons-github',
          size: 'xl',
          color: 'neutral',
          variant: 'subtle'
        },
        {
          label: 'LinkedIn',
          to: site.linkedin,
          target: '_blank',
          icon: 'i-simple-icons-linkedin',
          size: 'xl',
          color: 'neutral',
          variant: 'subtle'
        }
      ]"
      :ui="{
        container: 'lg:items-center',
        wrapper: 'order-last lg:order-first',
        headline: 'motion-safe:animate-rise',
        title: 'motion-safe:animate-rise motion-safe:[animation-delay:80ms]',
        description: 'motion-safe:animate-rise motion-safe:[animation-delay:160ms]',
        links: 'motion-safe:animate-rise motion-safe:[animation-delay:240ms]'
      }"
    >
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
          <NuxtLink
            to="/projects/word-guesser"
            class="text-primary underline-offset-4 hover:underline"
            >Word Guesser</NuxtLink
          >
        </figcaption>
      </figure>
    </UPageHero>
  </div>
</template>

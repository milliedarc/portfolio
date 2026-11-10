<script setup lang="ts">
const { site } = useAppConfig()
</script>

<template>
  <div class="relative isolate overflow-hidden">
    <!-- soft violet glow, a nod to the album-tinted glow in Vinyl Shelf -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 -top-40 -z-10 mx-auto h-[28rem] max-w-3xl rounded-full bg-primary/20 blur-3xl"
    />

    <UPageHero
      :headline="site.role"
      :title="`Hi, I'm ${site.name.split(' ')[0]}.`"
      :description="site.intro"
      :links="[
        { label: 'See my work', to: '/#work', trailingIcon: 'i-lucide-arrow-down', size: 'xl' },
        { label: 'GitHub', to: site.github, target: '_blank', icon: 'i-simple-icons-github', size: 'xl', color: 'neutral', variant: 'subtle' },
        { label: 'Contact', to: '/#contact', icon: 'i-lucide-mail', size: 'xl', color: 'neutral', variant: 'ghost' }
      ]"
    />
  </div>
</template>

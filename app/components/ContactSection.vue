<script setup lang="ts">
const { site } = useAppConfig()
</script>

<template>
  <UPageSection id="contact">
    <UPageCTA
      title="Let's talk"
      description="Got a role, a project or just a question about something here? Email is the best way to reach me."
      variant="subtle"
      :links="[
        { label: site.email, to: `mailto:${site.email}`, icon: 'i-lucide-mail', size: 'xl' },
        { label: 'GitHub', to: site.github, target: '_blank', icon: 'i-simple-icons-github', size: 'xl', color: 'neutral', variant: 'outline' }
      ]"
    />
  </UPageSection>
</template>

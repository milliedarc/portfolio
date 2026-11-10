<script setup lang="ts">
const { site } = useAppConfig()
</script>

<template>
  <UPageSection id="contact">
    <UPageCTA
      title="Let's talk"
      :description="`Got a role, a project, or a question about something here? Email is the best way to reach me. I'm based in ${site.location}.`"
      variant="subtle"
      :links="[
        { label: site.email, to: `mailto:${site.email}`, icon: 'i-lucide-mail', size: 'xl' },
        {
          label: 'LinkedIn',
          to: site.linkedin,
          target: '_blank',
          icon: 'i-simple-icons-linkedin',
          size: 'xl',
          color: 'neutral',
          variant: 'outline'
        },
        {
          label: 'GitHub',
          to: site.github,
          target: '_blank',
          icon: 'i-simple-icons-github',
          size: 'xl',
          color: 'neutral',
          variant: 'outline'
        }
      ]"
    />
  </UPageSection>
</template>

<script setup lang="ts">
const { site } = useAppConfig()
const { email, github, linkedin } = useSocialLinks()
const { copyEmail, copied } = useCopyEmail()
</script>

<template>
  <UPageSection id="contact">
    <UPageCTA
      v-reveal
      title="Let’s talk"
      :description="`Got a role, a project, or a question about something here? Email is the best way to reach me. I'm based in ${site.location}.`"
      variant="subtle"
    >
      <template #links>
        <!-- One contact option: the main part opens mail, the attached icon copies the address.
             The address itself isn't shown, so it never sits on the page as visible text. -->
        <UFieldGroup size="xl">
          <UButton :label="email.label" :to="email.to" :icon="email.icon" variant="outline" />
          <UTooltip :text="copied ? 'Copied' : 'Copy email'">
            <UButton
              :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'"
              aria-label="Copy email address"
              variant="outline"
              @click="copyEmail"
            />
          </UTooltip>
        </UFieldGroup>

        <UButton
          v-for="link in [linkedin, github]"
          :key="link.to"
          v-bind="link"
          size="xl"
          color="neutral"
          variant="outline"
        />
      </template>
    </UPageCTA>
  </UPageSection>
</template>

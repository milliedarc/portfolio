<script setup lang="ts">
const { site } = useAppConfig()
const toast = useToast()

// legacy falls back to execCommand where the async Clipboard API isn't available
const { copy, copied } = useClipboard({ legacy: true })

async function copyEmail() {
  await copy(site.email)
  toast.add({ title: 'Email address copied', icon: 'i-lucide-check', color: 'success' })
}
</script>

<template>
  <UPageSection id="contact">
    <UPageCTA
      v-reveal
      title="Let's talk"
      :description="`Got a role, a project, or a question about something here? Email is the best way to reach me. I'm based in ${site.location}.`"
      variant="subtle"
    >
      <template #links>
        <!-- One contact option: the main part opens mail, the attached icon copies the address -->
        <UFieldGroup size="xl">
          <UButton
            :label="site.email"
            :to="`mailto:${site.email}`"
            icon="i-lucide-mail"
            variant="outline"
          />
          <UTooltip :text="copied ? 'Copied' : 'Copy email'">
            <UButton
              :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'"
              aria-label="Copy email address"
              variant="outline"
              class="cursor-pointer"
              @click="copyEmail"
            />
          </UTooltip>
        </UFieldGroup>

        <UButton
          label="LinkedIn"
          :to="site.linkedin"
          target="_blank"
          icon="i-simple-icons-linkedin"
          size="xl"
          color="neutral"
          variant="outline"
        />
        <UButton
          label="GitHub"
          :to="site.github"
          target="_blank"
          icon="i-simple-icons-github"
          size="xl"
          color="neutral"
          variant="outline"
        />
      </template>
    </UPageCTA>
  </UPageSection>
</template>

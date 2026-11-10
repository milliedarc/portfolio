<script setup lang="ts">
const highlights: string[] = [
  'Build and maintain full-stack web applications with Laravel/PHP, Vue.js/TypeScript, and relational databases.',
  'Own features end to end: requirements and planning, implementation, testing, code review, and deployment.',
  'Develop customer-facing digital platforms as well as internal tools that support business processes.',
  'Work with enterprise authentication, third-party integrations, and REST APIs across multiple environments.',
  'Write automated tests and contribute to CI/CD workflows with Jenkins.',
  'Turn Figma designs into responsive interfaces and landing pages, within an ISO 9001 and ISO 27001 accredited workflow.'
]
</script>

<template>
  <UPageSection
    id="experience"
    title="Experience"
  >
    <div class="grid gap-6 lg:grid-cols-5">
      <UCard
        variant="subtle"
        class="lg:col-span-3"
      >
        <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 class="text-lg font-semibold text-highlighted">
            Full Stack Engineer · Havas CX helia
          </h3>
          <p class="text-sm text-muted">
            Cirencester, UK · Current
          </p>
        </div>
        <ul class="mt-4 space-y-2.5">
          <li
            v-for="item in highlights"
            :key="item"
            class="flex gap-2.5 text-muted"
          >
            <UIcon
              name="i-lucide-check"
              class="mt-1 size-4 shrink-0 text-primary"
            />
            <span>{{ item }}</span>
          </li>
        </ul>
      </UCard>

      <UCard
        variant="subtle"
        class="lg:col-span-2"
      >
        <UBadge
          label="DMA Award nominee"
          icon="i-lucide-award"
          variant="subtle"
        />
        <h3 class="mt-3 text-lg font-semibold text-highlighted">
          Perks 5th Birthday
        </h3>
        <p class="mt-2 text-muted">
          A competition and giveaway microsite for a major UK railway company, with multi-stage entries and validation
          throughout the giveaway. I was the sole developer, building it with Svelte 5, Tailwind CSS, and custom API
          endpoints.
        </p>
        <p class="mt-3 text-muted">
          It was nominated for a Data &amp; Marketing Association (DMA) award for its front-end build and user
          engagement.
        </p>
        <ul
          class="mt-4 flex flex-wrap gap-1.5"
          aria-label="Tech stack"
        >
          <li
            v-for="tech in ['Svelte 5', 'Tailwind CSS', 'REST APIs', 'confetti.js']"
            :key="tech"
          >
            <UBadge
              :label="tech"
              color="neutral"
              variant="outline"
              size="sm"
            />
          </li>
        </ul>
      </UCard>
    </div>
  </UPageSection>
</template>

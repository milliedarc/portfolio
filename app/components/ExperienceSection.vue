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
  <UPageSection id="experience" title="Experience">
    <UCard v-reveal variant="subtle">
      <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 class="text-lg font-semibold text-highlighted">Full Stack Engineer · Havas CX helia</h3>
        <p class="text-sm text-muted">Cirencester, UK · Current</p>
      </div>
      <ul class="mt-4 space-y-2.5">
        <li v-for="item in highlights" :key="item" class="flex gap-2.5 text-muted">
          <UIcon name="i-lucide-check" class="mt-1 size-4 shrink-0 text-primary" />
          <span>{{ item }}</span>
        </li>
      </ul>
    </UCard>
  </UPageSection>
</template>

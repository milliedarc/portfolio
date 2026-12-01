<script setup lang="ts">
/** Plain text, or `{ bold }` for the key phrase a skim-reader should catch */
type Part = string | { bold: string }

const highlights: Part[][] = [
  [
    'Build and maintain ',
    { bold: 'full-stack web applications' },
    ' with ',
    { bold: 'Laravel/PHP, Vue.js/TypeScript' },
    ', and relational databases.'
  ],
  [
    { bold: 'Own features end to end' },
    ': requirements and planning, implementation, testing, code review, and deployment.'
  ],
  [
    'Develop ',
    { bold: 'customer-facing digital platforms' },
    ' as well as ',
    { bold: 'internal tools' },
    ' that support business processes.'
  ],
  [
    'Work with ',
    { bold: 'enterprise authentication' },
    ', third-party integrations, and ',
    { bold: 'REST APIs' },
    ' across multiple environments.'
  ],
  [
    'Write ',
    { bold: 'automated tests' },
    ' and contribute to ',
    { bold: 'CI/CD workflows' },
    ' with Jenkins.'
  ],
  ['Turn ', { bold: 'Figma designs' }, ' into responsive interfaces and landing pages.'],
  [
    'Contribute to the ',
    { bold: 'VWFS Fleet WordPress site' },
    ' (Volkswagen Financial Services), and build ',
    { bold: 'Pardot landing pages' },
    ' in HTML and Tailwind CSS.'
  ],
  ['Work within an ', { bold: 'ISO 9001 and ISO 27001' }, ' accredited workflow.']
]

function keyOf(parts: Part[]) {
  return parts.map((part) => (typeof part === 'string' ? part : part.bold)).join('')
}
</script>

<template>
  <UPageSection id="experience" title="Experience">
    <div class="space-y-6">
      <UCard v-reveal variant="subtle">
        <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 class="text-lg font-semibold text-highlighted">
            Full-Stack Engineer · Havas CX helia
          </h3>
          <p class="text-sm text-muted">Cirencester · Sep 2025 – Present</p>
        </div>
        <ul class="mt-4 space-y-2.5">
          <li v-for="parts in highlights" :key="keyOf(parts)" class="flex gap-2.5 text-muted">
            <UIcon name="i-lucide-check" class="mt-1 size-4 shrink-0 text-primary" />
            <span>
              <template v-for="(part, i) in parts" :key="i">
                <template v-if="typeof part === 'string'">{{ part }}</template>
                <strong v-else class="font-semibold text-highlighted">{{ part.bold }}</strong>
              </template>
            </span>
          </li>
        </ul>
      </UCard>

      <!-- Hidden for now: Veterinary Receptionist
      <UCard v-reveal variant="subtle">
        <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 class="text-lg font-semibold text-highlighted">Veterinary Receptionist</h3>
          <p class="text-sm text-muted">Wiltshire, UK</p>
        </div>
        <p class="mt-4 text-muted">
          Before moving into software, I worked at the front desk of a vet practice. Seeing how much
          good practice management software helps inspired my first full-stack project, PetsForVets,
          a web app for managing clients, pets, and appointments.
        </p>
      </UCard>
      -->
    </div>
  </UPageSection>
</template>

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
          <p class="text-sm text-muted">Cirencester, UK · Current</p>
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

      <UCard v-reveal variant="subtle">
        <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 class="text-lg font-semibold text-highlighted">Veterinary Receptionist</h3>
          <p class="text-sm text-muted">Malmesbury, UK</p>
        </div>
        <p class="mt-4 text-muted">
          Before my software engineering career I worked as a veterinary receptionist. Seeing how a
          practice runs from the front desk and how a good Practice Management Software makes this
          easier inspired my first personal project, PetsForVets. This was a web app thought for
          veterinary practices to manage their clients, pets, and appointments, and it was my first
          experience building a full-stack application.
        </p>
      </UCard>
    </div>
  </UPageSection>
</template>

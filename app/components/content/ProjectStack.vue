<script setup lang="ts">
/**
 * The project's tech stack grouped by purpose, used from markdown as `::project-stack` under
 * a `## Tech stack` heading. The stack itself comes from the page's frontmatter, provided by
 * the project page, so it's written once.
 */
const stack = inject(projectStackKey)
</script>

<template>
  <TechStack v-if="stack" :stack="stack" grouped class="my-5" />
</template>

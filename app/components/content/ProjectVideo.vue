<script setup lang="ts">
/**
 * A click-to-play video for project write-ups, used from markdown as
 * `::project-video{src="…" poster="…" label="…"}`, with an optional caption in the default slot.
 * Nothing downloads until the visitor presses play, so a long film doesn't slow the page.
 */
defineProps<{
  src: string
  poster: string
  /** Accessible name for the player, e.g. "LNER Perks 5th Birthday award film" */
  label: string
}>()
</script>

<template>
  <figure class="my-6">
    <video
      :src="src"
      :poster="poster"
      :aria-label="label"
      controls
      playsinline
      preload="none"
      width="1280"
      height="720"
      class="aspect-video w-full rounded-xl border border-default bg-elevated"
    />
    <figcaption v-if="$slots.default" class="mt-2 text-sm text-muted">
      <slot mdc-unwrap="p" />
    </figcaption>
  </figure>
</template>

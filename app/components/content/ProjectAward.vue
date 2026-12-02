<script setup lang="ts">
/**
 * A compact award callout for project write-ups, used from markdown as
 * `::project-award{src="…" alt="…"}` with the award text in the default slot.
 * The artwork sits small beside the text so a large square graphic doesn't take over the page.
 */
defineProps<{
  src: string
  alt: string
}>()
</script>

<template>
  <figure
    class="my-6 flex flex-col gap-4 rounded-xl border border-default bg-elevated/40 p-3 sm:flex-row sm:items-center sm:gap-5"
  >
    <img
      :src="src"
      :alt="alt"
      width="800"
      height="600"
      loading="lazy"
      class="aspect-4/3 w-full shrink-0 rounded-lg object-cover sm:w-52"
    />
    <figcaption class="text-pretty text-default sm:pe-2">
      <slot mdc-unwrap="p" />
    </figcaption>
  </figure>
</template>

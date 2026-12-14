<script setup lang="ts">
import type { ProjectsCollectionItem } from '@nuxt/content'

type Shot = ProjectsCollectionItem['gallery'][number]

const props = defineProps<{ images: Shot[] }>()

/** Intrinsic size of each kind of screenshot, for NuxtImg's width and height */
function sizeOf(shot: Shot) {
  return shot.mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 }
}

const desktop = computed(() => props.images.filter((i) => !i.mobile))
const mobile = computed(() => props.images.filter((i) => i.mobile))

// The enlarged view steps through shots in the order they appear on the page
const ordered = computed(() => [...desktop.value, ...mobile.value])

const open = ref<boolean>(false)
const activeIndex = ref<number>(0)
const active = computed<Shot | undefined>(() => ordered.value[activeIndex.value])

function enlarge(shot: Shot) {
  activeIndex.value = ordered.value.indexOf(shot)
  open.value = true
}

function step(by: number) {
  const count = ordered.value.length
  activeIndex.value = (activeIndex.value + by + count) % count
}

function handleKeyStroke(e: KeyboardEvent) {
  if (!open.value || ordered.value.length < 2) return
  e.preventDefault()
  step(e.key === 'ArrowLeft' ? -1 : 1)
}

onKeyStroke(['ArrowLeft', 'ArrowRight'], handleKeyStroke)
</script>

<template>
  <div
    class="grid items-start gap-12"
    :class="mobile.length ? 'lg:grid-cols-[minmax(0,1fr)_auto]' : ''"
  >
    <UCarousel
      v-if="desktop.length"
      v-slot="{ item }"
      :items="desktop"
      :arrows="desktop.length > 1"
      :dots="desktop.length > 1"
      loop
      :prev="{ color: 'neutral', variant: 'solid' }"
      :next="{ color: 'neutral', variant: 'solid' }"
      :ui="{
        prev: 'start-3 sm:start-3',
        next: 'end-3 sm:end-3',
        dots: '-bottom-8'
      }"
      class="min-w-0"
    >
      <button
        type="button"
        class="block w-full cursor-zoom-in overflow-hidden rounded-lg border border-default focus-ring"
        :aria-label="`Enlarge screenshot: ${item.alt}`"
        @click="enlarge(item)"
      >
        <NuxtImg
          format="webp"
          :src="item.src"
          :alt="item.alt"
          v-bind="sizeOf(item)"
          sizes="100vw lg:900px"
          class="h-auto w-full"
        />
      </button>
    </UCarousel>

    <UCarousel
      v-if="mobile.length"
      v-slot="{ item: shot }"
      :items="mobile"
      :dots="mobile.length > 1"
      loop
      :ui="{
        // Each slide is padded so the phone's glow isn't clipped by the viewport's overflow
        container: 'ms-0',
        item: 'px-6 pb-6',
        dots: '-bottom-2'
      }"
      class="mx-auto w-68 sm:w-72"
    >
      <figure>
        <!-- simple phone frame -->
        <div
          class="rounded-[2.25rem] border-[6px] border-neutral-800 bg-black p-1 shadow-2xl ring-1 shadow-primary/10 ring-neutral-700"
        >
          <button
            type="button"
            class="block w-full cursor-zoom-in overflow-hidden rounded-[1.75rem] focus-ring"
            :aria-label="`Enlarge screenshot: ${shot.alt}`"
            @click="enlarge(shot)"
          >
            <NuxtImg
              format="webp"
              :src="shot.src"
              :alt="shot.alt"
              v-bind="sizeOf(shot)"
              sizes="240px"
              loading="lazy"
              class="h-auto w-full"
            />
          </button>
        </div>
        <figcaption class="mt-3 text-center text-sm text-muted">
          {{ shot.caption ?? 'On mobile' }}
        </figcaption>
      </figure>
    </UCarousel>

    <UModal
      v-model:open="open"
      :title="active?.alt ?? 'Screenshot'"
      :ui="{ content: active?.mobile ? 'max-w-md' : 'max-w-6xl' }"
    >
      <template #body>
        <!--
          The original file, not NuxtImg: modal content only renders on click, so the prerender
          crawler never requests resized IPX variants for it and the static site would 404 them.
          The originals are already compact WebPs.
        -->
        <img
          v-if="active"
          :src="active.src"
          :alt="active.alt"
          v-bind="sizeOf(active)"
          class="h-auto w-full rounded-md"
        >
      </template>

      <template v-if="ordered.length > 1" #footer>
        <div class="flex w-full items-center justify-between">
          <UButton
            icon="i-lucide-arrow-left"
            color="neutral"
            variant="subtle"
            aria-label="Previous screenshot"
            @click="step(-1)"
          />
          <p class="text-sm text-muted tabular-nums" aria-live="polite">
            {{ activeIndex + 1 }} / {{ ordered.length }}
          </p>
          <UButton
            icon="i-lucide-arrow-right"
            color="neutral"
            variant="subtle"
            aria-label="Next screenshot"
            @click="step(1)"
          />
        </div>
      </template>
    </UModal>
  </div>
</template>

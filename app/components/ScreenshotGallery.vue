<script setup lang="ts">
import type { ProjectsCollectionItem } from '@nuxt/content'

type Shot = ProjectsCollectionItem['gallery'][number]

const props = defineProps<{ images: Shot[] }>()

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
        prev: 'start-3 sm:start-3 cursor-pointer',
        next: 'end-3 sm:end-3 cursor-pointer',
        dots: '-bottom-8'
      }"
      class="min-w-0"
    >
      <button
        type="button"
        class="block w-full cursor-zoom-in overflow-hidden rounded-lg border border-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        :aria-label="`Enlarge screenshot: ${item.alt}`"
        @click="enlarge(item)"
      >
        <NuxtImg
          format="webp"
          :src="item.src"
          :alt="item.alt"
          width="1440"
          height="900"
          sizes="100vw lg:900px"
          class="h-auto w-full"
        />
      </button>
    </UCarousel>

    <div v-if="mobile.length" class="flex flex-wrap justify-center gap-8">
      <figure
        v-for="shot in mobile"
        :key="shot.src"
        :class="mobile.length > 1 ? 'w-44 sm:w-48' : 'w-56 sm:w-60'"
      >
        <!-- simple phone frame -->
        <div
          class="rounded-[2.25rem] border-[6px] border-neutral-800 bg-black p-1 shadow-2xl ring-1 shadow-primary/10 ring-neutral-700"
        >
          <button
            type="button"
            class="block w-full cursor-zoom-in overflow-hidden rounded-[1.75rem] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            :aria-label="`Enlarge screenshot: ${shot.alt}`"
            @click="enlarge(shot)"
          >
            <NuxtImg
              format="webp"
              :src="shot.src"
              :alt="shot.alt"
              width="390"
              height="844"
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
    </div>

    <UModal
      v-model:open="open"
      :title="active?.alt ?? 'Screenshot'"
      :ui="{ content: active?.mobile ? 'max-w-md' : 'max-w-6xl' }"
    >
      <template #body>
        <NuxtImg
          v-if="active"
          format="webp"
          :src="active.src"
          :alt="active.alt"
          :width="active.mobile ? 390 : 1440"
          :height="active.mobile ? 844 : 900"
          :sizes="active.mobile ? '400px' : '100vw lg:1200px'"
          class="h-auto w-full rounded-md"
        />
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

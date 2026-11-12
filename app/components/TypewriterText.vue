<script setup lang="ts">
/**
 * Types `text` out a character at a time, with a blinking caret.
 *
 * The untyped part stays in the layout (just invisible) so nothing shifts or rewraps while
 * typing, and screen readers and crawlers get the whole string from the start.
 * With reduced motion the text is shown in full straight away.
 */
const props = withDefaults(
  defineProps<{
    text: string
    /** ms to wait before the first character */
    delay?: number
    /** average ms per character; each keystroke is jittered around this */
    speed?: number
  }>(),
  { delay: 100, speed: 85 }
)

const chars = computed(() => Array.from(props.text))
const typed = ref(0)
const done = computed(() => typed.value >= chars.value.length)

let timer: ReturnType<typeof setTimeout> | undefined

function nextDelay(justTyped: string | undefined) {
  // a beat after punctuation, like a person pausing mid-sentence
  const pause = justTyped && ',.!?'.includes(justTyped) ? props.speed * 3 : 0
  return props.speed * (0.6 + Math.random() * 0.8) + pause
}

function tick() {
  typed.value++
  if (!done.value) timer = setTimeout(tick, nextDelay(chars.value[typed.value - 1]))
}

const root = useTemplateRef<HTMLElement>('root')

/**
 * Only worth typing if the visitor is starting at the top. Landing on a #section, or reloading
 * part-way down (Vue Router keeps the scroll position in history.state and restores it after
 * mount, so scrollY is still 0 here), means it would play off-screen.
 */
function startsOffScreen() {
  const savedTop = (history.state as { scroll?: { top?: number } } | null)?.scroll?.top ?? 0
  const rect = root.value?.getBoundingClientRect()
  return (
    !!location.hash ||
    savedTop > 0 ||
    window.scrollY > 0 ||
    (!!rect && (rect.bottom < 0 || rect.top > window.innerHeight))
  )
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || startsOffScreen()) {
    typed.value = chars.value.length
    return
  }
  timer = setTimeout(tick, props.delay)
})

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <span ref="root">
    <span class="sr-only">{{ text }}</span>
    <span aria-hidden="true">
      <span>{{ chars.slice(0, typed).join('') }}</span>
      <!-- zero-width caret: the negative margin cancels its width + gap so the text never moves -->
      <span
        class="mr-[-0.12em] ml-[0.04em] inline-block h-[0.9em] w-[0.08em] translate-y-[0.1em] rounded-full bg-primary motion-safe:animate-caret motion-reduce:hidden"
      />
      <!-- only hidden under motion-safe, so with reduced motion the server-rendered title is already whole -->
      <span class="motion-safe:invisible">{{ chars.slice(typed).join('') }}</span>
    </span>
  </span>
</template>

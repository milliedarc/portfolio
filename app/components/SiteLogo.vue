<script setup lang="ts">
// Inline copy of public/favicon.svg so it follows the site's color-mode toggle
// (the favicon file itself only follows the OS preference).
// On hover (of the icon, or any `group/cat` ancestor like the header title),
// the < > eyes flip to > < for a happy squint, and a tiny "mrrp?" pops up
// above the left ear. The bubble is absolutely positioned, so it never
// affects layout, and is sized in px so it stays small regardless of the
// title's font size.
const eyeClass =
  'origin-center transform-fill transition-transform duration-350 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/cat:-scale-x-100 group-hover/cat:scale-y-80 motion-reduce:transition-none'
</script>

<template>
  <span class="group/cat relative inline-block" aria-hidden="true">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      class="size-full text-primary"
    >
      <path
        d="M5 27V13L8 4l6 5.5h4L24 4l3 9v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"
        fill="currentColor"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linejoin="round"
      />
      <g
        fill="none"
        stroke="#fff"
        stroke-width="2.3"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path :class="eyeClass" d="M12.4 15l-3.2 3.2 3.2 3.2" />
        <path :class="eyeClass" d="M18.4 15l3.2 3.2-3.2 3.2" />
      </g>
    </svg>

    <span
      class="pointer-events-none absolute bottom-full right-[70%] mb-px origin-bottom-right select-none whitespace-nowrap font-mono text-[10px] leading-none font-medium text-primary italic opacity-0 translate-y-1 rotate-6 scale-75 transition duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/cat:opacity-100 group-hover/cat:translate-y-0 group-hover/cat:scale-100 motion-reduce:transform-none motion-reduce:transition-opacity"
    >
      mrrp?
    </span>
  </span>
</template>

<script setup lang="ts">
import type { CommandPaletteGroup, CommandPaletteItem } from '@nuxt/ui'

/** Project items carry their stack so "laravel" or "gsap" finds the projects that use it. */
interface PaletteItem extends CommandPaletteItem {
  keywords?: string[]
}

const colorMode = useColorMode()
const { email, github, linkedin } = useSocialLinks()
const { copyEmail } = useCopyEmail()
const { data: projects } = await useProjects()

const open = ref<boolean>(false)

// meta_k is ⌘K on macOS and Ctrl+K everywhere else
defineShortcuts({
  meta_k: () => {
    open.value = !open.value
  }
})

// active: false because every /#anchor link counts as active on the home page
const sections: PaletteItem[] = siteSections.map((section) => ({
  label: section.label,
  icon: section.icon,
  to: `/#${section.id}`,
  active: false
}))

const projectItems = computed<PaletteItem[]>(function toItems() {
  return (projects.value ?? []).map((project) => ({
    label: project.title,
    suffix: projectKindMeta[project.kind].label,
    icon:
      project.icon ?? (project.kind === 'personal' ? 'i-lucide-sparkles' : 'i-lucide-building-2'),
    to: project.path,
    keywords: project.stack
  }))
})

function toggleTheme() {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}

const actions = computed<PaletteItem[]>(() => [
  { label: 'Copy email address', icon: 'i-lucide-copy', onSelect: copyEmail },
  { ...email, label: 'Send me an email' },
  {
    label: colorMode.value === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
    icon: colorMode.value === 'dark' ? 'i-lucide-sun' : 'i-lucide-moon',
    keywords: ['theme', 'colour', 'color'],
    onSelect: toggleTheme
  },
  github,
  linkedin
])

const groups = computed<CommandPaletteGroup<PaletteItem>[]>(() => [
  { id: 'projects', label: 'Projects', items: projectItems.value },
  { id: 'sections', label: 'Jump to', items: sections },
  { id: 'actions', label: 'Actions', items: actions.value }
])

// Search the stack too, with a lower weight so title matches still rank first
const fuse = {
  fuseOptions: {
    keys: [
      { name: 'label', weight: 3 },
      { name: 'suffix', weight: 1 },
      { name: 'keywords', weight: 1 }
    ]
  }
}

// Close after any choice; links navigate on their own, actions run via onSelect
function onSelect() {
  open.value = false
}
</script>

<template>
  <UModal
    v-model:open="open"
    title="Command palette"
    description="Search projects, sections, and actions"
  >
    <UButton
      icon="i-lucide-search"
      aria-label="Open command palette"
      color="neutral"
      variant="ghost"
    >
      <template #trailing>
        <span class="hidden items-center gap-0.5 lg:flex">
          <UKbd value="meta" />
          <UKbd value="K" />
        </span>
      </template>
    </UButton>

    <template #content>
      <UCommandPalette
        :groups="groups"
        :fuse="fuse"
        placeholder="Search projects, tech, or actions…"
        close
        class="h-96"
        @update:model-value="onSelect"
        @update:open="open = $event"
      />
    </template>
  </UModal>
</template>

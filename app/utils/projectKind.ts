import type { ProjectsCollectionItem } from '@nuxt/content'
import type { BadgeProps } from '@nuxt/ui'

export type ProjectKind = ProjectsCollectionItem['kind']

interface ProjectKindMeta {
  label: string
  color: BadgeProps['color']
  /** Fallback for projects without their own `icon` */
  icon: string
}

// A Record forces every kind in the content schema to have a label, color, and icon
export const projectKindMeta: Record<ProjectKind, ProjectKindMeta> = {
  personal: { label: 'Personal project', color: 'primary', icon: 'i-lucide-sparkles' },
  professional: { label: 'Built at work', color: 'neutral', icon: 'i-lucide-building-2' }
}

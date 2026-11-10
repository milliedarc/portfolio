import type { ProjectsCollectionItem } from '@nuxt/content'
import type { BadgeProps } from '@nuxt/ui'

export type ProjectKind = ProjectsCollectionItem['kind']

// A Record forces every kind in the content schema to have a label and color
export const projectKindMeta: Record<ProjectKind, { label: string; color: BadgeProps['color'] }> = {
  personal: { label: 'Personal project', color: 'primary' },
  professional: { label: 'Built at work', color: 'neutral' }
}

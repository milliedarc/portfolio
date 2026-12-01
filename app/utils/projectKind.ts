import type { ProjectsCollectionItem } from '@nuxt/content'

export type ProjectKind = ProjectsCollectionItem['kind']

interface ProjectKindMeta {
  label: string
  /** Fallback for projects without their own `icon` */
  icon: string
  /** Heading for this kind's group in the work section */
  groupTitle: string
}

// A Record forces every kind in the content schema to have a label, icon, and group title
export const projectKindMeta: Record<ProjectKind, ProjectKindMeta> = {
  personal: {
    label: 'Personal project',
    icon: 'i-lucide-hammer',
    groupTitle: 'Personal projects'
  },
  professional: {
    label: 'Commercial work',
    icon: 'i-lucide-building-2',
    groupTitle: 'Commercial work'
  }
}

/** A project's own label if it has one (e.g. Adopted company-wide), otherwise its kind's */
export function projectLabel(project: Pick<ProjectsCollectionItem, 'kind' | 'label'>) {
  return project.label ?? projectKindMeta[project.kind].label
}

/** The order the kinds' groups appear in on the home page */
export const projectKindOrder: ProjectKind[] = ['professional', 'personal']

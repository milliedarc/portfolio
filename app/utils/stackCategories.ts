import type { ProjectsCollectionItem } from '@nuxt/content'
import type { InjectionKey } from 'vue'

/** A project's tech stack, grouped by what each tool was used for */
export type ProjectStack = ProjectsCollectionItem['stack']

export type StackCategory = keyof ProjectStack

interface StackCategoryMeta {
  label: string
  icon: string
}

/**
 * Display order and labels for each group. A Record forces every category in the content
 * schema to have one, and the key order here is the order they appear on the page.
 */
export const stackCategoryMeta: Record<StackCategory, StackCategoryMeta> = {
  frontend: { label: 'Frontend', icon: 'i-lucide-layout-template' },
  backend: { label: 'Backend', icon: 'i-lucide-server' },
  data: { label: 'Data', icon: 'i-lucide-database' },
  testing: { label: 'Testing & quality', icon: 'i-lucide-shield-check' },
  delivery: { label: 'Build & delivery', icon: 'i-lucide-rocket' },
  integrations: { label: 'Integrations', icon: 'i-lucide-plug' },
  ai: { label: 'AI', icon: 'i-lucide-sparkles' }
}

export interface StackGroup {
  category: StackCategory
  label: string
  icon: string
  items: string[]
}

/** The non-empty groups of a stack, in display order */
export function stackGroups(stack: ProjectStack): StackGroup[] {
  return (Object.keys(stackCategoryMeta) as StackCategory[])
    .filter((category) => (stack[category]?.length ?? 0) > 0)
    .map((category) => ({
      category,
      ...stackCategoryMeta[category],
      items: stack[category] ?? []
    }))
}

/** Every tool in a stack as one list, in display order, for compact badges and search */
export function flattenStack(stack: ProjectStack): string[] {
  return stackGroups(stack).flatMap((group) => group.items)
}

/** Lets the `::project-stack` content component read the stack of the page it's rendered on */
export const projectStackKey: InjectionKey<ProjectStack> = Symbol('projectStack')

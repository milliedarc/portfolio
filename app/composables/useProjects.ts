function fetchProjects() {
  return queryCollection('projects').order('order', 'ASC').all()
}

/**
 * All projects in display order. Shared under one key, so the work grid, the skills
 * section, and the command palette reuse a single fetch and a single payload entry.
 */
export function useProjects() {
  return useAsyncData('projects', fetchProjects)
}

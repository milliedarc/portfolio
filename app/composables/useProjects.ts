/**
 * Only what the cards, skill links, and command palette need. Leaving out `body` matters:
 * the palette is on every page, so a full query would put every project's write-up into
 * every page's payload.
 */
function fetchProjects() {
  return queryCollection('projects')
    .select(
      'path',
      'stem',
      'title',
      'tagline',
      'order',
      'kind',
      'label',
      'icon',
      'award',
      'stack',
      'cover'
    )
    .order('order', 'ASC')
    .all()
}

/**
 * All projects in display order. Shared under one key, so the work grid, the skills
 * section, and the command palette reuse a single fetch and a single payload entry.
 */
export function useProjects() {
  return useAsyncData('projects', fetchProjects)
}

/** One project as `useProjects()` returns it: the summary fields, without the write-up */
export type ProjectSummary = Awaited<ReturnType<typeof fetchProjects>>[number]

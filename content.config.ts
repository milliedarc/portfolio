import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    projects: defineCollection({
      type: 'page',
      source: 'projects/*.md',
      schema: z.object({
        title: z.string(),
        tagline: z.string(), // one line for the card
        order: z.number(), // display order
        kind: z.enum(['personal', 'professional']),
        label: z.string().optional(), // replaces the kind's label, e.g. Adopted company-wide
        icon: z.string().optional(),
        award: z.string().optional(), // shown as a badge on the project card, e.g. DMA Award nominee // Iconify name for the command palette, e.g. i-lucide-gift
        // Grouped by purpose; display order and labels live in app/utils/stackCategories.ts
        stack: z.object({
          frontend: z.array(z.string()).optional(),
          backend: z.array(z.string()).optional(),
          data: z.array(z.string()).optional(),
          testing: z.array(z.string()).optional(),
          delivery: z.array(z.string()).optional(),
          integrations: z.array(z.string()).optional(),
          ai: z.array(z.string()).optional()
        }),
        cover: z.string(), // main screenshot path
        gallery: z.array(
          z.object({
            src: z.string(),
            alt: z.string(),
            mobile: z.boolean().optional(),
            caption: z.string().optional() // shown under phone shots
          })
        ),
        repo: z.string().optional(), // only for personal/public repos
        demo: z.string().optional()
      })
    })
  }
})

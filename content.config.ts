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
        icon: z.string().optional(),
        award: z.string().optional(), // shown as a badge on the project card, e.g. DMA Award nominee // Iconify name for the command palette, e.g. i-lucide-gift
        stack: z.array(z.string()),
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

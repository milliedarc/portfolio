export default defineAppConfig({
  site: {
    name: 'mdarc',
    // Used in the hero greeting; name is the handle shown in the header, footer, and page title
    firstName: 'Millie',
    intro:
      'I’m a full-stack engineer who builds web apps end to end, from Laravel back ends, APIs, and data models to Vue and TypeScript interfaces that are maintainable, well tested, and enjoyable to use.',
    location: 'Wiltshire, UK',
    // Kept in two parts so the full address never appears in the built HTML or JS; see useEmailAddress
    email: { user: 'milliedarc', domain: 'gmail.com' },
    github: 'https://github.com/milliedarc',
    linkedin: 'https://www.linkedin.com/in/millie-d-arcangelo-65b172123'
  },
  ui: {
    colors: {
      primary: 'burgundy',
      secondary: 'red',
      neutral: 'stone'
    },
    // Headings in the Fraunces serif; semibold reads better than bold for a serif at display sizes
    pageHero: { slots: { title: 'font-serif font-semibold' } },
    pageSection: { slots: { title: 'font-serif font-semibold' } },
    pageHeader: { slots: { title: 'font-serif font-semibold' } },
    pageCTA: { slots: { title: 'font-serif font-semibold' } },
    // Subheadings inside project write-ups match the page title's serif
    prose: {
      h2: { slots: { base: 'font-serif font-semibold' } },
      h3: { slots: { base: 'font-serif font-semibold' } }
    }
  }
})

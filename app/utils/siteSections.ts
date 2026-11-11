export interface SiteSection {
  /** The section's element id on the home page */
  id: string
  /** Short label for the header nav */
  navLabel: string
  /** Fuller label for the command palette */
  label: string
  icon: string
}

/** The home page sections, in page order, shared by the header nav and the command palette */
export const siteSections: SiteSection[] = [
  { id: 'work', navLabel: 'Work', label: 'Selected work', icon: 'i-lucide-briefcase' },
  { id: 'about', navLabel: 'About', label: 'About me', icon: 'i-lucide-user-round' },
  { id: 'experience', navLabel: 'Experience', label: 'Experience', icon: 'i-lucide-history' },
  { id: 'skills', navLabel: 'Skills', label: 'Skills', icon: 'i-lucide-wrench' },
  { id: 'contact', navLabel: 'Contact', label: 'Contact', icon: 'i-lucide-send' }
]

import { Messages } from 'next-intl'

export interface NavItem {
  titleKey: keyof Messages['guide-sidebar'];
  href?: string;
  items?: NavItem[];
}

export const docsConfig: NavItem[] = [
  {
    titleKey: 'background',
    href: '/guide/background', // 映射到 background/index.mdx
    items: [
      { titleKey: 'what-is-retentio', href: '/guide/background/what-is-retentio' },
      { titleKey: 'read-more', href: '/guide/background/read-more' },
    ],
  },
  {
    titleKey: 'platform-notes',
    href: '/guide/platform-notes', // 映射到 platform-notes/index.mdx
  },
  {
    titleKey: 'getting-started',
    href: '/guide/getting-started',
    items: [
      { titleKey: 'key-concepts', href: '/guide/getting-started/key-concepts' },
      { titleKey: 'decks', href: '/guide/getting-started/decks' },
      { titleKey: 'cards', href: '/guide/getting-started/cards' },
      { titleKey: 'facts', href: '/guide/getting-started/facts' },
      { titleKey: 'field-image-and-audio', href: '/guide/getting-started/field-image-and-audio' },
      { titleKey: 'login-registration', href: '/guide/getting-started/login-registration' },
    ],
  },
  {
    titleKey: 'studying',
    href: '/guide/studying',
    items: [
      { titleKey: 'how-to-start', href: '/guide/studying/how-to-start' },
      { titleKey: 'show-answer', href: '/guide/studying/show-answer' },
      { titleKey: 'hard-or-easy', href: '/guide/studying/hard-or-easy' },
    ],
  },
  {
    titleKey: 'adding-editing',
    href: '/guide/adding-editing',
    items: [
      { titleKey: 'create-decks', href: '/guide/adding-editing/create-decks' },
      { titleKey: 'deck-name', href: '/guide/adding-editing/deck-name' },
      { titleKey: 'add-fields', href: '/guide/adding-editing/add-fields' },
      { titleKey: 'frequency-of-introduce-a-new-card', href: '/guide/adding-editing/frequency-of-introduce-a-new-card' },
      { titleKey: 'edit-decks', href: '/guide/adding-editing/edit-decks' },
      { titleKey: 'delete-decks', href: '/guide/adding-editing/delete-decks' },
      { titleKey: 'add-facts', href: '/guide/adding-editing/add-facts' },
      { titleKey: 'edit-facts', href: '/guide/adding-editing/edit-facts' },
      { titleKey: 'hide-cards-delete-cards', href: '/guide/adding-editing/hide-cards-delete-cards' },
    ],
  },
  {
    titleKey: 'importing',
    href: '/guide/importing',
    items: [
      { titleKey: 'importing-from-the-web', href: '/guide/importing/importing-from-the-web' },
      { titleKey: 'supported-format', href: '/guide/importing/supported-format' },
    ],
  },
  {
    titleKey: 'profile',
    href: '/guide/profile',
    items: [
      { titleKey: 'avatar-and-username', href: '/guide/profile/avatar-and-username' },
      { titleKey: 'change-language', href: '/guide/profile/change-language' },
      { titleKey: 'change-theme', href: '/guide/profile/change-theme' },
      { titleKey: 'logout', href: '/guide/profile/logout' },
    ],
  },
]

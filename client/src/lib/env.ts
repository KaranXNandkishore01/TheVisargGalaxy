export const STUDIO_CONFIG = {
  brandName: 'The Visarg Galaxy',
  tagline: 'Where Visual Craftsmanship Meets Intelligent Engineering.',
  displayEmail: 'support@thevisarggalaxy.com',
  contactEmail:
    import.meta.env.VITE_CONTACT_EMAIL || 'thevisarggalaxy@gmail.com',
  apiBaseUrl: (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, ''),
  siteUrl: import.meta.env.VITE_SITE_URL || '',
  logoPath: '/assets/visarg-logo.jpg',
  symbolPath: '/assets/visarg-symbol.png',
  faviconPath: '/favicon/visarg-icon.png',
} as const;

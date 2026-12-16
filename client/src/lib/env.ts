function normalizeApiBaseUrl(raw?: string): string {
  const cleaned = (raw || '/api').trim().replace(/\/+$/, '');
  if (cleaned === '/api' || cleaned.endsWith('/api')) {
    return cleaned;
  }
  return `${cleaned}/api`;
}

export const STUDIO_CONFIG = {
  brandName: 'The VisarG Galaxy',
  tagline: 'Where Visual Craftsmanship Meets Intelligent Engineering.',
  displayEmail: 'support@thevisarggalaxy.com',
  contactEmail:
    import.meta.env.VITE_CONTACT_EMAIL || 'thevisarggalaxy@gmail.com',
  apiBaseUrl: normalizeApiBaseUrl(import.meta.env.VITE_API_BASE_URL),
  siteUrl: import.meta.env.VITE_SITE_URL || '',
  logoPath: '/assets/visarg-logo.jpg',
  symbolPath: '/assets/visarg-symbol.png',
  faviconPath: '/favicon/visarg-icon.png',
} as const;

// Template data for Amore.love
export const templates = [
  // Reunion Templates
  {
    id: 'r01',
    category: 'reunion',
    title: 'Romantik Barışma Sitesi',
    tags: ['romantik', 'modern'],
    excerpt: 'Modern ve duygusal barışma websitesi',
    websiteUrl: './templates/reunion-romantic/index.html',
    whatsappNumber: '+905551234567',
    tone: 'romantik',
    length: 'orta',
    slug: 'romantik-barisama-sitesi'
  },
  {
    id: 'r02',
    category: 'reunion',
    title: 'Modern Barışma Sitesi',
    tags: ['modern', 'şık'],
    excerpt: 'Şık ve modern tasarım barışma websitesi',
    websiteUrl: './templates/reunion-modern/index.html',
    whatsappNumber: '+905551234567',
    tone: 'modern',
    length: 'orta',
    slug: 'modern-barisama-sitesi'
  },
  {
    id: 'r03',
    category: 'reunion',
    title: 'Klasik Barışma Sitesi',
    tags: ['klasik', 'samimi'],
    excerpt: 'Geleneksel ve samimi barışma websitesi',
    websiteUrl: './templates/reunion-classic/index.html',
    whatsappNumber: '+905551234567',
    tone: 'samimi',
    length: 'orta',
    slug: 'klasik-barisama-sitesi'
  },
  {
    id: 'r04',
    category: 'reunion',
    title: 'Minimalist Barışma Sitesi',
    tags: ['minimalist', 'zarif'],
    excerpt: 'Sade ve zarif tasarım barışma websitesi',
    websiteUrl: './templates/reunion-minimalist/index.html',
    whatsappNumber: '+905551234567',
    tone: 'zarif',
    length: 'kısa',
    slug: 'minimalist-barisama-sitesi'
  },
  {
    id: 'r05',
    category: 'reunion',
    title: 'Vintage Barışma Sitesi',
    tags: ['vintage', 'romantik'],
    excerpt: 'Vintage ve romantik barışma websitesi',
    websiteUrl: './templates/reunion-vintage/index.html',
    whatsappNumber: '+905551234567',
    tone: 'romantik',
    length: 'orta',
    slug: 'vintage-barisama-sitesi'
  },
  {
    id: 'r06',
    category: 'reunion',
    title: 'Lüks Barışma Sitesi',
    tags: ['lüks', 'premium'],
    excerpt: 'Lüks ve premium barışma websitesi',
    websiteUrl: './templates/reunion-luxury/index.html',
    whatsappNumber: '+905551234567',
    tone: 'lüks',
    length: 'orta',
    slug: 'luks-barisama-sitesi'
  },

  // Anniversary Templates
  {
    id: 'a01',
    category: 'anniversary',
    title: 'Romantik Yıldönümü Sitesi',
    tags: ['romantik', 'şairane'],
    excerpt: 'Romantik ve şairane yıldönümü websitesi',
    websiteUrl: './templates/anniversary-romantic/index.html',
    whatsappNumber: '+905551234567',
    tone: 'romantik',
    length: 'orta',
    slug: 'romantik-yildonumu-sitesi'
  },
  {
    id: 'a02',
    category: 'anniversary',
    title: 'Modern Yıldönümü Sitesi',
    tags: ['modern', 'şık'],
    excerpt: 'Modern ve şık yıldönümü websitesi',
    websiteUrl: './templates/anniversary-modern/index.html',
    whatsappNumber: '+905551234567',
    tone: 'modern',
    length: 'orta',
    slug: 'modern-yildonumu-sitesi'
  },
  {
    id: 'a03',
    category: 'anniversary',
    title: 'Vintage Yıldönümü Sitesi',
    tags: ['vintage', 'nostaljik'],
    excerpt: 'Vintage ve nostaljik yıldönümü websitesi',
    websiteUrl: './templates/anniversary-vintage/index.html',
    whatsappNumber: '+905551234567',
    tone: 'nostaljik',
    length: 'orta',
    slug: 'vintage-yildonumu-sitesi'
  },
  {
    id: 'a04',
    category: 'anniversary',
    title: 'Minimalist Yıldönümü Sitesi',
    tags: ['minimalist', 'zarif'],
    excerpt: 'Minimalist ve zarif yıldönümü websitesi',
    websiteUrl: './templates/anniversary-minimalist/index.html',
    whatsappNumber: '+905551234567',
    tone: 'zarif',
    length: 'kısa',
    slug: 'minimalist-yildonumu-sitesi'
  },
  {
    id: 'a05',
    category: 'anniversary',
    title: 'Lüks Yıldönümü Sitesi',
    tags: ['lüks', 'premium'],
    excerpt: 'Lüks ve premium yıldönümü websitesi',
    websiteUrl: './templates/anniversary-luxury/index.html',
    whatsappNumber: '+905551234567',
    tone: 'lüks',
    length: 'orta',
    slug: 'luks-yildonumu-sitesi'
  },
  {
    id: 'a06',
    category: 'anniversary',
    title: 'Eğlenceli Yıldönümü Sitesi',
    tags: ['eğlenceli', 'oyuncu'],
    excerpt: 'Eğlenceli ve oyuncu yıldönümü websitesi',
    websiteUrl: './templates/anniversary-fun/index.html',
    whatsappNumber: '+905551234567',
    tone: 'eğlenceli',
    length: 'orta',
    slug: 'eglenceli-yildonumu-sitesi'
  },


];

// Get all unique tags
export const allTags = [...new Set(templates.flatMap(t => t.tags))];

// Helper functions
export function getTemplatesByCategory(category) {
  return templates.filter(t => t.category === category);
}

export function getTemplateBySlug(slug) {
  return templates.find(t => t.slug === slug);
}

export function getTemplateById(id) {
  return templates.find(t => t.id === id);
}

export function searchTemplates(query) {
  const lowerQuery = query.toLowerCase();
  return templates.filter(t => 
    t.title.toLowerCase().includes(lowerQuery) ||
    t.excerpt.toLowerCase().includes(lowerQuery) ||
    t.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}

export function filterTemplatesByTags(templates, activeTags) {
  if (activeTags.length === 0) return templates;
  return templates.filter(t => 
    activeTags.some(tag => t.tags.includes(tag))
  );
}

export interface SitemapUrl {
  loc: string;
  lastmod: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
}

export const generateSitemapUrls = (): SitemapUrl[] => {
  const baseUrl = 'https://www.talentcure.com';
  const currentDate = new Date().toISOString().split('T')[0];

  return [
    // Main pages (highest priority)
    {
      loc: `${baseUrl}/`,
      lastmod: currentDate,
      changefreq: 'weekly',
      priority: 1.0
    },
    {
      loc: `${baseUrl}/healthcare-recruitment-platform`,
      lastmod: currentDate,
      changefreq: 'weekly',
      priority: 0.9
    },
    {
      loc: `${baseUrl}/for-employers`,
      lastmod: currentDate,
      changefreq: 'weekly',
      priority: 0.8
    },
    {
      loc: `${baseUrl}/pricing`,
      lastmod: currentDate,
      changefreq: 'monthly',
      priority: 0.8
    },
    
    // Hiring pages (high SEO value)
    {
      loc: `${baseUrl}/hire-nurses`,
      lastmod: currentDate,
      changefreq: 'weekly',
      priority: 0.9
    },
    {
      loc: `${baseUrl}/hire-doctors`,
      lastmod: currentDate,
      changefreq: 'weekly',
      priority: 0.9
    },
    {
      loc: `${baseUrl}/recruit-healthcare-professionals-usa`,
      lastmod: currentDate,
      changefreq: 'weekly',
      priority: 0.8
    },
    {
      loc: `${baseUrl}/allied-health-recruitment-usa`,
      lastmod: currentDate,
      changefreq: 'weekly',
      priority: 0.8
    },
    {
      loc: `${baseUrl}/locum-and-travel-healthcare-recruitment`,
      lastmod: currentDate,
      changefreq: 'weekly',
      priority: 0.8
    },
    
    // Comparison and information pages
    {
      loc: `${baseUrl}/how-to-hire-healthcare-professionals-usa`,
      lastmod: currentDate,
      changefreq: 'monthly',
      priority: 0.7
    },
    {
      loc: `${baseUrl}/compare-healthcare-recruitment-platforms`,
      lastmod: currentDate,
      changefreq: 'monthly',
      priority: 0.7
    },
    {
      loc: `${baseUrl}/ai-vs-traditional-recruiting`,
      lastmod: currentDate,
      changefreq: 'monthly',
      priority: 0.7
    },
    {
      loc: `${baseUrl}/healthcare-staffing-trends-2024`,
      lastmod: currentDate,
      changefreq: 'monthly',
      priority: 0.7
    },
    
    // Blog section
    {
      loc: `${baseUrl}/blog`,
      lastmod: currentDate,
      changefreq: 'weekly',
      priority: 0.8
    },
    {
      loc: `${baseUrl}/blog/how-small-clinics-hire-top-talent`,
      lastmod: '2025-06-25',
      changefreq: 'monthly',
      priority: 0.7
    },
    {
      loc: `${baseUrl}/blog/cut-healthcare-hiring-costs-smartly`,
      lastmod: '2025-06-25',
      changefreq: 'monthly',
      priority: 0.7
    },
    {
      loc: `${baseUrl}/blog/how-to-hire-nurses-fast-2025`,
      lastmod: '2024-12-23',
      changefreq: 'monthly',
      priority: 0.7
    },
    
    // Company pages
    {
      loc: `${baseUrl}/about`,
      lastmod: currentDate,
      changefreq: 'monthly',
      priority: 0.6
    },
    {
      loc: `${baseUrl}/contact`,
      lastmod: currentDate,
      changefreq: 'monthly',
      priority: 0.5
    },
    {
      loc: `${baseUrl}/book-demo`,
      lastmod: currentDate,
      changefreq: 'monthly',
      priority: 0.5
    },
    
    // Legal pages
    {
      loc: `${baseUrl}/privacy`,
      lastmod: '2025-07-21',
      changefreq: 'yearly',
      priority: 0.3
    },
    {
      loc: `${baseUrl}/terms`,
      lastmod: currentDate,
      changefreq: 'yearly',
      priority: 0.3
    },
    
    // Additional pages for better internal linking
    {
      loc: `${baseUrl}/dashboard`,
      lastmod: currentDate,
      changefreq: 'daily',
      priority: 0.4
    }
  ];
};

export const generateSitemapXML = (): string => {
  const urls = generateSitemapUrls();
  
  const urlElements = urls.map(url => `
  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">${urlElements}
</urlset>`;
};

export const generateRobotsTxt = (): string => {
  return `User-agent: *
Allow: /

# SEO optimized pages
Allow: /healthcare-recruitment-platform
Allow: /for-employers
Allow: /recruit-healthcare-professionals-usa
Allow: /allied-health-recruitment-usa
Allow: /locum-and-travel-healthcare-recruitment
Allow: /hire-nurses
Allow: /hire-doctors
Allow: /blog
Allow: /about
Allow: /pricing
Allow: /contact
Allow: /book-demo

# Comparison pages
Allow: /compare-healthcare-recruitment-platforms
Allow: /ai-vs-traditional-recruiting
Allow: /how-to-hire-healthcare-professionals-usa
Allow: /healthcare-staffing-trends-2024

# Public pages
Allow: /privacy
Allow: /terms

# Dashboard pages (require authentication)
Disallow: /dashboard/*
Disallow: /candidates
Disallow: /jobs
Disallow: /interviews
Disallow: /pipeline
Disallow: /settings
Disallow: /integrations
Disallow: /departments
Disallow: /candidate-ranking

# Block common spam paths
Disallow: /wp-admin/
Disallow: /wp-includes/
Disallow: /wp-content/
Disallow: /admin/
Disallow: /administrator/
Disallow: /cgi-bin/

# Block query parameters
Disallow: /*?
Disallow: /*&

# Crawl delay for polite crawling
Crawl-delay: 1

# Sitemap
Sitemap: https://www.talentcure.com/sitemap.xml
Sitemap: https://www.talentcure.com/image-sitemap.xml

# Host directive
Host: https://www.talentcure.com`;
};

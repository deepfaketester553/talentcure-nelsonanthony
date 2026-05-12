import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOOptimizerProps {
  pageType?: 'home' | 'blog' | 'service' | 'product';
  breadcrumbs?: Array<{ name: string; url: string }>;
  faqData?: Array<{ question: string; answer: string }>;
  images?: Array<{ src: string; alt: string; caption?: string }>;
}

const SEOOptimizer = ({ 
  pageType = 'home', 
  breadcrumbs = [], 
  faqData = [],
  images = []
}: SEOOptimizerProps) => {
  
  useEffect(() => {
    // Performance monitoring
    if ('web-vital' in window) {
      // Core Web Vitals monitoring for SEO
      const observer = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          if (entry.entryType === 'navigation') {
            const navigationEntry = entry as PerformanceNavigationTiming;
            
            // Track page load performance for SEO
            if (navigationEntry.loadEventEnd - navigationEntry.fetchStart > 3000) {
              console.warn('Page load time exceeds 3 seconds, affecting SEO score');
            }
            
            // Track Time to First Byte (TTFB)
            const ttfb = navigationEntry.responseStart - navigationEntry.fetchStart;
            if (ttfb > 600) {
              console.warn('TTFB exceeds 600ms, may affect SEO performance');
            }
          }
        });
      });
      
      observer.observe({ entryTypes: ['navigation'] });
      
      return () => observer.disconnect();
    }
  }, []);

  // Generate enhanced structured data based on page type
  const generateStructuredData = () => {
    const baseData = [];
    
    // Add breadcrumb schema if breadcrumbs exist
    if (breadcrumbs.length > 0) {
      baseData.push({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": breadcrumbs.map((crumb, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "name": crumb.name,
          "item": crumb.url
        }))
      });
    }
    
    // Add FAQ schema if FAQ data exists
    if (faqData.length > 0) {
      baseData.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqData.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      });
    }
    
    // Add ImageObject schema for images
    if (images.length > 0) {
      images.forEach(img => {
        baseData.push({
          "@context": "https://schema.org",
          "@type": "ImageObject",
          "contentUrl": img.src,
          "name": img.alt,
          "caption": img.caption || img.alt,
          "encodingFormat": "image/png"
        });
      });
    }
    
    return baseData;
  };

  return (
    <Helmet>
      {/* Enhanced SEO Meta Tags */}
      <meta name="format-detection" content="telephone=no, date=no, address=no, email=no, url=no" />
      <meta name="color-scheme" content="light dark" />
      <meta name="supported-color-schemes" content="light dark" />
      
      {/* Enhanced Performance Hints */}
      <link rel="preload" as="fetch" href="/api/health" crossOrigin="anonymous" />
      <link rel="prefetch" href="/healthcare-recruitment-platform" />
      <link rel="prefetch" href="/pricing" />
      
      {/* Critical CSS inlining hint */}
      <style>{`
        /* Critical above-the-fold styles for initial page render */
        .section-padding { padding: 5rem 0; }
        .container { max-width: 1200px; margin: 0 auto; padding: 0 1rem; }
        .animate-fade-in { opacity: 0; animation: fadeIn 0.6s ease-in-out forwards; }
        @keyframes fadeIn { to { opacity: 1; } }
        .text-4xl { font-size: 2.25rem; line-height: 2.5rem; }
        .text-5xl { font-size: 3rem; line-height: 1; }
        .text-6xl { font-size: 3.75rem; line-height: 1; }
        @media (min-width: 768px) {
          .md\\:text-5xl { font-size: 3rem; line-height: 1; }
        }
        @media (min-width: 1024px) {
          .lg\\:text-6xl { font-size: 3.75rem; line-height: 1; }
        }
      `}</style>
      
      {/* Enhanced Structured Data */}
      {generateStructuredData().length > 0 && (
        <script type="application/ld+json">
          {JSON.stringify(generateStructuredData(), null, 0)}
        </script>
      )}
      
      {/* Additional Performance Optimizations */}
      <meta name="resource-type" content="document" />
      <meta name="distribution" content="global" />
      <meta name="rating" content="general" />
      <meta name="HandheldFriendly" content="true" />
      <meta name="MobileOptimized" content="width" />
      
      {/* Enhanced Security Headers */}
      <meta httpEquiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://app.factors.ai; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://api.factors.ai https://www.google-analytics.com;" />
      
      {/* Accessibility Enhancements */}
      <meta name="screen-reader-optimization" content="true" />
      
      {/* Additional SEO Signals */}
      <meta name="news_keywords" content="healthcare recruitment, AI recruiting, medical staffing, nurse hiring, physician recruitment" />
      <meta name="article:publisher" content="https://www.talentcure.com/" />
      
      {/* Enhanced Mobile Support */}
      <meta name="apple-touch-fullscreen" content="yes" />
      <meta name="apple-mobile-web-app-title" content="TalentCure" />
      <meta name="application-name" content="TalentCure Healthcare Recruitment" />
      
      {/* PWA Enhancement for SEO */}
      <meta name="theme-color" content="#2563eb" media="(prefers-color-scheme: light)" />
      <meta name="theme-color" content="#1e40af" media="(prefers-color-scheme: dark)" />
    </Helmet>
  );
};

export default SEOOptimizer;
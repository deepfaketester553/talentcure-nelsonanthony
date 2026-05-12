
import { Helmet } from "react-helmet-async";

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: string;
  twitterCard?: string;
  structuredData?: object | object[];
  noindex?: boolean;
  nofollow?: boolean;
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
  articleSection?: string;
  locale?: string;
  alternateUrls?: Array<{hreflang: string; href: string}>;
}

const SEOHead = ({
  title = "AI Healthcare Recruitment Platform | Hire Nurses & Doctors 70% Faster",
  description = "Transform your healthcare recruitment with TalentCure's AI-powered platform. Hire verified nurses, physicians & allied health professionals in the U.S. faster and more efficiently.",
  keywords = "hire healthcare professionals in the u.s., AI healthcare recruiting, healthcare recruitment platform, medical staff recruitment, applicant tracking system, recruitment automation software",
  canonicalUrl,
  ogImage = "https://www.talentcure.com/lovable-uploads/22a77d17-2f7a-4872-a3ba-69eb5df8d08e.png",
  ogType = "website",
  twitterCard = "summary_large_image",
  structuredData,
  noindex = false,
  nofollow = false,
  author = "TalentCure",
  publishedTime,
  modifiedTime,
  articleSection,
  locale = "en_US",
  alternateUrls = []
}: SEOHeadProps) => {
  const currentUrl = canonicalUrl || `https://www.talentcure.com${window.location.pathname}`;
  
  // Ensure title is within optimal length (50-60 characters)
  const optimizedTitle = title.length > 60 ? title.substring(0, 57) + "..." : title;
  
  // Ensure description is within optimal length (150-160 characters)
  const optimizedDescription = description.length > 155 ? description.substring(0, 152) + "..." : description;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{optimizedTitle}</title>
      <meta name="description" content={optimizedDescription} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <meta name="robots" content={`${noindex ? 'noindex' : 'index'},${nofollow ? 'nofollow' : 'follow'},max-snippet:-1,max-image-preview:large,max-video-preview:-1`} />
      <meta name="googlebot" content={`${noindex ? 'noindex' : 'index'},${nofollow ? 'nofollow' : 'follow'},max-snippet:-1,max-image-preview:large,max-video-preview:-1`} />
      <meta name="bingbot" content={`${noindex ? 'noindex' : 'index'},${nofollow ? 'nofollow' : 'follow'}`} />
      
      {/* Viewport and Mobile */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0, shrink-to-fit=no" />
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      <meta name="format-detection" content="telephone=no" />
      
      {/* Language and Locale */}
      <meta property="og:locale" content={locale} />
      <meta name="language" content="English" />
      <html lang="en" />
      
      {/* Canonical URL */}
      <link rel="canonical" href={currentUrl} />
      
      {/* Alternate URLs for internationalization */}
      {alternateUrls.map((alt, index) => (
        <link key={index} rel="alternate" hrefLang={alt.hreflang} href={alt.href} />
      ))}
      
      {/* Enhanced Resource Hints for Performance */}
      <link rel="preload" as="image" href={ogImage} />
      <link rel="preload" as="font" href="/fonts/main.woff2" type="font/woff2" crossOrigin="anonymous" />
      <link rel="dns-prefetch" href="https://api.factors.ai" />
      <link rel="dns-prefetch" href="https://app.factors.ai" />
      <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
      <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="prefetch" href="/healthcare-recruitment-platform" />
      <link rel="prefetch" href="/pricing" />
      <link rel="prefetch" href="/candidates" />
      <link rel="preload" as="script" href="/js/critical.js" />
      <link rel="modulepreload" href="/src/main.tsx" />
      
      {/* Favicon and Icons */}
      <link rel="icon" type="image/svg+xml" href="/logos/talentcure-icon-new.svg" />
      <link rel="icon" type="image/png" sizes="32x32" href="/logos/talentcure-icon-only.svg" />
      <link rel="icon" type="image/png" sizes="16x16" href="/logos/talentcure-icon-only.svg" />
      <link rel="apple-touch-icon" sizes="180x180" href="/logos/talentcure-icon-only.svg" />
      <link rel="manifest" href="/manifest.json" />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={optimizedTitle} />
      <meta property="og:description" content={optimizedDescription} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={optimizedTitle} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:site_name" content="TalentCure" />
      
      {/* Article specific Open Graph tags */}
      {ogType === "article" && (
        <>
          {publishedTime && <meta property="article:published_time" content={publishedTime} />}
          {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
          {author && <meta property="article:author" content={author} />}
          {articleSection && <meta property="article:section" content={articleSection} />}
          <meta property="article:tag" content="healthcare recruitment" />
          <meta property="article:tag" content="AI recruiting" />
          <meta property="article:tag" content="medical staffing" />
        </>
      )}
      
      {/* Twitter Card */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={optimizedTitle} />
      <meta name="twitter:description" content={optimizedDescription} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={optimizedTitle} />
      <meta name="twitter:site" content="@talent_cure" />
      <meta name="twitter:creator" content="@talent_cure" />
      <meta name="twitter:domain" content="talentcure.com" />
      
      {/* Additional SEO Meta Tags */}
      <meta name="theme-color" content="#2563eb" />
      <meta name="msapplication-TileColor" content="#2563eb" />
      <meta name="msapplication-config" content="/browserconfig.xml" />
      <meta name="application-name" content="TalentCure" />
      <meta name="generator" content="React + Vite" />
      <meta name="rating" content="General" />
      <meta name="distribution" content="Global" />
      <meta name="revisit-after" content="7 days" />
      <meta name="coverage" content="Worldwide" />
      <meta name="target" content="all" />
      <meta name="audience" content="Healthcare Employers" />
      <meta name="subject" content="Healthcare Recruitment Platform" />
      <meta name="classification" content="Business" />
      <meta name="category" content="Healthcare Technology" />
      <meta name="news_keywords" content="healthcare recruitment, AI recruiting, medical staffing, nurse hiring, physician recruitment" />
      <meta name="article:publisher" content="https://www.talentcure.com/" />
      
      {/* Enhanced Performance Hints */}
      <meta name="resource-type" content="document" />
      <meta name="HandheldFriendly" content="true" />
      <meta name="MobileOptimized" content="width" />
      <meta httpEquiv="Accept-CH" content="DPR, Viewport-Width, Width" />
      <meta httpEquiv="Cache-Control" content="public, max-age=3600" />
      
      {/* Geographic targeting */}
      <meta name="geo.region" content="US" />
      <meta name="geo.country" content="United States" />
      <meta name="geo.placename" content="United States" />
      
      {/* Rich Snippets Support */}
      <meta property="business:contact_data:street_address" content="8 The Green, Ste A" />
      <meta property="business:contact_data:locality" content="Dover" />
      <meta property="business:contact_data:region" content="DE" />
      <meta property="business:contact_data:postal_code" content="19901" />
      <meta property="business:contact_data:country_name" content="United States" />
      
      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(Array.isArray(structuredData) ? structuredData : [structuredData], null, 0)}
        </script>
      )}
      
      {/* Security Headers */}
      <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
      <meta httpEquiv="X-Frame-Options" content="DENY" />
      <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
      <meta httpEquiv="Referrer-Policy" content="strict-origin-when-cross-origin" />
      <meta httpEquiv="Permissions-Policy" content="geolocation=(), microphone=(), camera=()" />
      
      {/* Performance Hints */}
      <meta httpEquiv="Accept-CH" content="DPR, Viewport-Width, Width" />
      
      {/* Sitemap and SEO Discovery */}
      <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
      <link rel="alternate" type="application/rss+xml" title="TalentCure Healthcare Recruitment Blog" href="/rss.xml" />
      
      {/* Enhanced Core Web Vitals Support */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes" />
      <meta httpEquiv="x-dns-prefetch-control" content="on" />
    </Helmet>
  );
};

export default SEOHead;

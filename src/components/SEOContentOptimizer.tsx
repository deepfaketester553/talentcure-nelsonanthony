import { useEffect } from 'react';

const SEOContentOptimizer = () => {
  useEffect(() => {
    // Optimize page content for SEO
    const optimizeContent = () => {
      // Add skip navigation link for accessibility
      const skipLink = document.createElement('a');
      skipLink.href = '#main-content';
      skipLink.textContent = 'Skip to main content';
      skipLink.className = 'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded';
      document.body.insertBefore(skipLink, document.body.firstChild);

      // Add lang attribute to html if missing
      if (!document.documentElement.lang) {
        document.documentElement.lang = 'en';
      }

      // Ensure all images have proper alt attributes
      const images = document.querySelectorAll('img:not([alt])');
      images.forEach((img) => {
        const imgElement = img as HTMLImageElement;
        imgElement.setAttribute('alt', '');
        console.warn('Image missing alt attribute:', imgElement.src);
      });

      // Add proper ARIA labels to interactive elements
      const buttons = document.querySelectorAll('button:not([aria-label]):not([aria-labelledby])');
      buttons.forEach((button, index) => {
        if (!button.textContent?.trim()) {
          button.setAttribute('aria-label', `Button ${index + 1}`);
        }
      });

      // Optimize heading structure
      const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
      let hasH1 = false;
      let lastLevel = 0;

      headings.forEach(heading => {
        const level = parseInt(heading.tagName[1]);
        
        if (level === 1) {
          if (hasH1) {
            console.warn('Multiple H1 tags found. Should only have one per page for SEO.');
          }
          hasH1 = true;
        }
        
        if (level > lastLevel + 1) {
          console.warn(`Heading level jump detected: ${heading.tagName} after H${lastLevel}. This may affect SEO.`);
        }
        
        lastLevel = level;
      });

      if (!hasH1) {
        console.warn('No H1 tag found on page. This is important for SEO.');
      }
    };

    // Run optimization after DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', optimizeContent);
    } else {
      optimizeContent();
    }

    return () => {
      document.removeEventListener('DOMContentLoaded', optimizeContent);
    };
  }, []);

  return null; // This component doesn't render anything
};

export default SEOContentOptimizer;
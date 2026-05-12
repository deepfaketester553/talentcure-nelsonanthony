// Performance optimization utilities for SEO

export const measurePerformance = () => {
  if (typeof window === 'undefined') return;

  // Core Web Vitals measurement
  const measureCoreWebVitals = () => {
    // First Contentful Paint (FCP)
    const paintEntries = performance.getEntriesByType('paint');
    const fcp = paintEntries.find(entry => entry.name === 'first-contentful-paint');
    
    // Largest Contentful Paint (LCP)
    let lcp = 0;
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      lcp = lastEntry.startTime;
    });
    
    try {
      observer.observe({ entryTypes: ['largest-contentful-paint'] });
    } catch (e) {
      // LCP not supported in this browser
    }

    return {
      fcp: fcp?.startTime || 0,
      lcp,
    };
  };

  // Time to First Byte (TTFB)
  const measureTTFB = () => {
    const navigationEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    if (navigationEntry) {
      return navigationEntry.responseStart - navigationEntry.fetchStart;
    }
    return 0;
  };

  // DOM Content Loaded
  const measureDOMContentLoaded = () => {
    const navigationEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    if (navigationEntry) {
      return navigationEntry.domContentLoadedEventEnd - navigationEntry.fetchStart;
    }
    return 0;
  };

  // Page Load Time
  const measurePageLoadTime = () => {
    const navigationEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    if (navigationEntry) {
      return navigationEntry.loadEventEnd - navigationEntry.fetchStart;
    }
    return 0;
  };

  return {
    ...measureCoreWebVitals(),
    ttfb: measureTTFB(),
    domContentLoaded: measureDOMContentLoaded(),
    pageLoadTime: measurePageLoadTime(),
  };
};

// Preload critical resources
export const preloadCriticalResources = () => {
  const criticalResources = [
    // Critical fonts
    '/fonts/inter-var.woff2',
    // Critical images
    '/lovable-uploads/f3f2739e-ae10-45c9-99d3-5e267ac2685b.png',
    // Critical CSS (already handled in index.html)
  ];

  criticalResources.forEach(resource => {
    const link = document.createElement('link');
    link.rel = 'preload';
    
    if (resource.includes('.woff2')) {
      link.as = 'font';
      link.type = 'font/woff2';
      link.crossOrigin = 'anonymous';
    } else if (resource.includes('.png') || resource.includes('.jpg') || resource.includes('.webp')) {
      link.as = 'image';
    }
    
    link.href = resource;
    document.head.appendChild(link);
  });
};

// Optimize images for lazy loading
export const optimizeImages = () => {
  const images = document.querySelectorAll('img[data-src]');
  
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target as HTMLImageElement;
          const src = img.dataset.src;
          if (src) {
            img.src = src;
            img.removeAttribute('data-src');
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
          }
        }
      });
    }, {
      rootMargin: '50px 0px',
      threshold: 0.01
    });

    images.forEach(img => imageObserver.observe(img));
  }
};

// Resource hints for better performance
export const addResourceHints = () => {
  const hints = [
    { rel: 'dns-prefetch', href: 'https://fonts.googleapis.com' },
    { rel: 'dns-prefetch', href: 'https://fonts.gstatic.com' },
    { rel: 'dns-prefetch', href: 'https://api.factors.ai' },
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
  ];

  hints.forEach(hint => {
    const existingHint = document.querySelector(`link[rel="${hint.rel}"][href="${hint.href}"]`);
    if (!existingHint) {
      const link = document.createElement('link');
      link.rel = hint.rel;
      link.href = hint.href;
      if (hint.crossOrigin) {
        link.crossOrigin = hint.crossOrigin;
      }
      document.head.appendChild(link);
    }
  });
};

// Initialize performance monitoring
export const initPerformanceMonitoring = () => {
  if (typeof window === 'undefined') return;

  // Monitor performance on page load
  window.addEventListener('load', () => {
    setTimeout(() => {
      const metrics = measurePerformance();
      
      // Log performance metrics for monitoring
      console.log('Performance Metrics:', metrics);
      
      // Send to analytics if available
      if (typeof window !== 'undefined' && 'gtag' in window && typeof (window as any).gtag === 'function') {
        (window as any).gtag('event', 'page_load_metrics', {
          event_category: 'Performance',
          custom_parameter_1: metrics.ttfb,
          custom_parameter_2: metrics.fcp,
          custom_parameter_3: metrics.pageLoadTime,
        });
      }
      
      // Warn if performance is poor (affects SEO)
      if (metrics.ttfb > 600) {
        console.warn('TTFB is high:', metrics.ttfb, 'ms. This may affect SEO performance.');
      }
      
      if (metrics.fcp > 2500) {
        console.warn('FCP is slow:', metrics.fcp, 'ms. This may affect SEO performance.');
      }
      
      if (metrics.pageLoadTime > 3000) {
        console.warn('Page load time is slow:', metrics.pageLoadTime, 'ms. This may affect SEO rankings.');
      }
    }, 1000);
  });

  // Initialize optimizations
  preloadCriticalResources();
  addResourceHints();
  optimizeImages();
};
export const getOrganizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "TalentCure",
  "alternateName": "Vyona One Technologies Pvt Ltd",
  "url": "https://www.talentcure.com",
  "logo": "https://www.talentcure.com/assets/logo.png",
  "image": "https://www.talentcure.com/assets/logo.png",
  "description": "TalentCure is an AI-powered healthcare recruitment platform that helps U.S. employers hire verified nurses, physicians, allied health staff, and locum tenens professionals faster and more efficiently.",
  "foundingDate": "2023",
  "numberOfEmployees": "11-50",
  "industry": "Healthcare Technology",
  "keywords": "healthcare recruitment, AI recruiting, medical staffing, nurse hiring, physician recruitment",
  "sameAs": [
    "https://www.linkedin.com/company/talentcure"
  ],
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "email": "contact@talentcure.com",
      "areaServed": "US",
      "availableLanguage": "English"
    },
    {
      "@type": "ContactPoint",
      "email": "privacy@talentcure.com",
      "contactType": "privacy",
      "areaServed": "US",
      "availableLanguage": "English"
    }
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "8 The Green, Ste A",
    "addressLocality": "Dover",
    "addressRegion": "DE",
    "postalCode": "19901",
    "addressCountry": "US"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5.0",
    "reviewCount": "47",
    "bestRating": "5",
    "worstRating": "1"
  }
});

export const getServiceSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "AI Healthcare Recruiting Platform",
  "description": "Advanced healthcare recruitment platform using AI to hire nurses, physicians, and allied health professionals in the U.S. 70% faster than traditional methods.",
  "provider": {
    "@type": "Organization",
    "name": "TalentCure",
    "url": "https://www.talentcure.com"
  },
  "serviceType": "Healthcare Recruitment Software",
  "category": "Business Software",
  "audience": {
    "@type": "BusinessAudience",
    "audienceType": "Healthcare Facilities"
  },
  "areaServed": {
    "@type": "Country",
    "name": "United States"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Healthcare Recruitment Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Nurse Recruitment",
          "description": "AI-powered nurse hiring platform"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service", 
          "name": "Physician Recruitment",
          "description": "Doctor and specialist hiring platform"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Allied Health Recruitment", 
          "description": "Therapists and technologists hiring platform"
        }
      }
    ]
  }
});

export const getSoftwareApplicationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "TalentCure Healthcare Recruitment Platform",
  "description": "AI-powered healthcare recruiting software for hiring medical professionals with automated screening, credential verification, and smart matching.",
  "applicationCategory": "BusinessApplication",
  "applicationSubCategory": "Human Resources Software",
  "operatingSystem": "Web Browser",
  "softwareVersion": "2.0",
  "releaseNotes": "Enhanced AI matching and improved user experience",
  "datePublished": "2023-01-01",
  "dateModified": new Date().toISOString().split('T')[0],
  "author": {
    "@type": "Organization",
    "name": "TalentCure"
  },
  "publisher": {
    "@type": "Organization", 
    "name": "TalentCure"
  },
  "offers": {
    "@type": "Offer",
    "price": "Contact for pricing",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "validFrom": "2023-01-01"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5.0",
    "reviewCount": "47",
    "bestRating": "5",
    "worstRating": "1"
  },
  "featureList": [
    "AI-powered candidate matching",
    "Automated credential verification", 
    "Video interview scheduling",
    "Compliance tracking",
    "Real-time analytics",
    "Mobile-responsive platform"
  ]
});

export const getFAQPageSchema = () => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How does AI healthcare recruiting work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "TalentCure's AI healthcare recruiting platform uses advanced algorithms to match healthcare professionals with job requirements, analyzing skills, experience, certifications, and location preferences to find the best candidates 70% faster than traditional methods."
      }
    },
    {
      "@type": "Question", 
      "name": "How much does AI recruiting platform cost compared to traditional agencies?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "TalentCure charges only 5% placement fee compared to 15-30% charged by traditional healthcare recruitment agencies, providing 70% cost savings while delivering faster results."
      }
    },
    {
      "@type": "Question",
      "name": "What types of healthcare professionals can I hire?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our platform helps hire nurses (RN, LPN, CNA), physicians, allied health professionals (therapists, technologists), locum tenens staff, and travel healthcare professionals across all medical specialties in the United States."
      }
    },
    {
      "@type": "Question",
      "name": "How fast can I hire healthcare professionals with AI recruiting?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "TalentCure's AI healthcare recruiting platform reduces hiring time from 4-8 weeks to 1-3 weeks, enabling healthcare facilities to fill critical positions 50% faster than traditional recruitment methods."
      }
    },
    {
      "@type": "Question",
      "name": "Is TalentCure HIPAA compliant?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "While TalentCure is not a HIPAA-covered entity, our infrastructure and data practices are HIPAA-friendly, built with healthcare-grade privacy, access controls, and audit-readiness to meet healthcare industry standards."
      }
    },
    {
      "@type": "Question",
      "name": "Do you verify healthcare professional credentials?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, TalentCure automatically verifies nursing licenses, medical certifications, background checks, and other credentials during the recruitment process to ensure all candidates are qualified and ready to work."
      }
    }
  ]
});

export const getBreadcrumbSchema = (items: Array<{name: string, url?: string}>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url || `https://www.talentcure.com${window.location.pathname}`
  }))
});

export const getJobPostingSchema = () => ({
  "@context": "https://schema.org",
  "@type": "JobPosting",
  "title": "Healthcare Professionals - Multiple Positions Available",
  "description": "Join our network of healthcare professionals. Opportunities available for nurses, physicians, and allied health staff across the United States.",
  "hiringOrganization": {
    "@type": "Organization",
    "name": "TalentCure Network",
    "sameAs": "https://www.talentcure.com",
    "logo": "https://www.talentcure.com/assets/logo.png"
  },
  "jobLocation": {
    "@type": "Place",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "US"
    }
  },
  "employmentType": ["FULL_TIME", "PART_TIME", "CONTRACTOR"],
  "industry": "Healthcare",
  "occupationalCategory": "Healthcare",
  "workHours": "Flexible",
  "qualifications": "Valid healthcare license and certification",
  "responsibilities": "Provide quality patient care in accordance with professional standards",
  "skills": "Clinical expertise, communication, teamwork",
  "datePosted": new Date().toISOString().split('T')[0]
});

export const getWebPageSchema = (title: string, description: string, url: string) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": title,
  "description": description,
  "url": url,
  "inLanguage": "en-US",
  "isPartOf": {
    "@type": "WebSite",
    "name": "TalentCure",
    "url": "https://www.talentcure.com"
  },
  "author": {
    "@type": "Organization",
    "name": "TalentCure"
  },
  "publisher": {
    "@type": "Organization",
    "name": "TalentCure"
  },
  "datePublished": new Date().toISOString().split('T')[0],
  "dateModified": new Date().toISOString().split('T')[0]
});

export const getLocalBusinessSchema = () => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "TalentCure",
  "image": "https://www.talentcure.com/assets/logo.png",
  "email": "contact@talentcure.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "8 The Green, Ste A",
    "addressLocality": "Dover",
    "addressRegion": "DE",
    "postalCode": "19901",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "39.158168",
    "longitude": "-75.524368"
  },
  "url": "https://www.talentcure.com",
  "sameAs": [
    "https://www.linkedin.com/company/talentcure"
  ],
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday", 
      "Wednesday",
      "Thursday",
      "Friday"
    ],
    "opens": "09:00",
    "closes": "17:00"
  },
  "priceRange": "$$"
});

export const getHowToSchema = () => ({
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Hire Healthcare Professionals in the USA",
  "description": "Step-by-step guide to hiring qualified healthcare professionals using AI-powered recruitment platform",
  "image": "https://www.talentcure.com/lovable-uploads/22a77d17-2f7a-4872-a3ba-69eb5df8d08e.png",
  "totalTime": "PT30M",
  "estimatedCost": {
    "@type": "MonetaryAmount",
    "currency": "USD",
    "value": "0"
  },
  "supply": [
    {
      "@type": "HowToSupply",
      "name": "TalentCure Platform Access"
    },
    {
      "@type": "HowToSupply", 
      "name": "Job Requirements"
    }
  ],
  "tool": [
    {
      "@type": "HowToTool",
      "name": "AI Matching Algorithm"
    }
  ],
  "step": [
    {
      "@type": "HowToStep",
      "name": "Create Job Posting",
      "text": "Define your healthcare job requirements including specialty, experience level, and location",
      "url": "https://www.talentcure.com/healthcare-recruitment-platform",
      "image": "https://www.talentcure.com/lovable-uploads/22a77d17-2f7a-4872-a3ba-69eb5df8d08e.png"
    },
    {
      "@type": "HowToStep",
      "name": "AI Candidate Matching",
      "text": "Our AI algorithm matches qualified healthcare professionals based on credentials and requirements",
      "url": "https://www.talentcure.com/healthcare-recruitment-platform",
      "image": "https://www.talentcure.com/lovable-uploads/22a77d17-2f7a-4872-a3ba-69eb5df8d08e.png"
    },
    {
      "@type": "HowToStep",
      "name": "Review and Interview",
      "text": "Review matched candidates and conduct interviews with pre-verified healthcare professionals",
      "url": "https://www.talentcure.com/healthcare-recruitment-platform",
      "image": "https://www.talentcure.com/lovable-uploads/22a77d17-2f7a-4872-a3ba-69eb5df8d08e.png"
    }
  ]
});

export const getVideoObjectSchema = () => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "name": "TalentCure Healthcare Recruitment Platform Demo",
  "description": "See how TalentCure's AI platform helps hire healthcare professionals 70% faster",
  "thumbnailUrl": "https://www.talentcure.com/lovable-uploads/22a77d17-2f7a-4872-a3ba-69eb5df8d08e.png",
  "uploadDate": new Date().toISOString().split('T')[0],
  "duration": "PT5M",
  "contentUrl": "https://www.talentcure.com/demo-video",
  "embedUrl": "https://www.talentcure.com/embed/demo",
  "publisher": {
    "@type": "Organization",
    "name": "TalentCure",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.talentcure.com/lovable-uploads/22a77d17-2f7a-4872-a3ba-69eb5df8d08e.png"
    }
  }
});

export const getArticleSchema = (title: string, description: string, url: string, publishedTime: string, modifiedTime?: string) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": title,
  "description": description,
  "image": "https://www.talentcure.com/lovable-uploads/22a77d17-2f7a-4872-a3ba-69eb5df8d08e.png",
  "author": {
    "@type": "Organization",
    "name": "TalentCure",
    "url": "https://www.talentcure.com"
  },
  "publisher": {
    "@type": "Organization",
    "name": "TalentCure",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.talentcure.com/lovable-uploads/22a77d17-2f7a-4872-a3ba-69eb5df8d08e.png",
      "width": 200,
      "height": 60
    }
  },
  "datePublished": publishedTime,
  "dateModified": modifiedTime || publishedTime,
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": url
  },
  "articleSection": "Healthcare Recruitment",
  "keywords": "healthcare recruitment, AI recruiting, medical staffing, nurse hiring"
});

export const getReviewSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Review",
  "itemReviewed": {
    "@type": "SoftwareApplication",
    "name": "TalentCure Healthcare Recruitment Platform"
  },
  "reviewRating": {
    "@type": "Rating",
    "ratingValue": "5",
    "bestRating": "5"
  },
  "author": {
    "@type": "Organization",
    "name": "Healthcare Facilities"
  },
  "reviewBody": "TalentCure has revolutionized our healthcare hiring process. We're able to find qualified nurses and physicians 70% faster than traditional methods."
});

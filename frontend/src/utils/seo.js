import siteConfig from "../config/siteConfig";

/**
 * Merge passed SEO options with global site defaults.
 */
export function mergeSEO(props = {}) {
  const title = props.title
    ? (props.title.includes(siteConfig.siteName) ? props.title : `${props.title} | ${siteConfig.siteName}`)
    : siteConfig.defaultTitle;

  const metaTitle = props.metaTitle || title;
  const description = props.description || siteConfig.defaultDescription;
  
  let keywords = siteConfig.defaultKeywords;
  if (props.keywords) {
    if (Array.isArray(props.keywords)) {
      keywords = props.keywords;
    } else if (typeof props.keywords === "string") {
      keywords = props.keywords.split(",").map((k) => k.trim());
    }
  }

  const author = props.author || siteConfig.defaultAuthor;
  const image = props.image || siteConfig.ogImage;
  const type = props.type || "website";
  const robots = props.robots || (props.noIndex ? (props.noFollow ? "noindex, nofollow" : "noindex, follow") : siteConfig.defaultRobots);
  const canonical = buildCanonical(props.canonical);
  const locale = props.locale || siteConfig.locale;
  const language = props.language || siteConfig.language;
  const section = props.section || "Education";
  const tags = Array.isArray(props.tags) ? props.tags : (props.tags ? [props.tags] : []);

  return {
    title,
    metaTitle,
    description,
    keywords: keywords.join(", "),
    author,
    image,
    type,
    robots,
    canonical,
    locale,
    language,
    section,
    tags,
    publishedTime: props.publishedTime,
    modifiedTime: props.modifiedTime,
    jsonLd: props.jsonLd,
    schemaType: props.schemaType,
    breadcrumb: props.breadcrumb
  };
}

/**
 * Builds absolute canonical URL
 */
export function buildCanonical(canonicalPath = "") {
  if (!canonicalPath) {
    if (typeof window !== "undefined") {
      return window.location.href.split("?")[0].split("#")[0];
    }
    return siteConfig.siteUrl;
  }
  if (canonicalPath.startsWith("http://") || canonicalPath.startsWith("https://")) {
    return canonicalPath;
  }
  const cleanPath = canonicalPath.startsWith("/") ? canonicalPath : `/${canonicalPath}`;
  return `${siteConfig.siteUrl}${cleanPath}`;
}

/**
 * Generates key meta tags dictionary
 */
export function buildMeta(seoData) {
  return [
    { name: "description", content: seoData.description },
    { name: "keywords", content: seoData.keywords },
    { name: "author", content: seoData.author },
    { name: "robots", content: seoData.robots },
    { name: "theme-color", content: siteConfig.themeColor },
    { name: "application-name", content: siteConfig.siteName },
    { name: "apple-mobile-web-app-title", content: siteConfig.siteName },
    { name: "apple-mobile-web-app-capable", content: "yes" },
    { name: "apple-mobile-web-app-status-bar-style", content: "default" },
    { name: "format-detection", content: "telephone=no" },
    { name: "mobile-web-app-capable", content: "yes" },
    { name: "referrer", content: "origin-when-cross-origin" },
    
    // Open Graph
    { property: "og:title", content: seoData.metaTitle },
    { property: "og:description", content: seoData.description },
    { property: "og:image", content: seoData.image },
    { property: "og:url", content: seoData.canonical },
    { property: "og:type", content: seoData.type },
    { property: "og:site_name", content: siteConfig.siteName },
    { property: "og:locale", content: seoData.locale },

    // Twitter
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: seoData.metaTitle },
    { name: "twitter:description", content: seoData.description },
    { name: "twitter:image", content: seoData.image },
    { name: "twitter:site", content: siteConfig.twitterSite },
    { name: "twitter:creator", content: siteConfig.twitterHandle }
  ];
}

/**
 * Generates BreadcrumbList structured data schema
 */
export function buildBreadcrumb(items = []) {
  if (!items || items.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url ? buildCanonical(item.url) : undefined
    }))
  };
}

/**
 * Generates Structured Data schemas (Organization, Website, WebPage, Article, FAQ, Course, Person, VideoObject)
 */
export function buildSchema(type, data = {}, seoData = {}) {
  const baseUrl = siteConfig.siteUrl;

  switch (type) {
    case "Organization":
      return {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": siteConfig.organizationName || siteConfig.siteName,
        "url": baseUrl,
        "logo": siteConfig.logoUrl,
        "sameAs": siteConfig.sameAs,
        "contactPoint": {
          "@type": "ContactPoint",
          "email": siteConfig.contactEmail,
          "contactType": "customer service"
        }
      };

    case "Website":
      return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": siteConfig.siteName,
        "url": baseUrl,
        "potentialAction": {
          "@type": "SearchAction",
          "target": `${baseUrl}/search?q={search_term_string}`,
          "query-input": "required name=search_term_string"
        }
      };

    case "WebPage":
      return {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": seoData.metaTitle || data.title,
        "description": seoData.description || data.description,
        "url": seoData.canonical,
        "publisher": {
          "@type": "Organization",
          "name": siteConfig.siteName,
          "logo": {
            "@type": "ImageObject",
            "url": siteConfig.logoUrl
          }
        }
      };

    case "Article":
      return {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": data.title || seoData.metaTitle,
        "description": data.description || seoData.description,
        "image": data.image || seoData.image,
        "author": {
          "@type": "Person",
          "name": data.authorName || seoData.author
        },
        "publisher": {
          "@type": "Organization",
          "name": siteConfig.siteName,
          "logo": {
            "@type": "ImageObject",
            "url": siteConfig.logoUrl
          }
        },
        "datePublished": seoData.publishedTime || data.publishedTime,
        "dateModified": seoData.modifiedTime || data.modifiedTime || seoData.publishedTime
      };

    case "FAQ":
      return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": (data.faqs || []).map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      };

    case "Course":
      return {
        "@context": "https://schema.org",
        "@type": "Course",
        "name": data.title || seoData.metaTitle,
        "description": data.description || seoData.description,
        "provider": {
          "@type": "Organization",
          "name": siteConfig.siteName,
          "sameAs": baseUrl
        }
      };

    case "Person":
      return {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": data.name || "Student Creator",
        "jobTitle": data.title || "Learner",
        "image": data.image || seoData.image
      };

    case "VideoObject":
      return {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        "name": data.title || seoData.metaTitle,
        "description": data.description || seoData.description,
        "thumbnailUrl": [data.thumbnailUrl || seoData.image],
        "uploadDate": data.uploadDate || new Date().toISOString()
      };

    default:
      return null;
  }
}

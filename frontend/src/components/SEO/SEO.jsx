import React, { useEffect } from "react";
import { mergeSEO, buildMeta, buildSchema, buildBreadcrumb } from "../../utils/seo";

export function SEO(props) {
  const seo = mergeSEO(props);

  useEffect(() => {
    // 1. Set document title
    document.title = seo.title;

    // 2. Set or update html lang attribute
    document.documentElement.lang = seo.language || "en";

    // 3. Helper to update/create meta tag
    const updateMeta = (selector, attrName, attrValue, content) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attrName, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    // 4. Update basic and social meta tags
    const metaTags = buildMeta(seo);
    metaTags.forEach((meta) => {
      if (meta.name) {
        updateMeta(`meta[name="${meta.name}"]`, "name", meta.name, meta.content);
      } else if (meta.property) {
        updateMeta(`meta[property="${meta.property}"]`, "property", meta.property, meta.content);
      }
    });

    // 5. Article specific meta tags if applicable
    if (seo.publishedTime) {
      updateMeta('meta[property="article:published_time"]', "property", "article:published_time", seo.publishedTime);
    }
    if (seo.modifiedTime) {
      updateMeta('meta[property="article:modified_time"]', "property", "article:modified_time", seo.modifiedTime);
    }
    if (seo.section) {
      updateMeta('meta[property="article:section"]', "property", "article:section", seo.section);
    }

    // 6. Canonical link tag
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", seo.canonical);

    // 7. JSON-LD Structured Data
    const schemas = [];

    // Custom or built-in schema
    if (props.jsonLd) {
      schemas.push(props.jsonLd);
    }

    if (props.schemaType) {
      const generatedSchema = buildSchema(props.schemaType, props.schemaData || {}, seo);
      if (generatedSchema) schemas.push(generatedSchema);
    }

    if (props.breadcrumb) {
      const breadcrumbSchema = buildBreadcrumb(props.breadcrumb);
      if (breadcrumbSchema) schemas.push(breadcrumbSchema);
    }

    // Always add WebSite schema as baseline fallback if no custom jsonLd
    if (schemas.length === 0) {
      const defaultPageSchema = buildSchema("WebPage", {}, seo);
      if (defaultPageSchema) schemas.push(defaultPageSchema);
    }

    // Remove existing app SEO json-ld scripts
    const existingScripts = document.querySelectorAll("script[data-seo='jsonld']");
    existingScripts.forEach((script) => script.remove());

    // Inject JSON-LD scripts
    schemas.forEach((schema, idx) => {
      const script = document.createElement("script");
      script.setAttribute("type", "application/ld+json");
      script.setAttribute("data-seo", "jsonld");
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });

  }, [
    seo.title,
    seo.metaTitle,
    seo.description,
    seo.keywords,
    seo.canonical,
    seo.image,
    seo.type,
    seo.robots,
    seo.author,
    seo.publishedTime,
    seo.modifiedTime,
    seo.language,
    props.jsonLd,
    props.schemaType,
    props.breadcrumb
  ]);

  return null;
}

export default SEO;

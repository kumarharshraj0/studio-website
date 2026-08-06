import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function SEO({ title, description, keywords, type = 'website' }) {
  const siteName = "Modish Wear - Premium Streetwear";
  const fullTitle = title ? `${title} | ${siteName}` : siteName;

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Modish Wear",
    "url": "https://modishwear.in",
    "description": description || "Trendy and seasonal collections for formal and casual wear. Budget friendly with good quality garments.",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://modishwear.in/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || "Shop the latest streetwear and premium clothing at Modish Wear."} />
      <meta name="keywords" content={keywords || "modish wear, clothing, fashion, streetwear, buy clothes online, menswear, womenswear"} />
      
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Modish Wear" />
      
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
}

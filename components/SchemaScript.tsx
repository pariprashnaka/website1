import { homeFaqs, contactFaqs } from "@/lib/content";

const BASE = "https://www.systemfriendly.com";

export function FaqSchema({ faqs }: { faqs: { q: string; a: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export function BreadcrumbSchema({ items }: { items: { name: string; href: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${BASE}${item.href}`,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export function ArticleSchema({ title, description, url, datePublished, author }: { title: string; description: string; url: string; datePublished: string; author?: string }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `https://www.systemfriendly.com${url}`,
    datePublished,
    dateModified: datePublished,
    author: {
      "@type": "Organization",
      name: author || "SystemFriendly Labs",
      url: "https://www.systemfriendly.com",
    },
    publisher: {
      "@type": "Organization",
      name: "SystemFriendly Labs",
      url: "https://www.systemfriendly.com",
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export function ProductSchema({ name, description, url, features, category, os }: {
  name: string;
  description: string;
  url: string;
  features?: string[];
  category?: string;
  os?: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    url: `${BASE}${url}`,
    applicationCategory: category || "BusinessApplication",
    operatingSystem: os || "Web, Android",
    featureList: features ? features.join(", ") : undefined,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      priceSpecification: {
        "@type": "PriceSpecification",
        description: "Contact for pricing",
      },
    },
    provider: {
      "@type": "Organization",
      name: "SystemFriendly Labs",
      url: BASE,
      sameAs: ["https://www.systemfriendly.com"],
    },
    publisher: {
      "@type": "Organization",
      name: "SystemFriendly Labs",
      url: BASE,
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

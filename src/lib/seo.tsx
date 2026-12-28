import type { Metadata } from "next";

export type PageMetadataInput = {
  title: string;
  description: string;
  baseURL: string;
  path?: string;
  type?: "website" | "article";
  image?: string;
  publishedTime?: string;
  canonical?: string;
};

export function generatePageMetadata({
  title,
  description,
  baseURL,
  path = "",
  type = "website",
  image,
  publishedTime,
  canonical,
}: PageMetadataInput): Metadata {
  const normalizedBaseURL = baseURL.endsWith("/") ? baseURL.slice(0, -1) : baseURL;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const ogImage = image
    ? image.startsWith("http")
      ? image
      : `${image.startsWith("/") ? "" : "/"}${image}`
    : `/api/og/generate?title=${encodeURIComponent(title)}`;
  const url = canonical || `${normalizedBaseURL}${normalizedPath}`;
  const metadataBase = new URL(
    normalizedBaseURL.startsWith("https://") || normalizedBaseURL.startsWith("http://")
      ? normalizedBaseURL
      : `https://${normalizedBaseURL}`,
  );

  return {
    metadataBase,
    title,
    description,
    openGraph: {
      title,
      description,
      type,
      ...(publishedTime && type === "article" ? { publishedTime } : {}),
      url,
      images: [
        {
          url: ogImage,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

const schemaTypeMap = {
  website: "WebSite",
  article: "Article",
  blogPosting: "BlogPosting",
  techArticle: "TechArticle",
  webPage: "WebPage",
  organization: "Organization",
} as const;

export type JsonLdSchemaProps = {
  as: keyof typeof schemaTypeMap;
  title: string;
  description: string;
  baseURL: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
  image?: string;
  sameAs?: string[];
  author?: {
    name: string;
    url?: string;
    image?: string;
  };
};

export function JsonLdSchema({
  as,
  title,
  description,
  baseURL,
  path,
  datePublished,
  dateModified,
  image,
  sameAs = [],
  author,
}: JsonLdSchemaProps) {
  const normalizedBaseURL = baseURL.endsWith("/") ? baseURL.slice(0, -1) : baseURL;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const imageUrl = image
    ? image.startsWith("http")
      ? image
      : `${normalizedBaseURL}${image.startsWith("/") ? image : `/${image}`}`
    : `${normalizedBaseURL}/api/og/generate?title=${encodeURIComponent(title)}`;
  const url = `${normalizedBaseURL}${normalizedPath}`;

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": schemaTypeMap[as],
    url,
    name: title,
    headline: title,
    description,
    image: imageUrl,
    sameAs: sameAs.filter(Boolean),
  };

  if (datePublished) schema.datePublished = datePublished;
  if (dateModified) schema.dateModified = dateModified;
  if (author) {
    schema.author = {
      "@type": "Person",
      name: author.name,
      ...(author.url ? { url: author.url } : {}),
      ...(author.image ? { image: author.image } : {}),
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}

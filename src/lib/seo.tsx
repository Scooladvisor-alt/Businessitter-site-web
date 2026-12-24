import type { Metadata } from "next";
import { site } from "@/content/site";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
};

/**
 * Image de partage commune (générée par app/opengraph-image.tsx). Elle est
 * redéclarée ici car l'Open Graph d'une page remplace celui de la mise en page.
 */
const shareImage = { url: "/opengraph-image", width: 1200, height: 630, alt: site.title };

/** Métadonnées d'une page (titre, description, URL canonique, Open Graph). */
export function pageMetadata({ title, description, path }: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.name,
      url: path,
      title: `${title} — ${site.name}`,
      description,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${site.name}`,
      description,
      images: [shareImage],
    },
  };
}

type JsonLdObject = Record<string, unknown>;

export function organizationJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organisation`,
    name: site.name,
    url: site.url,
    logo: `${site.url}/icon.svg`,
    description: site.description,
    slogan: site.tagline,
    knowsAbout: [
      "Intelligence artificielle",
      "Intégration de l'IA en entreprise",
      "IA pour les artisans et les métiers du terrain",
      "Automatisation administrative pour les artisans et les PME",
      "Agents IA",
      "Agents conversationnels et téléphoniques",
      "Automatisation des processus métiers",
      "Développement d'outils sur mesure",
      "Audit IA",
    ],
    ...(site.contact.email
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer service",
            email: site.contact.email,
            availableLanguage: ["French"],
            ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
          },
        }
      : {}),
  };
}

export function websiteJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#site`,
    name: site.name,
    url: site.url,
    inLanguage: site.language,
    publisher: { "@id": `${site.url}/#organisation` },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Accueil", path: "/" }, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function JsonLd({ data }: { data: JsonLdObject | JsonLdObject[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

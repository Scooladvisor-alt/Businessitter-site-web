import { fr, frDeep } from "@/lib/typography";

/**
 * Configuration générale du site.
 * Les coordonnées affichées sont lues depuis les variables d'environnement
 * publiques (voir .env.example) : rien n'est inventé si elles sont absentes.
 */

function normalizeUrl(value: string | undefined): string {
  const url = (value ?? "").trim().replace(/\/+$/, "");
  return url || "https://businessitter.com";
}

export const site = {
  name: "Businessitter",
  domain: "businessitter.com",
  url: normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL),
  locale: "fr_FR",
  language: "fr-FR",
  title: fr("Businessitter — L'IA pour les entreprises du terrain, de l'artisan à l'ETI"),
  description: fr(
    "Entreprises du terrain, déléguez l'administratif à l'IA : appels, devis, plannings, comptes rendus d'intervention, factures et relances. Businessitter accompagne les artisans, les PME et les ETI. Audit gratuit et sans engagement.",
  ),
  tagline: fr("L'intelligence artificielle doit s'adapter à votre métier. Pas l'inverse."),
  /** Version affichée en pied de page (segment mis en valeur entre astérisques). */
  footerTagline: fr("L'IA doit s'adapter à votre métier. *Pas l'inverse.*"),
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "antonin.silandre@businessitter.com",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || null,
  },
  /** Date de dernière mise à jour des contenus (plan du site). */
  updatedAt: "2026-12-22",
  /** Réalisation présentée sur la page d'accueil (URL à valider). */
  superCalendarUrl: process.env.NEXT_PUBLIC_SUPERCALENDAR_URL?.trim() || "https://supercalendar.fr",
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: readonly NavItem[] = frDeep([
  { label: "Notre approche", href: "/approche" },
  { label: "Solutions", href: "/solutions" },
  { label: "Réalisation", href: "/#realisation" },
  { label: "À propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
]);

export const legalNav: readonly NavItem[] = frDeep([
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Politique de confidentialité", href: "/confidentialite" },
  { label: "Gestion des cookies", href: "/cookies" },
  { label: "CGU", href: "/cgu" },
]);

export const footerNav: readonly NavItem[] = frDeep([
  { label: "Accueil", href: "/" },
  { label: "Notre approche", href: "/approche" },
  { label: "Solutions", href: "/solutions" },
  { label: "Réalisation", href: "/#realisation" },
  { label: "À propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
]);

export const cta = frDeep({
  primary: "Demander mon audit gratuit",
  secondary: "Découvrir notre approche",
  short: "Audit gratuit",
});

/** Chapitres de la page d'accueil (indicateur de progression). */
export const chapters = frDeep([
  { id: "accueil", label: "Accueil" },
  { id: "pour-qui", label: "Pour qui" },
  { id: "constat", label: "Le constat" },
  { id: "possibles", label: "Concrètement" },
  { id: "approche", label: "Notre approche" },
  { id: "transformation", label: "La transformation" },
  { id: "realisation", label: "Réalisation" },
  { id: "confiance", label: "Confiance" },
  { id: "questions", label: "Questions" },
  { id: "vision", label: "Vision" },
  { id: "audit", label: "Audit gratuit" },
]);

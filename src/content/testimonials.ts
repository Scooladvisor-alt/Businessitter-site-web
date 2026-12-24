import { frDeep } from "@/lib/typography";

/**
 * Témoignages clients.
 *
 * N'ajoutez ici que de vrais témoignages, avec l'accord de la personne
 * (idéalement écrit) pour publier son prénom, son métier et sa ville.
 * Tant que la liste est vide, la section n'apparaît nulle part sur le site.
 * `metier` (facultatif) : slug d'une page métier (src/content/metiers.ts) où
 * le témoignage est mis en avant ; sans `metier`, il s'affiche partout.
 *
 * Exemple :
 *   {
 *     quote: "Les mots exacts du client, sans les reformuler.",
 *     name: "Prénom N.",
 *     role: "Métier, ville",
 *     metier: "ramonage",
 *   },
 */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  metier?: string;
};

export const testimonials = frDeep([] as Testimonial[]);

export const testimonialsSection = frDeep({
  title: "Ils nous font *confiance*.",
});

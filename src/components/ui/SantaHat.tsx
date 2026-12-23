"use client";

import { useId, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";

/** Période des fêtes : du 1er décembre au 6 janvier (Épiphanie), à l'heure du visiteur. */
function isHolidaySeason(date: Date): boolean {
  const month = date.getMonth();
  return month === 11 || (month === 0 && date.getDate() <= 6);
}

const subscribe = () => () => {};

/**
 * Petit bonnet de Père Noël posé sur le coin d'un bouton. Affiché pendant les
 * fêtes seulement : il disparaît de lui-même après l'Épiphanie. Rendu côté
 * navigateur (la date du visiteur fait foi), purement décoratif.
 */
export function SantaHat({ className }: { className?: string }) {
  const visible = useSyncExternalStore(
    subscribe,
    () => isHolidaySeason(new Date()),
    () => false,
  );
  const id = useId().replace(/:/g, "");
  if (!visible) return null;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 56"
      className={cn("santa-hat pointer-events-none absolute overflow-visible", className)}
    >
      <defs>
        <linearGradient id={`${id}-red`} x1="0.15" y1="0.1" x2="0.85" y2="0.95">
          <stop offset="0" stopColor="#ff5a5f" />
          <stop offset="0.55" stopColor="#e0263a" />
          <stop offset="1" stopColor="#a50f24" />
        </linearGradient>
        <linearGradient id={`${id}-fur`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e6e2dc" />
        </linearGradient>
        <radialGradient id={`${id}-pompom`} cx="0.38" cy="0.32" r="0.7">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#ddd8d1" />
        </radialGradient>
      </defs>
      {/* Ombre portée sur le bouton */}
      <ellipse cx="31" cy="49" rx="23" ry="4" fill="rgb(0 0 0 / 0.18)" />
      {/* Bonnet */}
      <path d="M11 42 C 13 26, 25 11, 47 9 C 42 20, 44 31, 53 42 Z" fill={`url(#${id}-red)`} />
      <path
        d="M17 36 C 20 25, 28 16, 41 12.5"
        fill="none"
        stroke="rgb(255 255 255 / 0.35)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Bordure en fourrure */}
      <rect x="6" y="38" width="52" height="11" rx="5.5" fill={`url(#${id}-fur)`} />
      <path
        d="M11 43.5 h4 M20 42.5 h3 M28 44 h4 M37 42.8 h3 M45 43.8 h4"
        stroke="rgb(0 0 0 / 0.07)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Pompon */}
      <circle cx="47.5" cy="9" r="6.5" fill={`url(#${id}-pompom)`} />
    </svg>
  );
}

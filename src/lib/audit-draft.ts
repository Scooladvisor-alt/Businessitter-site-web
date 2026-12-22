/**
 * Brouillon de besoin saisi dans la zone « Et vous, qu'aimeriez-vous
 * automatiser ? ». Il pré-remplit le message du formulaire de demande
 * d'audit (aucune analyse automatique n'est effectuée).
 * Persistance : sessionStorage (durée de l'onglet uniquement).
 */

import type { CompanySizeKey } from "./audit";

const STORAGE_KEY = "businessitter:audit-draft";

type Listener = (value: string) => void;

let current: string | null = null;
const listeners = new Set<Listener>();

function read(): string {
  if (current !== null) return current;
  try {
    current = window.sessionStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    current = "";
  }
  return current;
}

export const auditDraft = {
  get(): string {
    if (typeof window === "undefined") return "";
    return read();
  },
  set(value: string) {
    current = value;
    try {
      if (value) window.sessionStorage.setItem(STORAGE_KEY, value);
      else window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      /* stockage indisponible : le brouillon reste en mémoire */
    }
    listeners.forEach((listener) => listener(value));
  },
  clear() {
    auditDraft.set("");
  },
  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};

/**
 * Taille d'entreprise choisie depuis la section « Pour qui » : le formulaire
 * de demande d'audit la pré-sélectionne (le visiteur peut la modifier).
 */
type SizeListener = (key: CompanySizeKey) => void;

let selectedSize: CompanySizeKey | null = null;
const sizeListeners = new Set<SizeListener>();

export const auditSize = {
  get(): CompanySizeKey | null {
    return selectedSize;
  },
  set(key: CompanySizeKey) {
    selectedSize = key;
    sizeListeners.forEach((listener) => listener(key));
  },
  subscribe(listener: SizeListener): () => void {
    sizeListeners.add(listener);
    return () => {
      sizeListeners.delete(listener);
    };
  },
};

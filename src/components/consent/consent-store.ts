/**
 * Consentement aux traceurs non essentiels : mesure d'audience (Google
 * Analytics) et mesure des conversions publicitaires (Google Ads).
 * Stocké localement (localStorage), redemandé au bout de 6 mois.
 * Aucun traceur non essentiel n'est chargé tant que le choix n'est pas
 * explicitement « accepté ».
 */

export type ConsentChoice = {
  analytics: boolean;
  /** Mesure des conversions publicitaires (Google Ads). */
  ads: boolean;
  /** Date ISO du choix. */
  date: string;
  version: 2;
};

export type ConsentDecision = Pick<ConsentChoice, "analytics" | "ads">;

const STORAGE_KEY = "businessitter:consent";
const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 182;

type Listener = () => void;
const listeners = new Set<Listener>();
const openListeners = new Set<Listener>();

let cache: ConsentChoice | null | undefined;

function load(): ConsentChoice | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Omit<ConsentChoice, "version">> & {
      version?: number;
    };
    if (typeof parsed.analytics !== "boolean" || typeof parsed.date !== "string") return null;
    if (Date.now() - new Date(parsed.date).getTime() > MAX_AGE_MS) return null;
    if (parsed.version === 2 && typeof parsed.ads === "boolean") return parsed as ConsentChoice;
    // Ancien choix (mesure d'audience seule) : redemandé si la mesure
    // publicitaire est désormais proposée, sinon conservé tel quel.
    if (parsed.version === 1 && !adsId) {
      return { analytics: parsed.analytics, ads: false, date: parsed.date, version: 2 };
    }
    return null;
  } catch {
    return null;
  }
}

export const analyticsId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || null;
/** Balise Google Ads (AW-…) et libellé de la conversion « demande d'audit ». */
export const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim() || null;
export const adsConversionLabel =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL?.trim() || null;
export const hasOptionalTrackers = analyticsId !== null || adsId !== null;

export const consentStore = {
  /** `null` : aucun choix enregistré. */
  get(): ConsentChoice | null {
    if (cache === undefined) cache = load();
    return cache;
  },
  getServerSnapshot(): undefined {
    return undefined;
  },
  set({ analytics, ads }: ConsentDecision) {
    cache = {
      analytics: analytics && analyticsId !== null,
      ads: ads && adsId !== null,
      date: new Date().toISOString(),
      version: 2,
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
    } catch {
      /* stockage indisponible : choix conservé pour la session */
    }
    clearRefusedCookies(cache);
    // Balise déjà chargée : le changement d'avis s'applique tout de suite.
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    gtag?.("consent", "update", {
      analytics_storage: cache.analytics ? "granted" : "denied",
      ad_storage: cache.ads ? "granted" : "denied",
      ad_user_data: cache.ads ? "granted" : "denied",
      ad_personalization: "denied",
    });
    listeners.forEach((listener) => listener());
  },
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  /** Demande l'ouverture du panneau de préférences. */
  openPreferences() {
    openListeners.forEach((listener) => listener());
  },
  onOpenPreferences(listener: Listener) {
    openListeners.add(listener);
    return () => {
      openListeners.delete(listener);
    };
  },
};

/** Supprime les cookies des traceurs refusés (Google Analytics, Google Ads). */
function clearRefusedCookies(choice: ConsentChoice) {
  if (typeof document === "undefined") return;
  if (analyticsId && !choice.analytics) {
    (window as unknown as Record<string, unknown>)[`ga-disable-${analyticsId}`] = true;
  }
  const isAnalytics = (name: string) =>
    name === "_ga" || name.startsWith("_ga_") || name === "_gid";
  const isAds = (name: string) => name.startsWith("_gcl_");
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  document.cookie
    .split(";")
    .map((part) => part.split("=")[0]?.trim() ?? "")
    .filter((name) => (!choice.analytics && isAnalytics(name)) || (!choice.ads && isAds(name)))
    .forEach((name) => {
      domains.forEach((domain) => {
        document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
      });
    });
}

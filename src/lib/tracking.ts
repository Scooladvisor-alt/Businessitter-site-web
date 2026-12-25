import {
  adsConversionLabel,
  adsId,
  analyticsId,
  consentStore,
} from "@/components/consent/consent-store";

type Gtag = (...args: unknown[]) => void;

/**
 * Signale une demande d'audit envoyée : conversion Google Ads et événement
 * « generate_lead » de Google Analytics. Rien n'est envoyé sans l'accord
 * correspondant du visiteur, ni si la balise n'est pas configurée.
 */
export function trackAuditRequest() {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  const choice = consentStore.get();
  if (!gtag || !choice) return;
  if (choice.ads && adsId && adsConversionLabel) {
    gtag("event", "conversion", { send_to: `${adsId}/${adsConversionLabel}` });
  }
  if (choice.analytics && analyticsId) {
    gtag("event", "generate_lead", { form: "audit" });
  }
}

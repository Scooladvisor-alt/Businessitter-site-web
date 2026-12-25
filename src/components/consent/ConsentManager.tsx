"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";
import { AnimatePresence, m } from "motion/react";
import { adsId, analyticsId, consentStore, hasOptionalTrackers } from "./consent-store";
import { buttonClasses } from "@/components/ui/Button";
import { fr } from "@/lib/typography";

const copy = {
  title: fr("Votre vie privée, votre choix"),
  text: fr(
    "Avec votre accord, nous utilisons un outil de mesure d'audience pour comprendre l'utilisation du site et l'améliorer. Vous pouvez modifier votre choix à tout moment.",
  ),
  textWithAds: fr(
    "Avec votre accord, nous mesurons l'audience du site et l'efficacité de nos publicités, pour l'améliorer. Vous pouvez modifier votre choix à tout moment.",
  ),
  textAdsOnly: fr(
    "Avec votre accord, nous mesurons l'efficacité de nos publicités : savoir quelle annonce a mené à une demande. Vous pouvez modifier votre choix à tout moment.",
  ),
  refuse: fr("Tout refuser"),
  accept: fr("Tout accepter"),
  customize: fr("Personnaliser"),
  save: fr("Enregistrer mes choix"),
  analytics: fr("Mesure d'audience"),
  analyticsText: fr(
    "Statistiques de fréquentation (Google Analytics), déposées uniquement avec votre accord.",
  ),
  ads: fr("Mesure publicitaire"),
  adsText: fr(
    "Savoir quelle annonce Google Ads a mené à une demande d'audit. Aucune publicité personnalisée n'est diffusée sur ce site.",
  ),
  essential: fr("Fonctionnement du site"),
  essentialText: fr("Mémorisation de vos préférences. Toujours actif, sans traceur publicitaire."),
  more: fr("En savoir plus"),
};

/**
 * Balise Google (gtag.js), chargée seulement après un accord. Le mode
 * consentement part de « refusé » partout, puis n'ouvre que ce qui a été
 * accepté : Google Analytics et/ou la mesure des conversions Google Ads.
 */
function GoogleTags({ analytics, ads }: { analytics: boolean; ads: boolean }) {
  const tagId = (analytics && analyticsId) || (ads && adsId);
  if (!tagId) return null;
  const granted = (value: boolean) => (value ? "granted" : "denied");
  const init = [
    "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;",
    "gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});",
    `gtag('consent','update',{analytics_storage:'${granted(analytics)}',ad_storage:'${granted(ads)}',ad_user_data:'${granted(ads)}',ad_personalization:'denied'});`,
    "gtag('js',new Date());",
    analytics && analyticsId
      ? `window['ga-disable-${analyticsId}']=false;gtag('config','${analyticsId}',{anonymize_ip:true});`
      : "",
    ads && adsId ? `gtag('config','${adsId}');` : "",
  ].join("");
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(tagId)}`}
        strategy="afterInteractive"
      />
      <Script id="google-tags-init" strategy="afterInteractive">
        {init}
      </Script>
    </>
  );
}

/**
 * Bandeau et panneau de consentement. Ne s'affiche que si un traceur
 * non essentiel est configuré (NEXT_PUBLIC_GA_MEASUREMENT_ID,
 * NEXT_PUBLIC_GOOGLE_ADS_ID).
 */
export function ConsentManager() {
  const choice = useSyncExternalStore(
    consentStore.subscribe,
    consentStore.get,
    consentStore.getServerSnapshot,
  );
  const [forcedOpen, setForcedOpen] = useState(false);
  const [customize, setCustomize] = useState(false);
  const [analyticsChecked, setAnalyticsChecked] = useState(false);
  const [adsChecked, setAdsChecked] = useState(false);
  const titleId = useId();
  const switchId = useId();
  const adsSwitchId = useId();

  useEffect(
    () =>
      consentStore.onOpenPreferences(() => {
        setAnalyticsChecked(consentStore.get()?.analytics ?? false);
        setAdsChecked(consentStore.get()?.ads ?? false);
        setCustomize(true);
        setForcedOpen(true);
      }),
    [],
  );

  if (!hasOptionalTrackers) return null;

  const visible = choice === null || forcedOpen;

  const decide = (analytics: boolean, ads: boolean) => {
    consentStore.set({ analytics, ads });
    setForcedOpen(false);
    setCustomize(false);
  };

  return (
    <>
      {choice ? <GoogleTags analytics={choice.analytics} ads={choice.ads} /> : null}
      <AnimatePresence>
        {visible && choice !== undefined ? (
          <m.section
            key="consent"
            role="dialog"
            aria-modal="false"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="surface-raised fixed inset-x-3 bottom-3 z-[60] rounded-[var(--radius-panel)] p-5 sm:inset-x-auto sm:bottom-5 sm:left-5 sm:max-w-md sm:p-6"
          >
            <h2 id={titleId} className="text-lg font-medium tracking-[-0.02em]">
              {copy.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-mist">
              {adsId ? (analyticsId ? copy.textWithAds : copy.textAdsOnly) : copy.text}{" "}
              <Link href="/cookies" className="underline underline-offset-4 hover:text-ivory">
                {copy.more}
              </Link>
            </p>

            {customize ? (
              <div className="mt-5 space-y-3">
                <div className="rounded-2xl border border-white/10 p-4">
                  <p className="text-sm font-medium">{copy.essential}</p>
                  <p className="mt-1 text-xs leading-relaxed text-dim">{copy.essentialText}</p>
                </div>
                {analyticsId ? (
                  <ConsentSwitch
                    id={switchId}
                    label={copy.analytics}
                    text={copy.analyticsText}
                    checked={analyticsChecked}
                    onToggle={() => setAnalyticsChecked((value) => !value)}
                  />
                ) : null}
                {adsId ? (
                  <ConsentSwitch
                    id={adsSwitchId}
                    label={copy.ads}
                    text={copy.adsText}
                    checked={adsChecked}
                    onToggle={() => setAdsChecked((value) => !value)}
                  />
                ) : null}
              </div>
            ) : null}

            <div className="mt-5 grid grid-cols-2 gap-2">
              <button
                type="button"
                className={buttonClasses("secondary", "sm")}
                onClick={() => decide(false, false)}
              >
                {copy.refuse}
              </button>
              <button
                type="button"
                className={buttonClasses("secondary", "sm")}
                onClick={() => decide(true, true)}
              >
                {copy.accept}
              </button>
              {customize ? (
                <button
                  type="button"
                  className={buttonClasses("primary", "sm", "col-span-2")}
                  onClick={() => decide(analyticsChecked, adsChecked)}
                >
                  {copy.save}
                </button>
              ) : (
                <button
                  type="button"
                  className="col-span-2 mt-1 text-sm text-mist underline underline-offset-4 hover:text-ivory"
                  onClick={() => {
                    setAnalyticsChecked(choice?.analytics ?? false);
                    setAdsChecked(choice?.ads ?? false);
                    setCustomize(true);
                  }}
                >
                  {copy.customize}
                </button>
              )}
            </div>
          </m.section>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function ConsentSwitch({
  id,
  label,
  text,
  checked,
  onToggle,
}: {
  id: string;
  label: string;
  text: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-2xl border border-white/10 p-4">
      <div>
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        <p className="mt-1 text-xs leading-relaxed text-dim">{text}</p>
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onToggle}
        className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-300 ${checked ? "border-aqua/60 bg-aqua/30" : "border-white/15 bg-white/[0.06]"}`}
      >
        <span
          aria-hidden="true"
          className={`inline-block size-4 rounded-full bg-ivory transition-transform duration-300 ${checked ? "translate-x-6" : "translate-x-1"}`}
        />
      </button>
    </div>
  );
}

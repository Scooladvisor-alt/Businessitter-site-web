"use client";

import type { CompanySizeKey } from "@/lib/audit";
import { auditSize } from "@/lib/audit-draft";
import { ButtonLink } from "@/components/ui/Button";

/**
 * Lien vers la demande d'audit qui pré-sélectionne la taille de l'entreprise
 * (le défilement jusqu'au formulaire est assuré par SmoothScroll).
 */
export function AuditSizeLink({
  size,
  children,
  className,
}: {
  size: CompanySizeKey;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <ButtonLink
      href="#audit"
      variant="secondary"
      className={className}
      onClick={() => auditSize.set(size)}
    >
      {children}
    </ButtonLink>
  );
}

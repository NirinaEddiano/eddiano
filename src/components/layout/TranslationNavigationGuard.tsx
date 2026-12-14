"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Google Translate ne traduit le contenu qu'une seule fois, au chargement de la
 * page. Avec le App Router, les navigations internes se font sans rechargement :
 * en version anglaise, la nouvelle page resterait en français.
 *
 * Ce garde-force recharge la page lors d'un changement de route quand la langue
 * active est l'anglais, pour que la traduction soit appliquée à chaque page.
 */
export default function TranslationNavigationGuard() {
  const pathname = usePathname();
  const firstPathname = useRef<string | null>(null);

  useEffect(() => {
    const isEnglish = document.cookie
      .split("; ")
      .some(
        (row) =>
          row.startsWith("googtrans=") &&
          decodeURIComponent(row.split("=")[1] ?? "").endsWith("/en"),
      );

    if (!isEnglish) {
      return;
    }

    if (firstPathname.current === null) {
      firstPathname.current = pathname;
      return;
    }

    if (firstPathname.current !== pathname) {
      firstPathname.current = pathname;
      window.location.reload();
    }
  }, [pathname]);

  return null;
}

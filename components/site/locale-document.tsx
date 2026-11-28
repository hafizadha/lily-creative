"use client";

import { useEffect } from "react";
import type { Locale } from "@/lib/i18n/config";

export function LocaleDocument({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale === "ms" ? "ms-MY" : "en-MY";
  }, [locale]);

  return null;
}

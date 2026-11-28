"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

type Props = {
  title: string;
  text: string;
  label: string;
};

export function ShareButton({ title, text, label }: Props) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch {
        return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center gap-3 text-left"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-batik-700">
        {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
      </span>
      <span className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-batik-800">
        {copied ? "✓" : label}
      </span>
    </button>
  );
}

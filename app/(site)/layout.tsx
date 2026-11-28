import type { Metadata, Viewport } from "next";
import "../globals.css";
import { fontVariables } from "@/lib/fonts";
import { getSiteSettings } from "@/lib/data";
import { getSiteUrl } from "@/lib/site";

export const viewport: Viewport = {
  themeColor: "#382960",
  colorScheme: "light",
};

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: settings.shopName,
      template: `%s · ${settings.shopName}`,
    },
    description: settings.taglineMs,
    applicationName: settings.shopName,
    icons: {
      icon: "/icon.svg",
      apple: "/apple-icon.png",
    },
    manifest: "/manifest.webmanifest",
    openGraph: {
      type: "website",
      siteName: settings.shopName,
      title: settings.shopName,
      description: settings.taglineMs,
      images: [{ url: "/og.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: settings.shopName,
      description: settings.taglineMs,
      images: ["/og.png"],
    },
  };
}

export default function SiteRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ms" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}

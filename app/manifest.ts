import type { MetadataRoute } from "next";
import { getSiteSettings } from "@/lib/data";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const settings = await getSiteSettings();

  return {
    name: settings.shopName,
    short_name: settings.shopName.slice(0, 18),
    description:
      "Baju kurung, kebaya, dan kemeja batik yang dijahit mengikut ukuran anda.",
    start_url: "/ms",
    display: "standalone",
    background_color: "#ede1dd",
    theme_color: "#382960",
    icons: [
      {
        src: "/lilyboutique.jpg",
        sizes: "150x150",
        type: "image/jpeg",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}

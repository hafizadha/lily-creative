import type { Category, Product, SiteSettings } from "@/lib/types";

export const sampleCategories: Category[] = [
  {
    id: "baju-kurung",
    nameMs: "Baju Kurung",
    nameEn: "Baju Kurung",
    slug: "baju-kurung",
    sortOrder: 1,
  },
  {
    id: "kebaya",
    nameMs: "Kebaya",
    nameEn: "Kebaya",
    slug: "kebaya",
    sortOrder: 2,
  },
  {
    id: "kemeja-batik",
    nameMs: "Kemeja Batik",
    nameEn: "Batik Shirts",
    slug: "kemeja-batik",
    sortOrder: 3,
  },
  {
    id: "kanak-kanak",
    nameMs: "Kanak-kanak",
    nameEn: "Children",
    slug: "kanak-kanak",
    sortOrder: 4,
  },
  {
    id: "aksesori",
    nameMs: "Aksesori",
    nameEn: "Accessories",
    slug: "aksesori",
    sortOrder: 5,
  },
];

export const sampleProducts: Product[] = [
  {
    id: "kurung-sulam",
    slug: "baju-kurung-sulam-sulaman",
    nameMs: "Baju Kurung Sulam Sulaman",
    nameEn: "Embroidered Baju Kurung",
    descMs:
      "Baju kurung moden dengan sulaman tangan pada bahagian dada dan lengan. Dipotong dengan potongan longgar yang sopan, selesa untuk majlis rasmi mahupun harian. Boleh dilaraskan mengikut ukuran anda.",
    descEn:
      "A modern baju kurung with hand embroidery across the bodice and sleeves. Cut with a relaxed, modest silhouette that moves easily from everyday wear to formal occasions. Fully made to measure.",
    categoryId: "baju-kurung",
    price: 320,
    priceIsFrom: true,
    images: [
      { url: "/images/products/kurung-indigo.svg", alt: "Baju kurung with indigo batik detail" },
      { url: "/images/products/kurung-cream.svg", alt: "Cream baju kurung fabric detail" },
    ],
    tags: ["sulaman", "moden", "made to measure"],
    featured: true,
    active: true,
    sortOrder: 1,
  },
  {
    id: "kebaya-nyonya",
    slug: "kebaya-nyonya-batik",
    nameMs: "Kebaya Nyonya Batik",
    nameEn: "Nyonya Batik Kebaya",
    descMs:
      "Kebaya potongan Nyonya dengan labuh yang lembut dan butiran mutiara halus. Menggunakan kain batik pilihan yang ringan, sesuai untuk majlis perkahwinan dan pertunangan.",
    descEn:
      "A Nyonya-cut kebaya with a soft drape and delicate pearl detailing. Made with a lightweight, handpicked batik that is made for weddings and engagements.",
    categoryId: "kebaya",
    price: 380,
    priceIsFrom: true,
    images: [
      { url: "/images/products/kebaya-gold.svg", alt: "Gold batik kebaya" },
      { url: "/images/products/kebaya-indigo.svg", alt: "Indigo kebaya fabric" },
    ],
    tags: ["kebaya", "majlis", "batik"],
    featured: true,
    active: true,
    sortOrder: 2,
  },
  {
    id: "kemeja-lukis",
    slug: "kemeja-batik-lukis",
    nameMs: "Kemeja Batik Lukis",
    nameEn: "Hand-drawn Batik Shirt",
    descMs:
      "Kemeja lelaki dengan corak batik lukis tangan. Setiap helaian unik, menggunakan kapas yang sejuk dan selesa untuk iklim Malaysia.",
    descEn:
      "A men's shirt featuring hand-drawn batik. Every piece is unique, made from breathable cotton that suits the Malaysian climate.",
    categoryId: "kemeja-batik",
    price: 180,
    priceIsFrom: true,
    images: [
      { url: "/images/products/kemeja-indigo.svg", alt: "Indigo hand-drawn batik shirt" },
      { url: "/images/products/kemeja-cream.svg", alt: "Cream batik shirt detail" },
    ],
    tags: ["lelaki", "batik lukis", "kapas"],
    featured: true,
    active: true,
    sortOrder: 3,
  },
  {
    id: "kurung-kanak",
    slug: "baju-kurung-kanak-kanak",
    nameMs: "Baju Kurung Kanak-kanak",
    nameEn: "Children's Baju Kurung",
    descMs:
      "Set baju kurung kanak-kanak dengan potongan mudah bergerak dan jahitan kemas. Tersedia untuk usia 2 hingga 12 tahun, dengan pilihan kain batik atau kosong.",
    descEn:
      "A children's baju kurung cut for easy movement with neat finishing. Available for ages 2 to 12, in batik or plain fabric.",
    categoryId: "kanak-kanak",
    price: 150,
    priceIsFrom: true,
    images: [
      { url: "/images/products/kanak-cream.svg", alt: "Children's batik baju kurung" },
    ],
    tags: ["kanak-kanak", "hadiah"],
    featured: false,
    active: true,
    sortOrder: 4,
  },
  {
    id: "selendang",
    slug: "selendang-batik-sutera",
    nameMs: "Selendang Batik Sutera",
    nameEn: "Silk Batik Shawl",
    descMs:
      "Selendang batik sutera dengan tepi jahitan tangan. Ringan, jatuh elok, dan sesuai dipadankan dengan baju kurung atau kebaya.",
    descEn:
      "A silk batik shawl with hand-finished edges. Lightweight, beautifully draped, and easy to pair with a baju kurung or kebaya.",
    categoryId: "aksesori",
    price: 90,
    priceIsFrom: false,
    images: [
      { url: "/images/products/selendang-gold.svg", alt: "Silk batik shawl in gold" },
    ],
    tags: ["selendang", "sutera", "hadiah"],
    featured: false,
    active: true,
    sortOrder: 5,
  },
  {
    id: "kebaya-riau",
    slug: "kebaya-riau-moden",
    nameMs: "Kebaya Riau Moden",
    nameEn: "Modern Riau Kebaya",
    descMs:
      "Kebaya Riau dengan potongan moden dan pesak yang disesuaikan. Sesuai untuk pengantin, ibu pengantin, atau majlis rasmi. Tempahan termasuk sesi ukur dan cubaan.",
    descEn:
      "A Riau kebaya with a modern cut and tailored panels. Ideal for brides, mothers of the bride, or formal events. Orders include measuring and fitting sessions.",
    categoryId: "kebaya",
    price: 420,
    priceIsFrom: true,
    images: [
      { url: "/images/products/kebaya-deep.svg", alt: "Deep indigo Riau kebaya" },
      { url: "/images/products/kebaya-gold.svg", alt: "Gold kebaya detail" },
    ],
    tags: ["pengantin", "kebaya", "premium"],
    featured: false,
    active: true,
    sortOrder: 6,
  },
];

export const sampleSettings: SiteSettings = {
  shopName: "Lily Creative",
  taglineMs: "Jahitan kreatif, dibuat mengikut gaya anda.",
  taglineEn: "Creative sewing, made for your story.",
  aboutMs:
    "Lily Creative ialah studio jahitan kecil yang mengkhususkan baju kurung, kebaya, dan kemeja batik. Setiap helaian dijahit dengan tangan, mengikut ukuran dan keselesaan pemakainya.",
  aboutEn:
    "Lily Creative is a small tailoring studio specialising in baju kurung, kebaya, and batik shirts. Every piece is sewn by hand to the wearer's measurements and comfort.",
  whatsapp: "60132069221",
  instagram: "lilycreative",
  tiktok: "lilycreative",
  email: "hello@lilycreative.my",
  address: "Malaysia",
  mapUrl: "https://maps.google.com/?q=Malaysia",
  hoursMs: "Isnin - Sabtu, 9 pagi - 6 petang",
  hoursEn: "Monday - Saturday, 9am - 6pm",
  announcementMs: "Tempahan dibuat melalui WhatsApp · Sesi ukur dengan temujanji.",
  announcementEn: "Orders are arranged through WhatsApp · Fittings by appointment.",
};

import type { Locale } from "@/lib/i18n/config";

const ms = {
  nav: {
    home: "Utama",
    catalog: "Koleksi",
    about: "Tentang",
    booking: "Tempahan",
    contact: "Hubungi",
    order: "Tempah via WhatsApp",
    menu: "Menu",
    close: "Tutup",
    language: "Bahasa",
  },
  common: {
    viewAll: "Lihat semua",
    viewPiece: "Lihat butiran",
    order: "Tempah",
    from: "dari",
    search: "Cari",
    all: "Semua",
    noResults: "Tiada hasil ditemui.",
    backToCatalog: "Kembali ke koleksi",
    madeToMeasure: "Dijahit mengikut ukuran",
    loading: "Memuatkan...",
    currency: "RM",
    required: "Wajib diisi",
    optional: "Pilihan",
    save: "Simpan",
    cancel: "Batal",
    delete: "Padam",
    edit: "Sunting",
    close: "Tutup",
    admin: "Pengurusan",
  },
  home: {
    eyebrow: "Studio jahitan kreatif · Malaysia",
    titleTop: "Jahitan yang",
    titleAccent: "dibuat untuk",
    titleBottom: "dengan cerita anda.",
    intro:
      "Baju kurung, kebaya, dan kemeja batik yang dijahit dengan tangan mengikut ukuran anda. Kain dipilih sendiri, potongan dibuat dengan teliti.",
    ctaCatalog: "Lihat koleksi",
    ctaAbout: "Kenali studio kami",
    heroNote: "Tempahan dibuat melalui WhatsApp",
    proof: [
      { title: "Ukuran tersuai", text: "Setiap helaian mengikut badan anda." },
      { title: "Kain pilihan", text: "Batik dan kain yang dipilih dengan teliti." },
      { title: "Jahitan tangan", text: "Kemasan halus, dibuat dengan sabar." },
    ],
    featuredEyebrow: "Pilihan studio",
    featuredTitle: "Helai yang paling dicari",
    featuredIntro:
      "Setiap helaian bermula dengan ukuran, kain, dan perbualan tentang apa yang anda mahu.",
    categoriesEyebrow: "Kategori",
    categoriesTitle: "Cari mengikut keperluan",
    categoriesIntro:
      "Dari baju raya kanak-kanak hingga kebaya pengantin, semuanya dibuat dengan penuh perhatian.",
    storyEyebrow: "Tentang studio",
    storyTitle: "Warisan yang diteruskan dengan tangan.",
    storyBody:
      "Kami percaya pakaian yang baik bukan hanya tentang rupa, tetapi tentang keselesaan dan rasa dihargai. Itulah sebabnya setiap tempahan melalui sesi ukur, pemilihan kain, dan cubaan sebelum ia siap.",
    storyCta: "Baca kisah kami",
    processEyebrow: "Cara tempahan",
    processTitle: "Ringkas, dari ukuran hingga siap",
    process: [
      { step: "01", title: "Hubungi kami", text: "Kongsikan idea, tarikh, dan bajet anda melalui WhatsApp." },
      { step: "02", title: "Ukur & pilih kain", text: "Sesi ukur di studio atau panduan ukur sendiri dari rumah." },
      { step: "03", title: "Jahitan dibuat", text: "Kami mula menjahit selepas butiran dan deposit disahkan." },
      { step: "04", title: "Cubaan & kemasan", text: "Cubaan akhir memastikan potongan selesa dan rapi." },
    ],
    ctaEyebrow: "Mulakan tempahan",
    ctaTitle: "Ada reka bentuk dalam fikiran?",
    ctaBody:
      "Ceritakan idea anda. Kami akan bantu dari pemilihan kain sehingga helaian siap.",
    ctaButton: "Hubungi studio",
  },
  booking: {
    eyebrow: "Temujanji studio",
    title: "Tempah sesi ukur anda",
    intro:
      "Pilih slot yang tersedia dan tinggalkan nama serta nombor telefon. Studio akan mengesahkan tempahan melalui WhatsApp.",
    slotsTitle: "Slot tersedia",
    slotsIntro:
      "Slot dikemas kini oleh studio. Jika tiada masa yang sesuai, hubungi kami melalui WhatsApp.",
    noSlots: "Belum ada slot tersedia",
    noSlotsBody:
      "Sila hubungi studio melalui WhatsApp untuk menetapkan masa lain.",
    chooseSlot: "Pilih slot",
    selected: "Dipilih",
    remaining: "{count} tempat tinggal",
    full: "Penuh",
    name: "Nama penuh",
    namePlaceholder: "Nama anda",
    phone: "Nombor telefon",
    phonePlaceholder: "Contoh: 012-345 6789",
    note: "Catatan (pilihan)",
    notePlaceholder: "Jenis jahitan, tarikh majlis, atau soalan.",
    submit: "Hantar permohonan",
    submitting: "Menghantar...",
    successTitle: "Permohonan diterima",
    successBody:
      "Tempahan anda sedang menunggu pengesahan studio. Kami akan menghubungi anda melalui WhatsApp.",
    successRef: "Rujukan tempahan",
    bookAnother: "Buat tempahan lain",
    whatsappStudio: "WhatsApp studio",
    detailsTitle: "Maklumat anda",
    summaryTitle: "Ringkasan tempahan",
    privacy: "Maklumat anda hanya digunakan untuk mengesahkan temujanji.",
    slotNote: "Nota studio",
    errorSlot: "Sila pilih slot temujanji.",
    errorName: "Sila masukkan nama penuh.",
    errorPhone: "Sila masukkan nombor telefon yang sah.",
    errorGeneric: "Tempahan tidak dapat dihantar. Sila cuba lagi.",
  },
  catalog: {
    eyebrow: "Koleksi",
    title: "Koleksi jahitan",
    intro:
      "Setiap helaian dijahit mengikut tempahan. Tanya tentang kain, warna, atau tarikh siap sebelum membuat tempahan.",
    searchPlaceholder: "Cari baju kurung, kebaya, batik...",
    emptyTitle: "Tiada helaian ditemui",
    emptyBody: "Cuba kata kunci lain atau lihat semua kategori.",
    resultLabel: "helaian",
    filterLabel: "Tapis mengikut kategori",
  },
  product: {
    eyebrow: "Koleksi",
    detailsTitle: "Butiran",
    madeToMeasureTitle: "Dibuat mengikut ukuran",
    madeToMeasureBody:
      "Harga bermula dari kadar yang dipaparkan. Harga akhir bergantung pada kain, sulaman, dan butiran yang dipilih.",
    leadTimeTitle: "Tempoh siap",
    leadTimeBody:
      "Biasanya 2 hingga 4 minggu selepas deposit dan ukuran disahkan. Tempahan musim raya mungkin mengambil masa lebih lama.",
    fabricTitle: "Kain & penjagaan",
    fabricBody:
      "Kain pilihan boleh dibincangkan semasa tempahan. Basuh dengan tangan atau dry clean untuk mengekalkan warna batik.",
    orderViaWhatsapp: "Tempah melalui WhatsApp",
    contactOwner: "Hubungi pemilik",
    askQuestion: "Tanya tentang helaian ini",
    share: "Kongsi",
    relatedEyebrow: "Anda mungkin suka",
    relatedTitle: "Helai lain dari studio",
    priceNote: "Harga bermula",
    priceFixed: "Harga",
    whatsappMessage:
      "Salam, saya berminat dengan {product} ({price}). Boleh saya tahu lebih lanjut tentang tempahan dan tarikh siap? {url}",
    contactMessage:
      "Salam, saya ingin bertanya tentang {product} ({price}) di pautan ini: {url}",
    notFound: "Helaian ini tidak ditemui.",
  },
  about: {
    eyebrow: "Tentang kami",
    title: "Studio kecil, jahitan yang teliti.",
    intro:
      "Lily Creative bermula dari meja jahit di rumah, dengan kepercayaan bahawa pakaian yang dibuat dengan tangan mempunyai cerita yang tersendiri.",
    storyTitle: "Dari sehelai kain",
    storyBody1:
      "Setiap tempahan bermula dengan mendengar. Apa majlisnya, bagaimana anda mahu ia terasa, dan berapa lama anda akan memakainya. Dari situ kami memilih kain, melakar potongan, dan mula menjahit.",
    storyBody2:
      "Kami bekerja dalam kumpulan kecil supaya setiap helaian mendapat perhatian yang sewajarnya. Tiada pengeluaran besar, tiada tergesa-gesa. Hanya jahitan yang dibuat dengan sabar.",
    valuesEyebrow: "Nilai kami",
    valuesTitle: "Yang kami pegang",
    values: [
      { title: "Ukuran dahulu", text: "Potongan yang selesa bermula dengan ukuran yang betul." },
      { title: "Kain yang jujur", text: "Kami cadangkan kain yang sesuai dengan cuaca dan majlis." },
      { title: "Kemasan halus", text: "Jahitan dalam, tepi, dan butiran kecil diberi perhatian." },
    ],
    visitEyebrow: "Lawati kami",
    visitTitle: "Singgah ke studio",
    visitBody:
      "Sesi ukur dibuat dengan temujanji supaya kami boleh memberi tumpuan sepenuhnya kepada anda. Hubungi kami untuk menetapkan masa.",
    hoursLabel: "Waktu operasi",
    locationLabel: "Lokasi",
    mapCta: "Lihat di peta",
    faqEyebrow: "Soalan lazim",
    faqTitle: "Sebelum anda tempah",
    faqs: [
      {
        q: "Boleh tempah dari mana-mana?",
        a: "Boleh. Kami boleh menghantar panduan ukur dan berkomunikasi melalui WhatsApp. Penghantaran dibuat melalui kurier.",
      },
      {
        q: "Berapa deposit diperlukan?",
        a: "Biasanya 50% deposit selepas butiran dan kain disahkan. Baki dibayar sebelum penghantaran.",
      },
      {
        q: "Boleh guna kain sendiri?",
        a: "Boleh, asalkan kain mencukupi untuk potongan yang dipilih. Kami akan semak kualiti dan kuantiti kain terlebih dahulu.",
      },
      {
        q: "Adakah harga di laman ini muktamad?",
        a: "Harga yang dipaparkan ialah harga permulaan. Harga akhir bergantung pada kain, sulaman, dan butiran tempahan.",
      },
    ],
  },
  footer: {
    tagline:
      "Jahitan warisan untuk hari biasa dan hari yang istimewa. Dibuat dengan tangan.",
    explore: "Jelajah",
    visit: "Hubungi",
    hours: "Waktu operasi",
    rights: "Hak cipta terpelihara.",
    admin: "Pengurusan",
    madeIn: "Dibuat dengan tangan di Malaysia",
  },
  metadata: {
    title: "Lily Creative · Jahitan kreatif",
    description:
      "Baju kurung, kebaya, dan kemeja batik yang dijahit mengikut ukuran anda. Tempah melalui WhatsApp.",
  },
};

const en: Dictionary = {
  nav: {
    home: "Home",
    catalog: "Collection",
    about: "About",
    booking: "Booking",
    contact: "Contact",
    order: "Order via WhatsApp",
    menu: "Menu",
    close: "Close",
    language: "Language",
  },
  common: {
    viewAll: "View all",
    viewPiece: "View details",
    order: "Order",
    from: "from",
    search: "Search",
    all: "All",
    noResults: "No results found.",
    backToCatalog: "Back to collection",
    madeToMeasure: "Made to measure",
    loading: "Loading...",
    currency: "RM",
    required: "Required",
    optional: "Optional",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    close: "Close",
    admin: "Admin",
  },
  home: {
    eyebrow: "Creative tailoring studio · Malaysia",
    titleTop: "Tailoring that is",
    titleAccent: "made to fit",
    titleBottom: "your story.",
    intro:
      "Baju kurung, kebaya, and batik shirts sewn by hand to your measurements. You choose the fabric, we shape the cut with care.",
    ctaCatalog: "Explore the collection",
    ctaAbout: "Meet the studio",
    heroNote: "Orders are arranged through WhatsApp",
    proof: [
      { title: "Made to measure", text: "Every piece is cut for your body." },
      { title: "Chosen fabrics", text: "Batik and textiles selected with care." },
      { title: "Hand-finished", text: "Fine finishing, made slowly and patiently." },
    ],
    featuredEyebrow: "Studio picks",
    featuredTitle: "The pieces most sought after",
    featuredIntro:
      "Every piece begins with measurements, fabric, and a conversation about what you want.",
    categoriesEyebrow: "Categories",
    categoriesTitle: "Find what you need",
    categoriesIntro:
      "From children's Raya outfits to bridal kebaya, everything is made with close attention.",
    storyEyebrow: "About the studio",
    storyTitle: "Heritage, carried by hand.",
    storyBody:
      "We believe good clothing is not only about how it looks, but about comfort and feeling considered. That is why every order includes measuring, fabric selection, and a fitting before it is finished.",
    storyCta: "Read our story",
    processEyebrow: "How to order",
    processTitle: "Simple, from measurement to finish",
    process: [
      { step: "01", title: "Get in touch", text: "Share your idea, date, and budget through WhatsApp." },
      { step: "02", title: "Measure & choose fabric", text: "Visit the studio or follow our self-measuring guide." },
      { step: "03", title: "We begin sewing", text: "Work starts once details and deposit are confirmed." },
      { step: "04", title: "Fitting & finishing", text: "A final fitting ensures the cut is comfortable and neat." },
    ],
    ctaEyebrow: "Start an order",
    ctaTitle: "Have a design in mind?",
    ctaBody:
      "Tell us your idea. We will help from fabric selection through to the finished piece.",
    ctaButton: "Contact the studio",
  },
  booking: {
    eyebrow: "Studio appointments",
    title: "Book your fitting",
    intro:
      "Choose an available slot and leave your name and phone number. The studio will confirm your booking through WhatsApp.",
    slotsTitle: "Available slots",
    slotsIntro:
      "Slots are updated by the studio. If none of these times suit you, message us on WhatsApp.",
    noSlots: "No slots available yet",
    noSlotsBody:
      "Please contact the studio on WhatsApp to arrange another time.",
    chooseSlot: "Choose a slot",
    selected: "Selected",
    remaining: "{count} spot left",
    full: "Full",
    name: "Full name",
    namePlaceholder: "Your name",
    phone: "Phone number",
    phonePlaceholder: "Example: 012-345 6789",
    note: "Notes (optional)",
    notePlaceholder: "Type of sewing, event date, or a question.",
    submit: "Send request",
    submitting: "Sending...",
    successTitle: "Request received",
    successBody:
      "Your booking is waiting for studio approval. We will contact you through WhatsApp.",
    successRef: "Booking reference",
    bookAnother: "Make another booking",
    whatsappStudio: "WhatsApp the studio",
    detailsTitle: "Your details",
    summaryTitle: "Booking summary",
    privacy: "Your details are only used to confirm the appointment.",
    slotNote: "Studio note",
    errorSlot: "Please choose an appointment slot.",
    errorName: "Please enter your full name.",
    errorPhone: "Please enter a valid phone number.",
    errorGeneric: "The booking could not be sent. Please try again.",
  },
  catalog: {
    eyebrow: "Collection",
    title: "The collection",
    intro:
      "Every piece is made to order. Ask about fabric, colours, or completion dates before placing an order.",
    searchPlaceholder: "Search baju kurung, kebaya, batik...",
    emptyTitle: "No pieces found",
    emptyBody: "Try another keyword or browse all categories.",
    resultLabel: "pieces",
    filterLabel: "Filter by category",
  },
  product: {
    eyebrow: "Collection",
    detailsTitle: "Details",
    madeToMeasureTitle: "Made to measure",
    madeToMeasureBody:
      "Prices start from the listed rate. The final price depends on the fabric, embroidery, and details chosen.",
    leadTimeTitle: "Lead time",
    leadTimeBody:
      "Usually 2 to 4 weeks after deposit and measurements are confirmed. Festive season orders may take longer.",
    fabricTitle: "Fabric & care",
    fabricBody:
      "Fabric options can be discussed when ordering. Hand wash or dry clean to preserve the batik colours.",
    orderViaWhatsapp: "Order via WhatsApp",
    contactOwner: "Contact owner",
    askQuestion: "Ask about this piece",
    share: "Share",
    relatedEyebrow: "You may also like",
    relatedTitle: "More from the studio",
    priceNote: "Starting from",
    priceFixed: "Price",
    whatsappMessage:
      "Hello, I am interested in {product} ({price}). Could you tell me more about ordering and completion dates? {url}",
    contactMessage:
      "Hello, I would like to ask about {product} ({price}) at this link: {url}",
    notFound: "This piece could not be found.",
  },
  about: {
    eyebrow: "About us",
    title: "A small studio, carefully sewn.",
    intro:
      "Lily Creative began at a sewing table at home, with the belief that handmade clothing carries a story of its own.",
    storyTitle: "From a single length of cloth",
    storyBody1:
      "Every order begins with listening. What is the occasion, how do you want it to feel, and how long will you wear it? From there we choose the fabric, sketch the cut, and begin to sew.",
    storyBody2:
      "We work in small batches so every piece receives the attention it deserves. No large production lines, no rushing. Only sewing done patiently.",
    valuesEyebrow: "Our values",
    valuesTitle: "What we hold to",
    values: [
      { title: "Measurements first", text: "A comfortable cut begins with the right measurements." },
      { title: "Honest fabrics", text: "We suggest fabrics suited to the climate and the occasion." },
      { title: "Fine finishing", text: "Inside seams, edges, and small details all receive attention." },
    ],
    visitEyebrow: "Visit us",
    visitTitle: "Come by the studio",
    visitBody:
      "Fittings are by appointment so we can give you our full attention. Contact us to arrange a time.",
    hoursLabel: "Opening hours",
    locationLabel: "Location",
    mapCta: "View on map",
    faqEyebrow: "Common questions",
    faqTitle: "Before you order",
    faqs: [
      {
        q: "Can I order from anywhere?",
        a: "Yes. We can send a measuring guide and communicate over WhatsApp. Delivery is by courier.",
      },
      {
        q: "How much deposit is required?",
        a: "Usually a 50% deposit once details and fabric are confirmed. The balance is paid before delivery.",
      },
      {
        q: "Can I use my own fabric?",
        a: "Yes, as long as there is enough fabric for the chosen cut. We will check the quality and quantity first.",
      },
      {
        q: "Are the prices on this site final?",
        a: "The listed prices are starting prices. The final price depends on fabric, embroidery, and details.",
      },
    ],
  },
  footer: {
    tagline:
      "Heritage tailoring for ordinary days and important ones. Handmade with care.",
    explore: "Explore",
    visit: "Contact",
    hours: "Opening hours",
    rights: "All rights reserved.",
    admin: "Admin",
    madeIn: "Handmade in Malaysia",
  },
  metadata: {
    title: "Lily Creative · Creative tailoring",
    description:
      "Baju kurung, kebaya, and batik shirts made to measure. Order through WhatsApp.",
  },
};

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : T extends object
      ? { -readonly [K in keyof T]: Widen<T[K]> }
      : T;

export type Dictionary = Widen<typeof ms>;

const dictionaries: Record<Locale, Dictionary> = { ms, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

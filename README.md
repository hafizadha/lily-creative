# Rumah Jahit Batik

A bilingual catalog and order-enquiry site for a small Malaysian tailoring studio. Visitors browse the collection in Malay or English and start an order through WhatsApp. The shop owner manages products, categories, photos, and site details from a private admin area.

> The studio name, contact details, prices, and product copy are placeholders. Replace them in `/admin/tetapan` and the product editor before launch.

## Features

- Public catalog with categories, search, product detail pages, and related pieces
- Malay default with English translations at `/ms` and `/en`
- WhatsApp order messages prefilled with the product name and price
- Single-admin area at `/admin` using Firebase Authentication
- Product CRUD, image uploads through Cloudinary, and category management
- Editable studio details, opening hours, social links, and announcement bar
- Seeded sample catalog so the public site works before Firebase is configured
- SEO metadata, hreflang, sitemap, robots, manifest, and Product/FAQ JSON-LD
- Cache Components with on-demand revalidation after admin changes

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 App Router, React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Database | Cloud Firestore |
| Auth | Firebase Authentication (email/password) |
| Images | Cloudinary signed uploads |
| Hosting | Vercel |
| Orders | WhatsApp deep links |

## Local setup

Requirements: Node.js 20.9 or newer, npm, and a Firebase project.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. With no environment variables, the public site uses the sample catalog and the admin area shows a setup notice.

### 1. Firebase

1. Create a project at <https://console.firebase.google.com>.
2. Add a Web app and copy its configuration into `.env.local`.
3. Enable **Authentication > Sign-in method > Email/Password**.
4. Create the owner account under **Authentication > Users**.
5. Copy the account UID into `NEXT_PUBLIC_ADMIN_UID` and `ADMIN_UID`.
6. Create a Firestore database in production mode.
7. Replace `REPLACE_WITH_ADMIN_UID` in `firestore.rules` with the same UID.
8. Deploy the rules and indexes:

```bash
npx firebase-tools login
npx firebase-tools use --add
npx firebase-tools deploy --only firestore
```

9. Create a service account under **Project settings > Service accounts**, generate a JSON key, and set it as `FIREBASE_SERVICE_ACCOUNT_KEY`. Either paste the JSON on one line or base64-encode the file:

```bash
base64 -w 0 service-account.json
```

The site uses the Firebase Admin SDK on the server for public catalog reads. Admin writes use the signed-in browser session and are authorised by Firestore rules.

### 2. Cloudinary

1. Create an account at <https://cloudinary.com>.
2. Copy the cloud name, API key, and API secret into `.env.local`.
3. Uploads are signed by `/api/cloudinary/sign` and restricted to the `tailoring/catalog` folder and image formats.

No unsigned upload preset is required. The API secret must remain server-side and must never use a `NEXT_PUBLIC_` prefix.

### 3. First admin session

1. Sign in at `/admin/login`.
2. Open **Tetapan** and replace the placeholder studio details.
3. Create categories under **Kategori**.
4. Add products under **Produk baharu**.
5. Save each item. The admin calls `/api/revalidate` so public caches refresh.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL, no trailing slash |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase Web API key |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase Auth domain |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase project ID |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase sender ID |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase app ID |
| `NEXT_PUBLIC_ADMIN_UID` | Owner UID used for client-side admin checks |
| `ADMIN_UID` | Owner UID used for server-side token checks |
| `FIREBASE_SERVICE_ACCOUNT_KEY` | Service account JSON, single-line or base64 |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret, server-only |

All Firebase Web config values and the admin UID are public identifiers, not secrets. The service account key and Cloudinary secret are secrets.

### Optional demo catalog

If the dashboard has no products, use **Import koleksi contoh** to copy the sample categories, products, and settings into Firestore. Everything remains editable and deletable. This is useful for checking the full admin flow before real photos and copy are ready.

## Firestore model

```text
products/{productId}
  slug, nameMs, nameEn, descMs, descEn, categoryId
  price, priceIsFrom, images[], tags[]
  featured, active, sortOrder, createdAt, updatedAt

categories/{categoryId}
  nameMs, nameEn, slug, sortOrder

settings/site
  shopName, taglineMs, taglineEn, aboutMs, aboutEn
  whatsapp, instagram, tiktok, email, address, mapUrl
  hoursMs, hoursEn, announcementMs, announcementEn
```

Public visitors can read active products, categories, and settings. Only the UID allowlist can write. The catch-all rule denies every other path.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Redirects to `/ms` |
| `/ms`, `/en` | Home |
| `/ms/katalog`, `/en/katalog` | Collection and filters |
| `/ms/katalog/[slug]`, `/en/katalog/[slug]` | Product detail |
| `/ms/tentang`, `/en/tentang` | About, location, FAQ |
| `/admin` | Dashboard |
| `/admin/produk/baru` | Create product |
| `/admin/produk/[id]` | Edit product |
| `/admin/kategori` | Category management |
| `/admin/tetapan` | Studio settings |

## Deployment on Vercel

1. Push the project to a Git repository and import it into Vercel.
2. Add every variable from `.env.local` in **Project Settings > Environment Variables**.
3. Set `NEXT_PUBLIC_SITE_URL` to the production URL, for example `https://www.rumahjahitbatik.my`.
4. Deploy, then add the custom domain in **Settings > Domains**.
5. Update the Firebase Auth authorised domains with the production domain.

Vercel Hobby is intended for personal, non-commercial projects. A business site should use Vercel Pro or another host that permits commercial use. Confirm current terms before launch.

## Scripts

```bash
npm run dev        # development server
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
npm run typecheck  # TypeScript, no emit
```

Cloudinary and Firebase happen at runtime, so a production build does not need live credentials. Without Firebase credentials, pages render the sample catalog.

## Operational notes

- Orders are not stored in Firestore. Every enquiry goes to WhatsApp, keeping the site privacy-light and simple.
- Prices are starting prices by default; the product editor includes a fixed-price option.
- Deleting a product attempts to remove its Cloudinary images as well.
- If a category is deleted, existing products keep the old `categoryId`; reassign them from the product editor.
- To rotate the admin account, update the Firebase user, `NEXT_PUBLIC_ADMIN_UID`, `ADMIN_UID`, and `firestore.rules`.
- Firestore rules and indexes must be redeployed after changes: `npx firebase-tools deploy --only firestore`.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Public site shows sample products | Firebase env vars are missing or `FIREBASE_SERVICE_ACCOUNT_KEY` is invalid |
| `permission-denied` in admin | UID differs from both env values and `firestore.rules`; rules were not deployed |
| Admin shows setup notice | Firebase Web config is missing in the deployed environment |
| Image upload returns 503 | Cloudinary cloud name, API key, or secret is missing |
| Changes do not appear publicly | User is not the admin UID, or `/api/revalidate` failed; check function logs |
| Login fails after deployment | Add the Vercel domain to Firebase Authentication authorised domains |

## Project structure

```text
app/(site)/              public site and locale routes
app/(admin)/             login, guard, dashboard, CRUD pages
app/api/                 Cloudinary signing/deletion and cache revalidation
components/batik/        original SVG batik decoration
components/site/         public header, footer, catalog, gallery, cards
components/admin/        admin form primitives and image uploader
lib/firebase/            client SDK, Admin SDK, auth context
lib/data.ts              cached public reads with sample fallback
lib/admin-store.ts       authenticated client CRUD helpers
lib/i18n/                Malay and English dictionaries
public/images/products/  SVG placeholder product artwork
scripts/                 asset generation helpers
firestore.rules          public read/admin write rules
firebase.json            Firestore deployment config
```

## Launch checklist

- Replace the studio name, WhatsApp number, email, address, hours, and social links.
- Replace sample products and placeholder SVG artwork with real photos.
- Confirm the WhatsApp number is in international format without `+` or spaces.
- Check both `/ms` and `/en` on mobile.
- Verify public users cannot write with Firestore rules.
- Confirm the custom domain, Firebase authorised domains, and `NEXT_PUBLIC_SITE_URL` all match.
- Confirm the host's plan permits commercial use.

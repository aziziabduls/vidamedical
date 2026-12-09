# Vida Medical Centre

Website resmi **Vida Medical Centre**, klinik layanan kesehatan dan medis preventif yang berlokasi di Gedung The Vida Lantai 6, Jl. Perjuangan No. 8, Kebon Jeruk, Jakarta Barat.

---

## Tech Stack

- **Framework:** Next.js 16 (`App Router`, Turbopack) & React 19
- **Bahasa:** TypeScript
- **Styling:** Tailwind CSS v4, `shadcn` (`base-nova`), `@base-ui/react`, `lucide-react`
- **Animasi:** `motion` (`framer-motion`)
- **Tipografi:** `Plus Jakarta Sans` & `Newsreader` via `next/font/google`
- **Analitik:** `@vercel/analytics`

---

## Halaman & Fitur

- **`/`** — Halaman utama (`HeroCarousel`, `ServicesShowcase`, `CTABanner`)
- **`/layanan`** — Ringkasan layanan medis & kebugaran:
  - `/layanan/vaksinasi` — Imunisasi dewasa, anak, & korporat (`VidaShield`)
  - `/layanan/medical-check-up` — Skrining organ vital & bonus analisis komposisi tubuh InBody (`VidaHealth`)
  - `/layanan/vitamin-booster` — Terapi infus mikronutrien (`VidaBoost`)
  - `/layanan/home-care` — Kunjungan perawat luka, infus, & dokter ke rumah
- **`/tentang-kami`** & **`/tentang-kami/dokter/[slug]`** — Profil klinik dan jadwal dokter (`dr. Nadia Kusuma, Sp.GK`, `dr. Hendra Wijaya, Sp.JP, FIHA`, `dr. Clara Santoso`, `dr. Rizky Pratama, Sp.A`)
- **`/promo`** — Daftar paket penawaran dan promo layanan
- **`/artikel`** & **`/artikel/[slug]`** — Artikel edukasi kesehatan (`Healthpedia`)
- **`/kontak`** — Lokasi klinik, jam operasional, dan kontak layanan
- **Reservasi Janji Temu:** `BookingProvider`, `BookingModal`, dan `FloatingChat` yang menyiapkan format pesan reservasi langsung ke WhatsApp klinik.

---

## Struktur Direktori

```text
.
├── app/                   # Halaman & layout Next.js App Router + globals.css
├── components/            # Komponen UI, section halaman, Navbar, Footer, BookingModal
├── hooks/                 # Custom React hooks
├── lib/
│   ├── clinic-data.ts     # Data kontak, layanan utama, promo, dan profil dokter
│   ├── clinic-rules.ts    # Kalkulasi BMI/kalori, paket layanan, & formatter booking WhatsApp
│   ├── clinic-rules.test.ts
│   ├── healthpedia-articles.ts
│   ├── motion.ts          # Konstanta transisi dan varian animasi
│   └── utils.ts
├── public/
│   ├── favicon/           # Ikon & web manifest
│   └── images/            # Aset foto klinik, layanan, dan logo
├── .env.example           # Template environment variable
├── next.config.ts         # Konfigurasi Next.js
├── package.json           # Dependensi & script proyek
└── taste-skill.md         # Panduan penggunaan skill design-taste-frontend
```

---

## Menjalankan Secara Lokal

### Prasyarat

- **Node.js** (disarankan v22+)
- **npm**

### Langkah Instalasi

1. Instal seluruh dependensi:
   ```bash
   npm install
   ```
2. *(Opsional)* Salin `.env.example` menjadi `.env.local` jika membutuhkan variabel environment (`GEMINI_API_KEY` atau `APP_URL`):
   ```bash
   cp .env.example .env.local
   ```
3. Jalankan server development:
   ```bash
   npm run dev
   ```
4. Buka [http://localhost:3000](http://localhost:3000) di browser.

---

## Script Tersedia

| Script | Fungsi |
|---|---|
| `npm run dev` | Menjalankan server development Next.js |
| `npm run build` | Membuat build produksi teroptimasi |
| `npm run start` | Menjalankan hasil build produksi |
| `npm run lint` | Menjalankan pemeriksaan ESLint |
| `npm run clean` | Membersihkan cache build Next.js |

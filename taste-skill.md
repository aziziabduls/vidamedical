# Cara Pakai `design-taste-frontend` (tasteskill 2.5.1)

Panduan penggunaan skill `design-taste-frontend` yang terpasang secara global di:
`~/.agents/skills/design-taste-frontend/SKILL.md`

---

## 1. Prasyarat Sistem

Skill ini menjalankan generator desain, linter copy, dan pengecekan visual headless di browser lokal. Pastikan mesin Anda memiliki:
- **Node.js 22+**
- **Chrome, Edge, atau Chromium** (untuk layout checker, screenshot, dan finish gate)
- **ffmpeg** *(opsional)*

---

## 2. Cara Pakai Paling Mudah (Lewat Prompt ke Agent)

Cukup tulis instruksi pembuatan, redesign, atau audit tampilan dan sebut nama skill **`design-taste-frontend`** di prompt agar agent langsung mengaktifkan workflow-nya (terutama karena di repo `vidamedical` juga ada skill lokal `frontend-design` dan `unslop`).

### Contoh Prompt Siap Pakai

- **Membuat halaman baru:**
  > Pakai skill `design-taste-frontend` untuk membuat landing page layanan kesehatan/klinik VidaMedical dengan CTA utama "Book a consultation".
- **Redesign halaman yang terasa generik / "AI-made":**
  > Gunakan `design-taste-frontend` untuk merombak halaman utama (`/`) agar tidak terlihat seperti template AI, ikuti aturan layout dan gate checker-nya.
- **Audit & poles halaman tertentu:**
  > Review dan rapikan halaman `/services` menggunakan standar `design-taste-frontend`, lalu jalankan pengecekannya sampai `GATE: PASS`.

---

## 3. Jenis Bisnis Menentukan Desain

Di awal pengerjaan, brief harus diklasifikasikan ke salah satu `kind` berikut karena ini menentukan hero, palet, dan boleh-tidaknya efek visual:

| Contoh Bisnis / Produk | `page type` | `site-kind` | `kind` | Gaya Visual Utama |
|---|---|---|---|---|
| App, SaaS, AI, fintech, developer tool | `software` | `software` | `software` | Live HTML UI (`app-frame`), diagram, efek shader diperbolehkan |
| Game / peluncuran game | `software` | `gaming` | `gaming` | Key art full-bleed / setting, nama game di `h1` |
| Hardware / perangkat teknologi (drone, keyboard, dll.) | `product` | `tech` | `tech` | Foto/stand-in produk ukuran besar, diagram teknis, 1 efek |
| Produk fisik non-tech (kursi, sepeda, produk ritel) | `product` | `other` | `product` | Foto asli/stand-in produk besar, flat ground, tanpa shader |
| Jasa profesional (klinik, firma hukum, agensi, studio) | `service` | `other` | `service` | Foto orang/ruang/karya, flat ground, tanpa shader/scene |
| Tempat fisik (kafe, toko, hotel, klinik lokal yang dikunjungi) | `place` | `other` | `place` | Dominasi 12–20 foto, info kunjungan, layout bersih tanpa efek |

> **Catatan:** Efek shader, WebGL scene, background gelap ala tech, dan loop card hanya untuk kategori **tech** (`software`, `gaming`, `tech`). Untuk kategori **other** (`product`, `service`, `place`), desain bertumpu pada fotografi asli, tipografi kuat, warna solid, dan transisi hover yang rapi.

---

## 4. Aturan Utama (House Rules)

Skill ini menerapkan aturan ketat berikut secara otomatis:
1. **Tanpa caption di bawah gambar/visual.** Kredit lisensi foto ditaruh dalam satu baris di footer.
2. **Setiap visual harus ter-render**, tidak boleh ada area kosong di lebar `1440`, `1024`, `768`, maupun `390`.
3. **One section per screen:** Hero tampil penuh sendirian di layar pertama; tiap section berikutnya berjarak 1–2 layar penuh (tidak ada judul section berikutnya yang "mengintip" di bawah layar).
4. **Equal edges:** Tepi kiri dan kanan seluruh konten sejajar rapi pada grid/container `.wrap`.
5. **Micro-interaction terkendali:** Card terangkat 2px saat hover, foto zoom `1.02–1.03` di dalam frame, tombol merespons hover & tekan. Tidak ada card tilt, carousel, atau tab otomatis.
6. **Tidak ada warna ungu/violet/lavender** pada aksen, background, maupun gradient desain halaman (kecuali warna asli logo pihak ketiga).
7. **Privasi kontak:** Alamat hanya jalan & distrik/kota (tanpa nomor rumah/kode pos/koordinat), tanpa nomor telepon format asli, dan kontak dummy memakai domain `.example`.

---

## 5. Alur Kerja Lengkap (7 Tahap)

Saat skill aktif, proses berjalan berurutan dari tahap 0 sampai 7:

### Tahap 0: Menyiapkan Stack Proyek
- **Proyek kosong (static HTML):** Salin `<skill>/assets` ke `assets` dan mulai dari `assets/starter.html`.
- **Proyek existing (React / Next.js seperti `vidamedical`):** Salin aset kit ke `public/assets` dan adopsi struktur markup/class dari starter ke komponen proyek. Untuk Next.js, pengecekan dilakukan lewat dev server atau static export (`output: 'export'` ke folder `out`).

### Tahap 1: Analisis Brief & Aktifkan Finish Gate
Tentukan `kind`, apa yang dijual, siapa pembelinya, dan **1 CTA utama** (misal: `"Book a consultation"`, `"Order now"`, `"Start free trial"`). Lalu aktifkan gate sebelum halaman dibuat:

```bash
# Untuk static HTML
node ~/.agents/skills/design-taste-frontend/scripts/gate.mjs --start index.html --kind service --category "Klinik kesehatan" --primary "Book a consultation"

# Atau untuk proyek Next.js / dev server lokal
node ~/.agents/skills/design-taste-frontend/scripts/gate.mjs --start http://localhost:3000/ --kind service --category "Klinik kesehatan" --primary "Book a consultation"
```

### Tahap 2: Tulis Semua Copy Terlebih Dahulu
- Susun copy halaman sebelum coding layout (`h1` menyebut kategori + target/tempat, ada 1 fakta konkret di layar pertama, heading berbasis kata benda, label tombol berupa kata kerja + objek).
- Validasi copy dengan linter:

```bash
node ~/.agents/skills/design-taste-frontend/scripts/copy-lint.mjs index.html --kind service
```

### Tahap 3: Rencanakan Section per Layar
- Tulis rencana tiap section: `id`, 1 ide utama, jenis visual, estimasi jumlah layar (`1` atau `2`), dan section mana yang mendapat *moment*.
- Siapkan foto asli atau cari stand-in melalui `scripts/photos.mjs`.

### Tahap 4: Deal Layout, Palet, Tipografi & Momen (Jangan Asal Pilih)
Skill menyediakan skrip generator dengan riwayat (`.taste-skill/`) agar hasil desain konsisten dan tidak berulang:

```bash
SKILL=~/.agents/skills/design-taste-frontend

# 1. Deal hero layout
node "$SKILL/assets/layout/deal.mjs" --type service --has photo --history .taste-skill/layout-history.json

# 2. Deal palet warna & pairing font sesuai bidang usaha
node "$SKILL/scripts/start.mjs" deal --page service --trade healthcare --history .taste-skill/history.json

# 3. Generate token CSS (:root) dari pilihan palet & font di atas
node "$SKILL/scripts/start.mjs" css --page service --palette <palette-id> --type <type-id> --radius soft --history .taste-skill/history.json

# (Opsional jika klien sudah punya warna brand sendiri)
node "$SKILL/scripts/start.mjs" brand --page place --bg "#..." --ink "#..." --accent "#..." --type <type-id> --radius soft

# 4. Deal 1 atau 2 award-site moments
node "$SKILL/scripts/moments.mjs" pick --page service --count 1 --fits section,statement --photo --history .taste-skill/history.json
```

### Tahap 5: Build Halaman
- Terapkan `<html lang data-type data-radius data-buttons data-motion>` dan meta tags (`page-type`, `site-kind`).
- Bangun section dengan struktur `main > section > .wrap` mengikuti recipe di `references/sections-library.md`.
- Scan dan unduh ikon lokal bila memakai `data-icon`:
  ```bash
  node ~/.agents/skills/design-taste-frontend/scripts/icons.mjs scan index.html --out assets/icons --colour
  ```
- Buat satu baris kredit foto footer lewat `photos.mjs credits`.

### Tahap 6: Cek Otomatis di Browser Headless & Finish Gate
Jalankan skrip checker satu per satu di foreground:

```bash
SKILL=~/.agents/skills/design-taste-frontend
PROFILE=.taste-skill/chrome-check

# 1. Cek copy
node "$SKILL/scripts/copy-lint.mjs" index.html --kind service

# 2. Cek konsistensi visual, kontras, aksesibilitas & aturan kind
node "$SKILL/scripts/consistency.mjs" index.html --widths 1440,1024,820,768,390 --rhythm-widths 1440,820,768,390 --profile "$PROFILE" --page service --category "Klinik kesehatan" --primary "Book a consultation"

# 3. Cek layout per screen & ambil screenshot
node "$SKILL/assets/layout/check.mjs" --url index.html --profile "$PROFILE" --sizes 1440x900,1024x768,820x1180,768x1024,390x844 --shots shots/layout

# 4. Screenshot halaman penuh (ulangi untuk 1024, 768, 390 sesuai kebutuhan)
node "$SKILL/scripts/shoot.mjs" --url index.html --w 1440 --out shots/1440.png --profile "$PROFILE"

# 5. Cek performa & bobot aset
node "$SKILL/scripts/perf.mjs" index.html --profile "$PROFILE"

# 6. Jalankan finish gate final (juga mengecek lebar 320px)
node "$SKILL/scripts/gate.mjs" index.html
```

> Untuk build framework (misal Next.js static export di folder `out`), tambahkan `--root out` dan arahkan target file ke `out/index.html`, atau gunakan URL dev server saat menjalankan checker.

Perbaiki semua status `FAIL` sampai baris terakhir `gate.mjs` mencetak **`GATE: PASS`** atau **`GATE: OPEN`**.

### Tahap 7: Laporan Akhir
Laporkan hasil `GATE:`, daftar penyesuaian/waiver (jika ada), deal desain yang dipakai, hasil checker & performa, serta daftar foto/aset asli yang masih perlu disuplai klien (jika memakai stand-in).

---

## 6. Referensi Tambahan di Folder Skill

Semua panduan detail tersimpan di `~/.agents/skills/design-taste-frontend/references/`:
- `layout-v4.md` — aturan tinggi layar, edge grid, dan proporsi hero
- `sections.md` & `sections-library.md` — rencana section per jenis bisnis dan recipe HTML/CSS
- `system.md` — token CSS, tombol, navigasi, form, dan head tags
- `copy.md`, `copy-voice.md`, `copy-registers.md` — aturan penulisan copy anti-slop
- `photos.md`, `icons.md`, `cards.md`, `diagrams.md` — panduan foto, ikon, dan komponen UI
- `moments.md`, `motion.md`, `effects-usage.md` — animasi dan efek visual yang diizinkan
- `gate.md` — cara kerja finish gate dan mekanisme `.taste-skill/waivers.json`

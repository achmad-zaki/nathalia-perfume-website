# Nathalia Parfums — Seni Kemewahan yang Tenang

Website *e-commerce* dan katalog editorial untuk **Nathalia Parfums**, merek wewangian *Eau de Parfum* yang dirancang dengan pendekatan *quiet luxury*—menghadirkan pengalaman eksplorasi aroma yang intim, elegan, dan responsif di desktop maupun perangkat seluler.

## Pratinjau Website

### Tampilan Desktop
![Tampilan Desktop Nathalia Parfums](public/images/Free%20MacBook%20Pro%20PROLED%20XDR%20Display%20Mockup.webp)

### Tampilan Mobile
![Tampilan Mobile Nathalia Parfums](public/images/iPhone%2018%20Pro.webp)

---

## Fitur Utama

- **Halaman Utama Editorial (`/`)**  
  Menampilkan *hero section* bernuansa *quiet luxury*, pratinjau koleksi parfum, kuis interaktif **Scent Finder**, testimoni pelanggan, serta bagian filosofi merek (`#tentang`).
- **Halaman Koleksi & Filter Aroma (`/collection`)**  
  Menampilkan seluruh katalog parfum dengan tab filter berdasarkan keluarga aroma: **Semua**, **Floral**, **Fresh**, dan **Woody & Amber**.
- **Halaman Detail Produk (`/product/:slug`)**  
  Dilengkapi galeri gambar multi-sudut, rincian piramida aroma (*Top*, *Heart*, dan *Base notes*), kisah bahan, detail desain botol, spesifikasi produk, pengatur jumlah pembelian, serta daftar produk terkait.
- **Kuis Interaktif *Scent Finder***  
  Membantu pengunjung menemukan parfum yang paling sesuai melalui serangkaian pertanyaan preferensi aroma dengan animasi transisi yang halus, lengkap dengan tombol tambah langsung ke tas belanja.
- **Pencarian Cepat (*Search Modal*)**  
  Pencarian instan di seluruh katalog berdasarkan nama parfum, *tagline*, kategori aroma, maupun *notes* tertentu.
- **Tas Belanja (*Cart Drawer*)**  
  Panel keranjang belanja geser yang memudahkan pengguna menambah item, mengatur kuantitas, menghapus produk, dan melihat total belanja dalam format mata uang Rupiah (`IDR`).

---

## Koleksi Parfum

| No. | Nama | Kategori | Harga |
| :--- | :--- | :--- | :--- |
| No. 01 | **Lumière Crystal** | Fresh | Rp2.650.000 |
| No. 02 | **Lumière Fluted** | Floral | Rp2.550.000 |
| No. 03 | **Lumière Sphere** | Fresh | Rp2.490.000 |
| No. 04 | **Amber Édition** | Woody & Amber | Rp2.790.000 |

---

## Teknologi yang Digunakan

- **Framework**: [React Router](https://reactrouter.com/) (SSR) & React 19
- **Bahasa**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animasi**: Motion (`motion/react`)
- **Ikon**: Remix Icon (`@remixicon/react`)
- **Build Tool**: Vite

---

## Struktur Proyek

```text
app/
├── components/       # Komponen UI (navbar, footer, cart-drawer, search-modal, scent-finder, product-card, testimonials)
├── context/          # State global keranjang belanja, drawer, dan modal pencarian (cart-context.tsx)
├── data/             # Data produk, pertanyaan kuis aroma, dan testimoni
├── hooks/            # Custom hooks (use-dialog, use-escape-key)
├── routes/           # Halaman utama (home.tsx), koleksi (collection.tsx), dan detail produk (product.tsx)
├── app.css           # Konfigurasi tema dan styling global
├── root.tsx          # Layout utama, metadata HTML, dan ErrorBoundary
└── routes.ts         # Definisi rute aplikasi
public/
└── images/           # Aset gambar produk, kemasan, dan mockup tampilan
```

---

## Cara Menjalankan Proyek

### 1. Instalasi Dependensi

```bash
npm install
```

### 2. Menjalankan Mode Pengembangan

```bash
npm run dev
```

Aplikasi dapat diakses di `http://localhost:5173`.

### 3. Pemeriksaan Tipe & Build Produksi

```bash
# Cek tipe TypeScript
npm run typecheck

# Build untuk produksi
npm run build

# Menjalankan server produksi
npm run start
```

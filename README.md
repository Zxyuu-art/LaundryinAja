# 🧺 KlinKlin Laundry — Website Laundry Modern & Responsif

Website layanan laundry modern berbasis **Next.js (App Router)** dan **Tailwind CSS**, siap di-upload ke **GitHub** dan di-deploy ke **Vercel** secara gratis.

---

## ✨ Fitur Utama

- **Hero & Branding Modern**: Desain segar, mobile-friendly, dan meyakinkan pelanggan dengan badge kualitas & social proof.
- **Katalog Layanan & Kategori Filter**:
  - Cuci Komplit Kiloan (Reguler, Express 24 Jam, Kilat 6 Jam)
  - Cuci Satuan Premium (Jas, Bed Cover King, Gaun)
  - Deep Clean Sepatu & Sneakers
- **Kalkulator Estimasi Biaya Interaktif**:
  - Hitung perkiraan biaya cucian berdasarkan berat/jumlah & paket.
  - Pilihan aroma parfum gratis (Ocean, Lavender, Sakura, Vanilla).
  - Tombol **"Kirim Rincian ke WhatsApp"** yang otomatis membuat format pesan pesanan rapi.
- **Formulir Pemesanan Antar-Jemput (Pickup Order)**:
  - Input nama, no HP/WA, alamat jemput, pilihan waktu & catatan khusus.
  - Langsung terhubung ke nomor WhatsApp Admin tanpa backend ribet.
- **Simulasi Pelacak Resi & Status Cucian (Tracking Resi)**:
  - Input kode resi (contoh demo: `KLN-8821`, `KLN-2024`, `KLN-9011`).
  - Menampilkan timeline visual tahapan: Diterima -> Cuci -> Setrika Uap -> Siap Diambil/Diantar.
- **Floating WhatsApp Button**: Tombol chat WA mengambang yang selalu aktif di pojok bawah.
- **SEO & Responsif**: Teroptimasi untuk Google, smartphone, tablet, dan desktop.

---

## 🛠️ Cara Kustomisasi Data & Nomor WhatsApp

Semua data kontak, nomor WhatsApp, harga, dan layanan dapat diubah di satu file:
👉 **[`src/data/laundryData.ts`](./src/data/laundryData.ts)**

```typescript
export const BUSINESS_CONFIG = {
  name: "KlinKlin Laundry & Care",
  tagline: "Bersih Higienis, Rapi Sempurna, Wangi Tahan Lama",
  phone: "+62 812-3456-7890",
  whatsappNumber: "6281234567890", // Ganti dengan nomor WhatsApp aktif (awali 62 tanpa + atau 0)
  address: "Jl. Melati Raya No. 45, Kebayoran Baru, Jakarta Selatan",
  operationalHours: "Setiap Hari: 07.00 - 21.00 WIB",
  email: "halo@klinklinlaundry.com",
};
```

---

## 🚀 Langkah Upload ke GitHub

1. Buka [GitHub](https://github.com) dan buat **New Repository** (beri nama misalnya `laundry-hub` atau `website-laundry`). Biarkan kosong (jangan centang README/license).
2. Salin URL repositori Anda, misalnya: `https://github.com/USERNAME/laundry-hub.git`
3. Buka terminal di folder project ini:
   ```bash
   git branch -M main
   git remote add origin https://github.com/USERNAME/laundry-hub.git
   git push -u origin main
   ```

---

## 🌐 Langkah Deploy ke Vercel (Gratis)

1. Masuk ke [vercel.com](https://vercel.com) menggunakan akun GitHub Anda.
2. Klik tombol **"Add New..."** -> **"Project"**.
3. Pilih repositori **`laundry-hub`** yang baru saja Anda push ke GitHub.
4. Framework Preset akan otomatis terdeteksi sebagai **Next.js**.
5. Klik **"Deploy"**.
6. Selesai! Dalam 1-2 menit website laundry Anda sudah live di URL `https://laundry-hub.vercel.app` (dan bisa dihubungkan ke custom domain sendiri).

---

## 💻 Menjalankan di Komputer Lokal

```bash
# Install dependencies (jika belum)
npm install

# Jalankan server development
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

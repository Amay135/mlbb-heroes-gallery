# Mobile Legends Heroes Gallery

Aplikasi web sederhana yang menampilkan galeri hero dari game **Mobile Legends: Bang Bang (MLBB)**. Proyek ini memuat gambar, nama, dan deskripsi singkat dari berbagai hero populer.

## Fitur
* **Grid Layout Responsif:** Menampilkan kartu hero dalam format *grid* yang menyesuaikan dengan ukuran layar perangkat (menggunakan utilitas CSS).
* **Daftar Hero Dinamis:** Data hero dirender secara dinamis dari file terpisah (`data.jsx`), sehingga mudah untuk ditambah atau diperbarui.
* **Desain Kartu Menarik:** Setiap hero ditampilkan di dalam kartu (*card*) khusus lengkap dengan ilustrasi visual dan teks deskripsi.

## Teknologi yang Digunakan
Proyek ini dibangun menggunakan modern *frontend stack*:
* **React.js** - Library JavaScript utama.
* **Vite** - *Build tool* yang sangat cepat untuk environment React.
* **Bootstrap** - Digunakan untuk fondasi *styling* tambahan.
* **CSS Classes (Tailwind-style)** - Penggunaan *utility classes* untuk mengatur layout (*grid*, *margin*, *padding*) dan desain antarmuka.

## Struktur Folder
Berdasarkan *tree* proyek, berikut adalah struktur utama direktori:

```text
ML-HEROES/
├── public/
├── src/
│   ├── assets/
│   ├── App.css
│   ├── App.jsx        # Komponen utama aplikasi
│   ├── data.jsx       # Tempat penyimpanan data hero (mock data)
│   ├── HeroCard.jsx   # Komponen UI untuk kartu hero tunggal
│   ├── index.css      # CSS Global
│   └── main.jsx       # Entry point React
├── index.html
├── package.json
└── vite.config.js     # Konfigurasi Vite
```


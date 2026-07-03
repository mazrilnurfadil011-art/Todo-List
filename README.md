# Todo List — Tugas Praktikum Pemrograman Web

Aplikasi Todo List sederhana dibangun dengan **React** + **Vite** dan di-styling
sepenuhnya menggunakan **Tailwind CSS**. Aplikasi berjalan sebagai Single Page
Application (SPA) tanpa reload halaman.

## Fitur

- Tambah tugas baru lewat input teks
- Hapus tugas
- Edit tugas langsung di tempat (inline edit)
- Tandai tugas selesai (checkbox bulat + teks dicoret)
- Counter jumlah tugas yang belum selesai
- Progress bar otomatis mengikuti jumlah tugas selesai
- Judul tab browser (`document.title`) ikut berubah sesuai jumlah tugas
  yang belum selesai (via `useEffect`)
- Tampilan responsif (mobile & desktop)

## Struktur komponen

```
src/
├── App.jsx                 # State utama (useState) & logic todo
├── components/
│   ├── Header.jsx           # Judul, counter, progress bar
│   ├── TodoInput.jsx        # Form input tugas baru
│   ├── TodoList.jsx         # Daftar tugas / empty state
│   ├── TodoItem.jsx         # Satu item tugas (toggle, edit, hapus)
│   └── Footer.jsx           # Kredit "Bekerja sama dengan" + logo
└── index.css                # Tailwind + design tokens
```

Data todo dan teks dikirim antar komponen melalui **props**
(`todos`, `onAdd`, `onToggle`, `onDelete`, `onEdit`, dst).

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

## Build untuk produksi

```bash
npm run build
npm run preview
```

## Teknologi

- React 19 (Function Components + Hooks: `useState`, `useEffect`)
- Vite
- Tailwind CSS v4

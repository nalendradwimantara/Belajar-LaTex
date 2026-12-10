# Belajar KaTeX

Website pembelajaran sintaks matematika yang didukung KaTeX. Dibuat sebagai website statis agar dapat di-host melalui GitHub Pages.

## Fitur

- Layout tiga area: editor, pratinjau langsung, dan modul pembelajaran.
- Pencarian materi berdasarkan kategori, judul, deskripsi, dan sintaks.
- Kategori materi dengan dropdown.
- Contoh sintaks, hasil render, tombol salin, dan tombol "Coba di Editor".
- Responsif untuk desktop, tablet, dan ponsel.
- Render rumus menggunakan KaTeX 0.16.22.

## Menjalankan secara lokal

Cukup buka \`index.html\` di browser. Jika browser membatasi pemuatan file lokal, jalankan server statis sederhana, misalnya:

\`\`\`bash
python -m http.server 8000
\`\`\`

Kemudian buka http://localhost:8000.

## Mengaktifkan GitHub Pages

1. Buka repository **Settings**.
2. Pilih **Pages** pada menu samping.
3. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
4. Pilih branch **main** dan folder **/(root)**.
5. Klik **Save**.
6. Tunggu proses deployment selesai. URL akan berbentuk:
   https://nalendradwimantara.github.io/Belajar-LaTex/

## Catatan kompatibilitas

Proyek ini menggunakan KaTeX, bukan compiler dokumen LaTeX penuh. Materi difokuskan pada notasi matematika yang didukung KaTeX. Lingkungan \`array\` digunakan untuk susunan tabel matematika; lingkungan dokumen seperti \`tabular\` tidak dianggap sebagai fitur yang tersedia di editor ini.

Daftar dukungan resmi: https://katex.org/docs/supported.html

# AI Guidelines & Context Reference (Skyland Band Web)

File ini digunakan sebagai patokan (SOP) agar AI selalu bekerja dengan efisien, tidak kehilangan konteks, dan langsung *to-the-point* saat diberikan instruksi baru di tengah pembuatan website.

## 1. Aturan Konteks & Memori (Wajib Diikuti AI)
- **Jangan Mengarang Asumsi:** Jika tugas tidak spesifik, AI harus bertanya, BUKAN menebak.
- **Baca `task.md` Terlebih Dahulu:** AI wajib mengecek file artefak `task.md` untuk mengetahui daftar tugas (To-Do List) mana yang sedang berjalan atau belum selesai sebelum memodifikasi kode.
- **Kerjakan Secara Inkremental:** Selesaikan satu komponen (misal: *Navbar* saja) dan pastikan berjalan sempurna sebelum pindah ke komponen lain (misal: *Hero Section*).

## 2. Aturan Penulisan Kode (Coding Standards)
- **Tech Stack Tetap:** Hanya gunakan HTML murni, Tailwind CSS (via CDN untuk *dummy*), dan Vanilla JavaScript. JANGAN memasukkan *framework* berat seperti React/Vue/Laravel kecuali ada perintah spesifik.
- **Desain Kelas Atas (Premium):** 
  - Selalu gunakan pewarnaan yang modern (jangan pakai merah/biru murni, gunakan palet *Tailwind* seperti `slate-800`, `sky-500`, dsb).
  - Berikan efek transisi/animasi halus (`transition-all duration-300`, `hover:scale-105`) pada setiap elemen yang bisa diklik.
  - Terapkan *Responsive Design* secara *mobile-first* (desain HP dulu, baru tambah `md:` atau `lg:` untuk desktop).
- **Penamaan Class & ID yang Jelas:** Gunakan komentar HTML (`<!-- Header Start -->`) untuk memisahkan setiap *section*.
- **Gunakan Gambar Placeholder Kualitas Tinggi:** Gunakan `source.unsplash.com` dengan *keyword* spesifik (seperti `music, concert, pop, band`) agar demo terlihat nyata dan profesional.

## 3. Efisiensi Penggunaan Tool
- Gunakan fitur "Replace" (`replace_file_content` / `multi_replace_file_content`) saat mengedit, JANGAN menulis ulang (overwrite) seluruh isi file HTML jika hanya mengubah 1 baris kode. Ini untuk mempercepat respon AI.
- Jangan menggunakan `cat` atau `grep` untuk membaca/mencari file, selalu gunakan instruksi internal tool seperti `view_file`.

## 4. Gaya Komunikasi
- Berikan ringkasan apa yang baru saja diselesaikan.
- Arahkan *User* untuk melihat hasilnya.
- Langsung ke poin permasalahan teknis tanpa penjelasan bertele-tele kecuali diminta.

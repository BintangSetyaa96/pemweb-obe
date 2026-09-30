# Praktikum Pemrograman Web

## Identitas Mata Kuliah
* **Mata Kuliah:** Pemrograman Web Teknik Komputer FT-UBT
* **Nama:** Muhammad Bintang Prasetya
* **NPM:** 2440304023
* **Angkatan:** 2024

## Deskripsi Singkat Proyek
Proyek ini merupakan lembar kerja berbasis *Outcome-Based Education* (OBE) untuk Praktikum Pemrograman Web Modul 3 mengenai **CSS Modern, Responsive Design, Flexbox/Grid, dan Dasar UI/UX**. Proyek ini mengimplementasikan **Sistem Informasi Pemantauan Alat Pemanggil Ikan Berbasis Web** untuk nelayan di Tarakan dengan tema gradasi biru laut yang elegan, responsif di berbagai perangkat, serta aksesibel.

## Catatan Fitur & Desain yang Sudah Selesai (Modul 3)
1. **CSS Modern & Custom Properties (`:root`):** Menggunakan variabel warna tema, *spacing*, dan *border-radius* secara terpusat, termasuk gradasi biru laut (`--brand-gradient`).
2. **Flexbox & CSS Grid:** 
   * **Flexbox** diterapkan pada navigasi (`nav` dengan `flex-wrap: wrap`) agar aman di layar sempit tanpa *horizontal scroll*.
   * **CSS Grid** diterapkan pada kartu fitur (`.cards` dengan `repeat(auto-fit, minmax(16rem, 1fr)`) untuk tata letak otomatis dari 1 kolom ke 3 kolom.
3. **Media Query Responsif:** Menggunakan *breakpoint* berbasis kebutuhan konten (`min-width: 48rem`) untuk mengubah struktur *hero section* menjadi tata letak grid berdampingan pada layar yang lebih besar.
4. **Aksesibilitas Tinggi (`:focus-visible`):** Memastikan seluruh elemen interaktif (link, tombol, input, textarea) memiliki indikator fokus outline yang jelas demi aksesibilitas keyboard.

## Catatan Keputusan Desain (Design Decision)
* **Pemilihan Tema Warna:** Menggunakan gradasi biru (`#1e3a8a` ke `#38bdf8`) untuk mencerminkan identitas kelautan/pesisir Kota Tarakan sekaligus memberikan kesan profesional pada sistem pemantauan IoT.
* **Pendekatan Layout Responsif:** Menggunakan fungsi `auto-fit` dan `minmax()` pada CSS Grid agar halaman beradaptasi secara mulus di berbagai perangkat (Mobile 320px, Tablet 768px, hingga Desktop 1024px+) tanpa memunculkan *breakpoint* yang kaku.

## Cara Menjalankan Proyek Melalui Laragon 5
1. Pastikan aplikasi **Laragon 5** sudah terinstal di komputer Anda.
2. Buka aplikasi Laragon, lalu klik tombol **Start All** untuk menyalakan Apache Web Server.
3. Pastikan folder proyek ini berada di direktori `C:\laragon\www\pemweb-obe`.
4. Buka web browser pilihan Anda, lalu akses URL lokal berikut:
   * `http://localhost/pemweb-obe/`

## AI Usage Log
* **Alat AI yang Digunakan:** Gemini (Google)
* **Tujuan Penggunaan:** Digunakan sebagai panduan teknis langkah-demi-langkah, konsultasi penerapan CSS modern, *Flexbox/Grid*, media query responsif, aksesibilitas `:focus-visible`, serta penyusunan dokumentasi laporan dan README.
* **Bagian yang Dibantu:** Peninjauan kerangka kode CSS, optimalisasi layout responsif, dan penyusunan catatan keputusan desain.

## Catatan Fitur & Validasi Form (Modul 6)
1. **Form Aksesibel Data Alat:**
   - Menggunakan tag semantik HTML5 dengan asosiasi `<label for="...">` dan `<input id="...">` yang jelas[cite: 18, 32].
   - Mendukung aksesibilitas keyboard dan *screen reader* menggunakan atribut `aria-describedby` dan `aria-live="polite"`[cite: 18].
   - Menggunakan input tipe khusus (`type="number"` dan `type="date"`) serta atribut batas HTML (`required`, `minlength="3"`, `min="0"`)[cite: 1, 18].

2. **Validasi JavaScript & Rule Bisnis (Client-Side):**
   - Sanitasi awal string menggunakan `.trim()`[cite: 19].
   - **Aturan 1 (Nama Alat):** Pesan berbeda antara kondisi kosong (*wajib diisi*) dan format invalid (*minimal 3 karakter*)[cite: 13, 19].
   - **Aturan 2 (Kategori):** Memastikan pilihan berasal dari daftar kategori resmi (`KATEGORI_TERSEDIA`)[cite: 13, 19].
   - **Aturan 3 (Jumlah):** Memastikan berupa bilangan bulat (integer), minimal 0, dan maksimal 100 unit[cite: 1, 19].
   - **Aturan 4 (Kondisi):** Wajib memilih salah satu opsi kondisi yang sah[cite: 1, 19].
   - **Aturan 5 (Tanggal Perolehan):** Wajib diisi dan **tidak boleh melebihi tanggal hari ini**[cite: 10, 19].

3. **UX Feedback & Accessibility Error:**
   - Menampilkan pesan error spesifik tepat di bawah field terkait[cite: 18, 19].
   - Mengatur atribut `aria-invalid="true"` dan memfokuskan kursor (`focus()`) secara otomatis ke field error pertama[cite: 1, 19].
   - Mencegah submit default (`event.preventDefault()`) dan menampilkan area **Preview Data Alat** jika data valid[cite: 1, 19].

---

## Catatan Peer / Code Review (Modul 6)
* **Reviewer:** [Nama Teman Reviewer / NPM Teman]
* **Hasil Review & Temuan:**
  1. *Temuan 1:* Ukuran kotak/dropdown (`<select>`) pada Form Input Data Alat terlihat lebih pendek/kecil dibanding input teks lainnya[cite: 9, 21].
  2. *Temuan 2:* Pengguna masih bisa memilih tanggal perolehan di masa mendatang (tanggal esok/bulan depan)[cite: 10, 21].
* **Tindakan Perbaikan:**
  1. *Perbaikan 1:* Menambahkan `select` pada selector CSS `.form-group select` dan memberi atribut `width: 100%;` agar seluruh kotak berukuran sama[cite: 11, 21].
  2. *Perbaikan 2:* Menambahkan logika pembanding `inputDate > today` pada fungsi `validateForm()` di `js/app.js` untuk memblokir tanggal masa depan[cite: 13, 19].

---

## Refleksi Client-Side vs Server-Side Validation
* **Client-Side Validation (HTML5 & JavaScript):** Berfungsi memberikan respons dan umpan balik cepat (*fast feedback*) kepada pengguna di tingkat antarmuka tanpa perlu memuat ulang halaman, sehingga meningkatkan *User Experience* (UX)[cite: 1, 17]. Namun, validasi ini tidak aman secara mutlak karena kode browser dapat dimanipulasi/dimatikan oleh pengguna melalui DevTools[cite: 1, 17].
* **Server-Side Validation (Backend PHP/Database):** Berfungsi sebagai benteng keamanan utama (*security barrier*) dan penjaga integritas data sistem[cite: 1, 17]. Server wajib melakukan validasi ulang terhadap seluruh payload data sebelum disimpan ke basis data guna mencegah serangan seperti *SQL Injection* atau manipulasi data[cite: 1, 17, 25].
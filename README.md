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

## Dokumentasi REST API Dashboard (Modul 7)

### Checklist Endpoint API
1. **GET Users / Alat Inventaris:**
   - **Method:** `GET`
   - **Endpoint Path:** `https://jsonplaceholder.typicode.com/users` (Fallback: `./data/users.json`)
   - **Status Code:** `200 OK`
   - **Deskripsi:** Mengambil daftar alat/pengguna untuk ditampilkan pada kartu DOM.
   - **Contoh JSON Response:**
     ```json
     [
       {
         "id": 1,
         "name": "Transduser Sonar A1",
         "email": "sonar-a1@tarakan.go.id"
       }
     ]
     ```

2. **POST Resource Baru (Demo Latihan 3):**
   - **Method:** `POST`
   - **Endpoint Path:** `https://jsonplaceholder.typicode.com/users`
   - **Status Code:** `201 Created`
   - **Header Wajib:** `Content-Type: application/json`
   - **Penjelasan Content-Type:** Header ini memberitahu server bahwa format data yang dikirim dalam `body` request adalah string JSON murni (hasil dari `JSON.stringify()`), sehingga server backend dapat memprosesnya dengan benar.
   - **Contoh Payload Body JSON:**
     ```json
     {
       "name": "Transduser Sonar Akustik X1",
       "email": "sonar-x1@tarakan.go.id",
       "username": "sonar_x1_new",
       "website": "pesisir-amal.id"
     }
     ```

     ### Dokumentasi REST API (Tugas 7 OBE)
* **Endpoint GET:** `https://jsonplaceholder.typicode.com/users` (Fallback: `./data/users.json`)[cite: 77]
* **Method:** `GET` & `POST`[cite: 77, 78]
* **Status Code:** `200 OK` (Sukses GET), `201 Created` (Sukses POST), `404 Not Found` (Error)[cite: 77, 78]
* **Format Data:** JSON[cite: 77, 78, 79]

## Dokumentasi Backend REST API (Modul 9)

**Base URL:** `http://localhost:8000/api` (atau `http://localhost/pemweb-obe/api`)

| Endpoint | Method | Status Code | Content-Type | Deskripsi |
| :--- | :---: | :---: | :---: | :--- |
| `/health.php` | `GET` | `200 OK` | `application/json` | Memeriksa status kesehatan server backend PHP 8.4. |
| `/alats.php` | `GET` | `200 OK` | `application/json` | Mengambil seluruh daftar inventaris alat pemanggil ikan. |
| `/alats.php` | `POST` | `201 Created` | `application/json` | Menambahkan data alat baru dengan input JSON tervalidasi. |
| `/alats.php` | `POST` | `400 Bad Request` | `application/json` | Dikembalikan jika format body JSON rusak / syntax error. |
| `/alats.php` | `POST` | `415 Unsupported` | `application/json` | Dikembalikan jika header `Content-Type` bukan `application/json`. |
| `/alats.php` | `POST` | `422 Unprocessable`| `application/json` | Dikembalikan jika nama kosong, nama > 100 karakter, atau jumlah < 0. |
| `/alats.php` | `DELETE` | `405 Not Allowed` | `application/json` | Dikembalikan ketika memanggil HTTP Method yang belum didukung. |

### Konfigurasi Environment & Composer
- **PHP Version:** PHP 8.4+
- **Configuration Files:** `.env.example` (template), `.env` (lokal & disembunyikan via `.gitignore`)
- **Dependency Validation:** `composer validate`

# Dokumentasi REST API Alat LACUBA (Modul 11)

| HTTP Method | Path / Endpoint | Tujuan | Query Parameter / Body | Status Code Success | Status Code Fail / Error |
| ----------- | --------------- | ------ | ---------------------- | ------------------- | ------------------------ |
| **GET** | `/api/alats.php` | Mengambil daftar alat (Collection) | Query: `q`, `kategori`, `page`, `limit` | `200 OK` (JSON) | `500` (Server Error) |
| **GET** | `/api/alats.php?id={id}` | Mengambil 1 data alat berdasarkan ID | Query: `id` (integer) | `200 OK` (JSON) | `400` (Bad ID), `404` (Not Found) |
| **POST** | `/api/alats.php` | Menambah alat baru | Body JSON: `nama`, `kategori`, `jumlah`, `kondisi`, `lokasi` | `201 Created` (JSON) | `422` (Validation Error) |
| **PUT** | `/api/alats.php?id={id}` | Memperbarui data alat | Query: `id` \| Body JSON: field data lengkap | `200 OK` (JSON) | `400`, `404`, `422` |
| **DELETE** | `/api/alats.php?id={id}` | Menghapus data alat | Query: `id` (integer) | `204 No Content` | `400`, `404` (Not Found) |

## Dokumentasi Authentication & Authorization (Modul 12)

### 1. Matriks Hak Akses (Role-Based Access Control / RBAC)
Berikut adalah matriks otorisasi server-side yang diterapkan pada setiap endpoint REST API proyek:

| Endpoint Path | HTTP Method | Anonymous (Belum Login) | Role `viewer` | Role `petugas` | Role `admin` | Penjagaan Helper Server-Side |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `/api/login.php` | `POST` | Public | Public | Public | Public | Bebas diakses untuk autentikasi awal |
| `/api/logout.php` | `POST` | Denied (405/200) | `200 OK` | `200 OK` | `200 OK` | Membersihkan `$_SESSION` & `session_destroy()` |
| `/api/me.php` | `GET` | Denied (401) | `200 OK` | `200 OK` | `200 OK` | Memanggil `requireLogin()` |
| `/api/alats.php` | `GET` | `200 OK` | `200 OK` | `200 OK` | `200 OK` | Publik (Read Collection & Single Item) |
| `/api/alats.php` | `POST` | Denied (401) | Denied (403) | `201 Created` | `201 Created` | Memanggil `requireRole(['admin', 'petugas'])` |
| `/api/alats.php?id={id}` | `PUT`/`PATCH` | Denied (401) | Denied (403) | `200 OK` | `200 OK` | Memanggil `requireRole(['admin', 'petugas'])` |
| `/api/alats.php?id={id}` | `DELETE` | Denied (401) | Denied (403) | Denied (403) | `204 No Content` | Memanggil `requireRole(['admin'])` |

---

### 2. Laporan Pengujian Skenario Akses (Thunder Client Evidence)

#### Skenario 1: Anonymous Access (Belum Login)
* **Target Request:** `POST /api/alats.php`
* **Kondisi Header/Cookie:** Tanpa cookie session `PHPSESSID`.
* **HTTP Status Code:** `401 Unauthorized`
* **Response Body JSON:**
  ```json
  {
    "success": false,
    "error": {
      "code": "UNAUTHORIZED",
      "message": "Silakan login terlebih dahulu."
    }
  }

  ## Security Review & Remediation (Modul 13 - OWASP Top 10:2025)

### 1. Tabel Temuan Security Review (Langkah Praktikum 8)
Berikut adalah dokumentasi hasil pemeriksaan keamanan, perbaikan (*patch*), dan pengujian ulang (*retest*) pada proyek **Sistem Pemantauan Alat Pemanggil Ikan (LACUBA)**:

| ID | Risiko (OWASP Top 10:2025) | Bukti (*Before*) | Severity Relatif & Alasan | Perbaikan (*Patch*) | Retest Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **F01** | **A01: Broken Access Control (CSRF)** | Endpoint `POST`, `PUT`, dan `DELETE` pada `/api/alats.php` sebelumnya hanya memvalidasi session cookie tanpa token anti-CSRF, sehingga rentan terhadap pemalsuan request lintas situs. | **High** — Dampak tinggi karena data inventaris alat dapat diubah atau dihapus tanpa sepengetahuan pengguna yang sah apabila membuka tautan berbahaya. | Menambahkan pembangkitan token acak 32-byte (`random_bytes(32)`) di `config/session.php` serta validasi `hash_equals()` melalui fungsi `verifyCsrfToken()` di `config/auth.php` dan `api/alats.php`. | **FIXED** (`POST` tanpa header `X-CSRF-Token` yang valid ditolak dengan status `403 Forbidden`). |
| **F02** | **A01: Broken Access Control (Privilege Escalation)** | Pengujian pengiriman HTTP request manual `DELETE /api/alats.php?id=5` menggunakan sesi login akun ber-role `viewer`. | **High** — Pembatasan tombol di antarmuka (UI) saja tidak mencegah manipulasi request langsung melalui Thunder Client atau cURL. | Memastikan pengecekan otorisasi di sisi server (`requireRole(['admin'])`) dijalankan pada `api/alats.php` sebelum eksekusi query `DELETE`. | **FIXED** (Request `DELETE` dari akun `viewer` ditolak server dengan status `403 Forbidden` dan data tetap utuh). |
| **F03** | **A05: Cross-Site Scripting (XSS)** | Rendering data alat dari database/API (`nama`, `kategori`, `lokasi`) pada antarmuka daftar kartu di `js/app.js`. | **Medium** — Jika data dari input pengguna dirender dengan `innerHTML`, skrip berbahaya dapat dieksekusi oleh browser pengguna lain. | Memastikan seluruh perenderan data dinamis pada `renderLocalItems()` dan `renderUsersToDOM()` di `js/app.js` menggunakan `.textContent` dan `document.createElement()`. | **FIXED** (Input berisi tag HTML/skrip seperti `<script>alert('XSS')</script>` ditampilkan murni sebagai teks biasa). |
| **F04** | **A03: Software Supply Chain Failures** | Pemeriksaan dependensi pihak ketiga (`vlucas/phpdotenv` dan paket pendukungnya) pada `composer.json` dan `composer.lock`. | **Low** — Library hanya digunakan untuk memuat variabel konfigurasi `.env` di sisi server dan tidak ditemukan kerentanan aktif. | Memperbarui Composer ke versi `2.11.2`, menjalankan `composer audit`, dan mengunci versi paket pada `composer.lock` tanpa auto-upgrade sembarangan. | **VERIFIED** (`No security vulnerability advisories found`). |

---

### 2. OWASP Top 10:2025 Security Checklist
- [x] **A01 - Broken Access Control (RBAC):** Seluruh endpoint modifikasi data (`POST`, `PUT`, `DELETE`) memeriksa peran pengguna (`admin`, `petugas`, `viewer`) di server melalui `requireRole()`.
- [x] **A01 - CSRF Protection:** Setiap sesi memiliki `csrf_token` unik (`bin2hex(random_bytes(32))`) yang diverifikasi menggunakan `hash_equals()`.
- [x] **A02 - Security Misconfiguration & Secret Handling:** File `.env` dimasukkan ke `.gitignore`, template `.env.example` bebas password asli, dan error database ke klien menggunakan pesan generik.
- [x] **A03 - Software Supply Chain:** Audit dependensi (`composer audit`) telah dijalankan dan bebas dari *security advisories*.
- [x] **A05 - SQL Injection:** Seluruh query SQL dinamis menggunakan *Prepared Statement* PDO dengan *named parameter binding*.
- [x] **A05 - Cross-Site Scripting (XSS):** Penyisipan teks dinamis ke DOM menggunakan `.textContent` (bebas `.innerHTML` pada data tidak tepercaya).
- [x] **A07 & A10 - Authentication & Error Handling:** Password di-hash menggunakan `password_hash()`, sesi diregenerasi saat login (`session_regenerate_id(true)`), dan exception dicatat pada `error_log()`.

---

### 3. Ringkasan Risiko Residual (Residual Risk)
1. **Cookie Flag `Secure` pada Lingkungan Lokal (Diterima Sementara):** Karena pengembangan dan pengujian dijalankan di `http://localhost` (Laragon 5), parameter cookie `secure` bernilai `false` secara otomatis dan akan aktif (`true`) ketika aplikasi di-deploy pada server HTTPS.
2. **Pembatasan Percobaan Login / Rate Limiting (Masuk Backlog):** Mekanisme pembatasan frekuensi percobaan login untuk mencegah serangan *brute-force* belum diterapkan di level kode aplikasi dan dijadwalkan untuk pengembangan tahap berikutnya.

---
# TEST PLAN & HASIL PENGUJIAN APLIKASI
**Proyek:** Sistem Pemantauan Alat Pemanggil Ikan (Bubu Lacuba) - Pesisir Tarakan  
**Environment Lokal:** Laragon 5 (PHP 8.4, MySQL/MariaDB)  

## Tabel Skenario Pengujian (12 Utama + 2 Negative Test Latihan)

| ID | Fitur / Modul | Skenario Pengujian | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Authentication | Login menggunakan kredensial `admin` yang valid (`POST /api/login.php`) | Status `200 OK`, session aktif, dashboard tampil | Status `200 OK`, session aktif & data user termuat | **PASS** |
| **TC-02** | Authentication | Login menggunakan password yang salah (`POST /api/login.php`) | Status `401 Unauthorized`, pesan error generik tampil | Status `401 Unauthorized`, pesan error generik tampil | **PASS** |
| **TC-03** | Authorization (Role) | Akun dengan role `viewer` mencoba menghapus data (`DELETE /api/alats.php?id=1`) | Status `403 Forbidden`, akses ditolak server | Status `403 Forbidden`, data tidak terhapus | **PASS** |
| **TC-04** | Authorization (Role) | Akun dengan role `viewer` mencoba menambah data (`POST /api/alats.php`) | Status `403 Forbidden`, akses ditolak server | Status `403 Forbidden`, data ditolak | **PASS** |
| **TC-05** | CRUD - Create | Akun `admin`/`petugas` menambah alat baru dengan data valid (`POST /api/alats.php`) | Status `201 Created`, data tersimpan di MySQL & tampil di daftar | Status `201 Created`, data baru muncul di dashboard | **PASS** |
| **TC-06** | CRUD - Read & Filter | Mengambil daftar alat dengan filter kategori (`GET /api/alats.php?kategori=Pencahayaan`) | Status `200 OK`, hanya menampilkan alat kategori Pencahayaan | Status `200 OK`, hasil terfilter sesuai kategori | **PASS** |
| **TC-07** | CRUD - Update | Akun `admin`/`petugas` mengubah kondisi alat (`PUT /api/alats.php?id=1`) | Status `200 OK`, perubahan tersimpan di database | Status `200 OK`, kondisi alat terbarui | **PASS** |
| **TC-08** | CRUD - Delete | Akun `admin` menghapus data alat dengan token CSRF valid (`DELETE /api/alats.php?id=1`) | Status `204 No Content`, data terhapus dari database | Status `204 No Content`, data hilang dari daftar | **PASS** |
| **TC-09** | Validation | Mengirim form tambah alat dengan `nama` kosong (`POST /api/alats.php`) | Status `422 Unprocessable Entity` + pesan error per field | Status `422`, pesan "Nama alat wajib diisi" muncul | **PASS** |
| **TC-10** | Validation | Mengirim jumlah unit bernilai negatif (`jumlah = -5`) | Status `422 Unprocessable Entity` + pesan validasi angka | Status `422`, input negatif ditolak | **PASS** |
| **TC-11** | API Error Handling | Simulasi kegagalan koneksi database (`DB_NAME` salah & `APP_DEBUG=false`) | Status `500 Internal Server Error`, hanya pesan generik tanpa detail server | Status `500`, JSON menampilkan pesan generik aman | **PASS** |
| **TC-12** | Responsive Flow | Membuka halaman utama pada viewport mobile `320px` | Layout menyesuaikan 1 kolom tanpa *horizontal scroll* | Layout rapi 1 kolom, tidak ada *horizontal scroll* | **PASS** |
| **TC-13** | Negative Test 1 (Latihan) | Mengakses endpoint `POST /api/alats.php` secara anonim (tanpa login/session) | Status `401 Unauthorized`, permintaan ditolak | Status `401 Unauthorized`, ditolak oleh `requireRole` | **PASS** |
| **TC-14** | Negative Test 2 (Latihan) | Mengakses atau menghapus ID alat yang tidak ada di database (`GET /api/alats.php?id=99999`) | Status `404 Not Found` dengan kode `NOT_FOUND` | Status `404 Not Found`, pesan "Data alat tidak ditemukan" | **PASS** |
-- --------------------------------------------------------
-- Host:                         127.0.0.1
-- Server version:               5.7.33 - MySQL Community Server (GPL)
-- Server OS:                    Win64
-- HeidiSQL Version:             11.2.0.6213
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

-- Dumping structure for table pemweb_obe.alat
CREATE TABLE IF NOT EXISTS `alat` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `nama` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kategori` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `jumlah` int(10) unsigned NOT NULL DEFAULT '0',
  `kondisi` enum('Baik','Perlu Cek','Rusak') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Baik',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_alat_kategori` (`kategori`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table pemweb_obe.alat: ~3 rows (approximately)
/*!40000 ALTER TABLE `alat` DISABLE KEYS */;
INSERT INTO `alat` (`id`, `nama`, `kategori`, `jumlah`, `kondisi`, `created_at`, `updated_at`) VALUES
	(1, 'LED Underwater', 'Pencahayaan', 1, 'Baik', '2026-10-28 09:33:21', '2026-10-28 09:33:21'),
	(4, 'Baterai 18650', 'Power Supply', 4, 'Perlu Cek', '2026-10-28 09:33:21', '2026-10-28 09:33:21'),
	(5, 'Modul Step Down LM2596', 'Power Supply', 1, 'Baik', '2026-10-28 09:33:21', '2026-10-28 09:33:21');
/*!40000 ALTER TABLE `alat` ENABLE KEYS */;

-- Dumping structure for table pemweb_obe.peminjaman
CREATE TABLE IF NOT EXISTS `peminjaman` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) unsigned NOT NULL,
  `alat_id` bigint(20) unsigned NOT NULL,
  `lokasi_penempatan` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Pesisir Amal',
  `jumlah` int(10) unsigned NOT NULL DEFAULT '1',
  `tanggal_pinjam` date NOT NULL,
  `tanggal_kembali` date DEFAULT NULL,
  `status` enum('Diajukan','Dipinjam','Selesai','Ditolak') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Diajukan',
  `catatan_kondisi` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_peminjaman_user` (`user_id`),
  KEY `fk_peminjaman_alat` (`alat_id`),
  KEY `idx_peminjaman_status` (`status`),
  CONSTRAINT `fk_peminjaman_alat` FOREIGN KEY (`alat_id`) REFERENCES `alat` (`id`),
  CONSTRAINT `fk_peminjaman_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table pemweb_obe.peminjaman: ~1 rows (approximately)
/*!40000 ALTER TABLE `peminjaman` DISABLE KEYS */;
INSERT INTO `peminjaman` (`id`, `user_id`, `alat_id`, `lokasi_penempatan`, `jumlah`, `tanggal_pinjam`, `tanggal_kembali`, `status`, `catatan_kondisi`, `created_at`) VALUES
	(1, 2, 1, 'Pesisir Amal', 1, '2026-10-25', NULL, 'Dipinjam', NULL, '2026-10-28 09:33:21');
/*!40000 ALTER TABLE `peminjaman` ENABLE KEYS */;

-- Dumping structure for table pemweb_obe.users
CREATE TABLE IF NOT EXISTS `users` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `nama` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password_hash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('admin','petugas','viewer') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'viewer',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table pemweb_obe.users: ~5 rows (approximately)
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` (`id`, `nama`, `email`, `password_hash`, `role`, `created_at`) VALUES
	(1, 'Muhammad Bintang Prasetya', 'bintang@tarakan.go.id', '$2y$10$e0MYzXyjpJS7Pd0RVvHwHe1fS3X9/21uJ5K7X0.', 'viewer', '2026-10-28 09:33:21'),
	(2, 'Nelayan Pesisir Amal', 'nelayan@tarakan.go.id', '$2y$10$e0MYzXyjpJS7Pd0RVvHwHe1fS3X9/21uJ5K7X0.', 'viewer', '2026-10-28 09:33:21'),
	(3, 'Administrator Lacuba', 'admin@lacuba.com', '$2y$12$eBuxe2TQMd8UqugcoeuYn.U.oJCTVnBthahkpFSp2xBAdmzYLAZbG', 'admin', '2026-11-11 17:21:44'),
	(4, 'Petugas Lapangan', 'petugas@lacuba.com', '$2y$12$/OacV9UALGZaXsgz3/U97OKgrYvq1.tsupjmgfo3SzTR7KUzsIRZu', 'petugas', '2026-11-11 17:21:45'),
	(15, 'Viewer Nelayan', 'viewer@lacuba.com', '$2y$12$0xkPLRKlt5JYyuOojATT1ubWiD4K6jC238JBvE1fL8rtcG6/oY4mC', 'viewer', '2026-11-11 17:33:25'),
	(16, 'Muh Bintang', 'operator@pesisirtarakan.id', '$2y$12$YFk592Co7Mb1rl9W0mhBROIrjJpwwaaBfBwmhUiLyHknz//NFKE1.', 'petugas', '2026-11-18 09:16:35');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;

/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;

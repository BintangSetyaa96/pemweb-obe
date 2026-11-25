<?php
// config/session.php
// TAG [MODUL 12 - LANGKAH 3 & KELOLA SESSION AMAN]
declare(strict_types=1);

$isHttps = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';

session_set_cookie_params([
    'lifetime' => 0,
    'path'     => '/',
    'secure'   => $isHttps, // false pada HTTP lokal (Laragon); true pada production HTTPS
    'httponly' => true,      // Mencegah XSS membaca cookie session ID
    'samesite' => 'Lax',     // Proteksi cross-site dasar
]);

if (session_status() !== PHP_SESSION_ACTIVE) {
    session_start();
}

// TAG [MODUL 13 - LANGKAH 5A]: Generate CSRF Token unik per session
if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}
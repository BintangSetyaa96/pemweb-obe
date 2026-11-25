<?php
// api/logout.php
// TAG [MODUL 12 - LANGKAH 6 & ENDPOINT LOGOUT AMAN]
declare(strict_types=1);

require_once dirname(__DIR__) . '/config/session.php';

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Logout harus menggunakan method POST.']);
    exit;
}

// 1. Kosongkan array session
$_SESSION = [];

// 2. Hapus cookie session dari peramban
if (ini_get('session.use_cookies')) {
    $params = session_get_cookie_params();
    setcookie(session_name(), '', [
        'expires'  => time() - 42000,
        'path'     => $params['path'],
        'domain'   => $params['domain'],
        'secure'   => (bool) $params['secure'],
        'httponly' => (bool) $params['httponly'],
        'samesite' => $params['samesite'] ?? 'Lax',
    ]);
}

// 3. Hancurkan sesi di server
session_destroy();

echo json_encode([
    'success' => true,
    'message' => 'Logout berhasil. Sesi telah diakhiri secara aman.'
], JSON_UNESCAPED_UNICODE);
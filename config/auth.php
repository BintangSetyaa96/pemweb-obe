<?php
// config/auth.php
// TAG [MODUL 12 - LANGKAH 4 & HELPER AUTHORIZATION]
declare(strict_types=1);

require_once __DIR__ . '/session.php';

// Menjamin pengguna sudah login (Authentication)
function requireLogin(): int {
    if (empty($_SESSION['user_id'])) {
        http_response_code(401);
        echo json_encode([
            'success' => false,
            'error'   => ['code' => 'UNAUTHORIZED', 'message' => 'Silakan login terlebih dahulu.']
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }
    return (int) $_SESSION['user_id'];
}

// Menjamin pengguna memiliki role yang sesuai (Authorization/RBAC)
function requireRole(array $roles): void {
    requireLogin();
    
    $userRole = $_SESSION['role'] ?? '';
    if (!in_array($userRole, $roles, true)) {
        http_response_code(403);
        echo json_encode([
            'success' => false,
            'error'   => ['code' => 'FORBIDDEN', 'message' => 'Akses ditolak. Anda tidak memiliki izin untuk fitur ini.']
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }
}

// TAG [MODUL 13 - LANGKAH 5B]: Verifikasi CSRF Token dengan hash_equals()
function verifyCsrfToken(): void {
    $sessionToken = $_SESSION['csrf_token'] ?? '';
    // Cek dari header X-CSRF-Token (Fetch API) atau input POST 'csrf' (Form HTML)
    $requestToken = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? ($_POST['csrf'] ?? '');

    if ($sessionToken === '' || !hash_equals($sessionToken, (string)$requestToken)) {
        http_response_code(403);
        echo json_encode([
            'success' => false,
            'error'   => [
                'code'    => 'INVALID_CSRF',
                'message' => 'Permintaan tidak valid (CSRF Token gagal diverifikasi).'
            ]
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }
}
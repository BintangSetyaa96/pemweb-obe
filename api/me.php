<?php
// api/me.php
// TAG [MODUL 12 - LATIHAN 2 & PROFILE CURRENT USER]
declare(strict_types=1);

require_once dirname(__DIR__) . '/config/session.php';
require_once dirname(__DIR__) . '/config/auth.php';
require_once dirname(__DIR__) . '/config/database.php';

header('Content-Type: application/json; charset=utf-8');

// Memastikan user sudah login
$userId = requireLogin();

$pdo  = db();
$stmt = $pdo->prepare('SELECT id, nama, email, role, created_at FROM users WHERE id = :id');
$stmt->execute(['id' => $userId]);
$user = $stmt->fetch();

if (!$user) {
    http_response_code(404);
    echo json_encode(['success' => false, 'error' => 'User tidak ditemukan.']);
    exit;
}

echo json_encode([
    'success'    => true,
    'csrf_token' => $_SESSION['csrf_token'] ?? '', // TAG [MODUL 13 - LANGKAH 5C]
    'data'       => $user
], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
<?php
// api/login.php
// TAG [MODUL 12 - LANGKAH 2 & ENDPOINT LOGIN AUTHENTICATION]
declare(strict_types=1);

require_once dirname(__DIR__) . '/config/session.php';
require_once dirname(__DIR__) . '/config/database.php';

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed. Gunakan POST.']);
    exit;
}

$rawInput = file_get_contents('php://input');
$input    = json_decode($rawInput, true) ?? $_POST;

$email    = trim((string)($input['email'] ?? ''));
$password = (string)($input['password'] ?? '');

if ($email === '' || $password === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Email dan password wajib diisi.']);
    exit;
}

$pdo  = db();
$stmt = $pdo->prepare('SELECT id, nama, email, password_hash, role FROM users WHERE email = :email');
$stmt->execute(['email' => $email]);
$user = $stmt->fetch();

// Mencegah enumeration attack dengan pesan error generik
if (!$user || !password_verify($password, $user['password_hash'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'error' => 'Email atau password salah.']);
    exit;
}

// Regenerasi Session ID untuk Mencegah Session Fixation
session_regenerate_id(true);

$_SESSION['user_id'] = (int) $user['id'];
$_SESSION['role']    = $user['role'];

echo json_encode([
    'success' => true,
    'message' => 'Login berhasil.',
    'data'    => [
        'id'    => (int) $user['id'],
        'nama'  => $user['nama'],
        'email' => $user['email'],
        'role'  => $user['role']
    ]
], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
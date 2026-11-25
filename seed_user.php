<?php
// seed_user.php
// TAG [MODUL 12 - LANGKAH 1 & SEED USER DENGAN PASSWORD HASH]
declare(strict_types=1);

require_once __DIR__ . '/config/database.php';

try {
    $pdo = db();
    
    // Pastikan tabel users sudah siap
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            nama VARCHAR(100) NOT NULL,
            email VARCHAR(100) NOT NULL UNIQUE,
            password_hash VARCHAR(255) NOT NULL,
            role ENUM('admin', 'petugas', 'viewer') NOT NULL DEFAULT 'viewer',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    ");

    $usersSeed = [
        ['nama' => 'Administrator Lacuba', 'email' => 'admin@lacuba.com', 'password' => 'admin123', 'role' => 'admin'],
        ['nama' => 'Petugas Lapangan',     'email' => 'petugas@lacuba.com', 'password' => 'petugas123', 'role' => 'petugas'],
        ['nama' => 'Viewer Nelayan',       'email' => 'viewer@lacuba.com', 'password' => 'viewer123', 'role' => 'viewer'],
    ];

    $stmt = $pdo->prepare('INSERT INTO users (nama, email, password_hash, role) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), role = VALUES(role)');

    foreach ($usersSeed as $u) {
        $hash = password_hash($u['password'], PASSWORD_DEFAULT);
        $stmt->execute([$u['nama'], $u['email'], $hash, $u['role']]);
    }

    echo "<h3>Seed User Berhasil Dilakukan!</h3>";
    echo "<ul>";
    echo "<li><strong>Admin:</strong> admin@lacuba.com | Pass: admin123</li>";
    echo "<li><strong>Petugas:</strong> petugas@lacuba.com | Pass: petugas123</li>";
    echo "<li><strong>Viewer:</strong> viewer@lacuba.com | Pass: viewer123</li>";
    echo "</ul>";

} catch (Throwable $e) {
    echo "Error Seed: " . $e->getMessage();
}
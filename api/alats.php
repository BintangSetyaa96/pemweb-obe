<?php
// api/alats.php
// TAG [MODUL 12 & 13 - INTEGRASI AUTHORIZATION & SECURE CODING REST API CRUD ALATS]
declare(strict_types=1);

require_once dirname(__DIR__) . '/config/database.php';
require_once dirname(__DIR__) . '/config/session.php';
require_once dirname(__DIR__) . '/config/auth.php';

// Header Response JSON & CORS Handling
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
// TAG [MODUL 13 - LANGKAH 5]: Izinkan header X-CSRF-Token untuk request Fetch API
header('Access-Control-Allow-Headers: Content-Type, Accept, X-CSRF-Token');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];

// Helper Response JSON
function sendJson(int $statusCode, array $payload): void {
    http_response_code($statusCode);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    exit;
}

try {
    $pdo = db();

    // =========================================================================
    // READ COLLECTION & READ BY ID (GET) -> Terbuka untuk Public / User Login
    // =========================================================================
    if ($method === 'GET') {
        $id = filter_var($_GET['id'] ?? null, FILTER_VALIDATE_INT);

        if ($id !== false && $id !== null) {
            if ($id <= 0) {
                sendJson(400, [
                    'success' => false,
                    'error'   => ['code' => 'INVALID_ID', 'message' => 'Parameter ID tidak valid.']
                ]);
            }

            // TAG [MODUL 13 - LANGKAH 2]: Prepared Statement untuk mencegah SQL Injection pada parameter ID
            $stmt = $pdo->prepare('SELECT * FROM alat WHERE id = :id');
            $stmt->execute(['id' => $id]);
            $alat = $stmt->fetch();

            if (!$alat) {
                sendJson(404, [
                    'success' => false,
                    'error'   => ['code' => 'NOT_FOUND', 'message' => 'Data alat tidak ditemukan.']
                ]);
            }

            sendJson(200, ['success' => true, 'data' => $alat]);
        }

        $kategori = trim((string)($_GET['kategori'] ?? ''));
        $q        = trim((string)($_GET['q'] ?? ''));
        $page     = max(1, (int)($_GET['page'] ?? 1));
        $limit    = max(1, min(50, (int)($_GET['limit'] ?? 5)));
        $offset   = ($page - 1) * $limit;

        $whereClauses = [];
        $params       = [];

        // TAG [MODUL 13 - LANGKAH 2]: Parameterized Query untuk filter kategori & pencarian (Tanpa SQL Concatenation)
        if ($kategori !== '') {
            $whereClauses[] = 'kategori = :kategori';
            $params['kategori'] = $kategori;
        }

        if ($q !== '') {
            $whereClauses[] = '(nama LIKE :q OR lokasi LIKE :q)';
            $params['q'] = '%' . $q . '%';
        }

        $whereSql = $whereClauses ? 'WHERE ' . implode(' AND ', $whereClauses) : '';

        $stmtCount = $pdo->prepare("SELECT COUNT(*) FROM alat {$whereSql}");
        $stmtCount->execute($params);
        $totalItems = (int)$stmtCount->fetchColumn();
        $totalPages = (int)ceil($totalItems / $limit);

        $dataSql = "SELECT * FROM alat {$whereSql} ORDER BY id DESC LIMIT :limit OFFSET :offset";
        $stmtData = $pdo->prepare($dataSql);
        
        foreach ($params as $key => $val) {
            $stmtData->bindValue(':' . $key, $val);
        }
        $stmtData->bindValue(':limit', $limit, PDO::PARAM_INT);
        $stmtData->bindValue(':offset', $offset, PDO::PARAM_INT);
        $stmtData->execute();
        $items = $stmtData->fetchAll();

        sendJson(200, [
            'success'    => true,
            'count'      => count($items),
            'pagination' => [
                'total_items'  => $totalItems,
                'total_pages'  => $totalPages,
                'current_page' => $page,
                'limit'        => $limit
            ],
            'data'       => $items
        ]);
    }

    // =========================================================================
    // CREATE RESOURCE (POST) -> Hanya 'admin' dan 'petugas'
    // =========================================================================
    if ($method === 'POST') {
        // TAG [MODUL 13 - LANGKAH 4]: Server-Side Authorization Check
        requireRole(['admin', 'petugas']);
        // TAG [MODUL 13 - LANGKAH 5]: Verifikasi CSRF Token sebelum mengubah data
        verifyCsrfToken();

        $rawInput = file_get_contents('php://input');
        $input = json_decode($rawInput, true) ?? $_POST;

        $nama     = trim((string)($input['nama'] ?? ''));
        $kategori = trim((string)($input['kategori'] ?? ''));
        $jumlah   = filter_var($input['jumlah'] ?? null, FILTER_VALIDATE_INT);
        $kondisi  = trim((string)($input['kondisi'] ?? 'Baik'));
        $lokasi   = trim((string)($input['lokasi'] ?? 'Pesisir Amal'));

        $fields = [];
        if ($nama === '') $fields['nama'] = 'Nama alat wajib diisi.';
        if (mb_strlen($nama) < 3) $fields['nama'] = 'Nama alat minimal 3 karakter.';
        if ($kategori === '') $fields['kategori'] = 'Kategori wajib dipilih.';
        if ($jumlah === false || $jumlah < 0) $fields['jumlah'] = 'Jumlah unit harus angka non-negatif.';

        if (!empty($fields)) {
            sendJson(422, [
                'success' => false,
                'error'   => [
                    'code'    => 'VALIDATION_ERROR',
                    'message' => 'Input data tidak valid.',
                    'fields'  => $fields
                ]
            ]);
        }

        // TAG [MODUL 13 - LANGKAH 2]: Prepared Statement INSERT
        $stmt = $pdo->prepare('
            INSERT INTO alat (nama, kategori, jumlah, kondisi, lokasi)
            VALUES (:nama, :kategori, :jumlah, :kondisi, :lokasi)
        ');
        $stmt->execute([
            'nama'     => $nama,
            'kategori' => $kategori,
            'jumlah'   => $jumlah,
            'kondisi'  => $kondisi,
            'lokasi'   => $lokasi
        ]);

        $newId = (int)$pdo->lastInsertId();

        sendJson(201, [
            'success' => true,
            'message' => 'Data alat berhasil ditambahkan.',
            'data'    => array_merge(['id' => $newId], compact('nama', 'kategori', 'jumlah', 'kondisi', 'lokasi'))
        ]);
    }

    // =========================================================================
    // UPDATE RESOURCE (PUT/PATCH) -> Hanya 'admin' dan 'petugas'
    // =========================================================================
    if ($method === 'PUT' || $method === 'PATCH') {
        // TAG [MODUL 13 - LANGKAH 4]: Server-Side Authorization Check
        requireRole(['admin', 'petugas']);
        // TAG [MODUL 13 - LANGKAH 5]: Verifikasi CSRF Token sebelum mengubah data
        verifyCsrfToken();

        $id = filter_var($_GET['id'] ?? null, FILTER_VALIDATE_INT);
        if (!$id || $id <= 0) {
            sendJson(400, [
                'success' => false,
                'error'   => ['code' => 'BAD_REQUEST', 'message' => 'ID alat tidak valid.']
            ]);
        }

        $checkStmt = $pdo->prepare('SELECT id FROM alat WHERE id = :id');
        $checkStmt->execute(['id' => $id]);
        if (!$checkStmt->fetch()) {
            sendJson(404, [
                'success' => false,
                'error'   => ['code' => 'NOT_FOUND', 'message' => 'Data alat tidak ditemukan.']
            ]);
        }

        $input    = json_decode(file_get_contents('php://input'), true) ?? [];
        $nama     = trim((string)($input['nama'] ?? ''));
        $kategori = trim((string)($input['kategori'] ?? ''));
        $jumlah   = filter_var($input['jumlah'] ?? null, FILTER_VALIDATE_INT);
        $kondisi  = trim((string)($input['kondisi'] ?? 'Baik'));
        $lokasi   = trim((string)($input['lokasi'] ?? 'Pesisir Amal'));

        if ($nama === '' || $kategori === '' || $jumlah === false || $jumlah < 0) {
            sendJson(422, [
                'success' => false,
                'error'   => ['code' => 'VALIDATION_ERROR', 'message' => 'Lengkapi seluruh data secara valid.']
            ]);
        }

        // TAG [MODUL 13 - LANGKAH 2]: Prepared Statement UPDATE
        $stmt = $pdo->prepare('
            UPDATE alat
            SET nama = :nama, kategori = :kategori, jumlah = :jumlah, kondisi = :kondisi, lokasi = :lokasi
            WHERE id = :id
        ');
        $stmt->execute([
            'id'       => $id,
            'nama'     => $nama,
            'kategori' => $kategori,
            'jumlah'   => $jumlah,
            'kondisi'  => $kondisi,
            'lokasi'   => $lokasi
        ]);

        sendJson(200, [
            'success' => true,
            'message' => 'Data alat berhasil diperbarui.',
            'data'    => array_merge(compact('id', 'nama', 'kategori', 'jumlah', 'kondisi', 'lokasi'))
        ]);
    }

    // =========================================================================
    // DELETE RESOURCE -> KHUSUS 'admin'
    // =========================================================================
    if ($method === 'DELETE') {
        // TAG [MODUL 13 - LANGKAH 4]: Server-Side Authorization Check (Menolak viewer & petugas)
        requireRole(['admin']);
        // TAG [MODUL 13 - LANGKAH 5]: Verifikasi CSRF Token sebelum menghapus data
        verifyCsrfToken();

        $id = filter_var($_GET['id'] ?? null, FILTER_VALIDATE_INT);
        if (!$id || $id <= 0) {
            sendJson(400, [
                'success' => false,
                'error'   => ['code' => 'BAD_REQUEST', 'message' => 'ID tidak valid untuk penghapusan.']
            ]);
        }

        $checkStmt = $pdo->prepare('SELECT id FROM alat WHERE id = :id');
        $checkStmt->execute(['id' => $id]);
        if (!$checkStmt->fetch()) {
            sendJson(404, [
                'success' => false,
                'error'   => ['code' => 'NOT_FOUND', 'message' => 'Data alat tidak ditemukan atau sudah dihapus.']
            ]);
        }

        // TAG [MODUL 13 - LANGKAH 2]: Prepared Statement DELETE
        $stmt = $pdo->prepare('DELETE FROM alat WHERE id = :id');
        $stmt->execute(['id' => $id]);

        http_response_code(204);
        exit;
    }

    header('Allow: GET, POST, PUT, PATCH, DELETE');
    sendJson(405, [
        'success' => false,
        'error'   => ['code' => 'METHOD_NOT_ALLOWED', 'message' => 'HTTP Method tidak diizinkan.']
    ]);

} catch (Throwable $e) {
    error_log('[Modul 13 DB Error]: ' . $e->getMessage());

    sendJson(500, [
        'success' => false,
        'error'   => [
            'code'    => 'INTERNAL_SERVER_ERROR',
            'message' => 'Terjadi kesalahan internal pada server database.'
        ]
    ]);
}
<?php
// TAG [MODUL 09 - LANGKAH 1]: Main Router Entry Point Backend API
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

$method = $_SERVER['REQUEST_METHOD'];
$path   = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// Normalisasi Path URL
$basePath = '/pemweb-obe/api';
$requestRoute = str_replace($basePath, '', $path);
$requestRoute = rtrim($requestRoute, '/');

// Routing Sederhana
if ($requestRoute === '/health' || $requestRoute === '/health.php') {
    require __DIR__ . '/health.php';
} elseif ($requestRoute === '/alats' || $requestRoute === '/alats.php' || $requestRoute === '') {
    require __DIR__ . '/alats.php';
} else {
    // Fallback Route 404 Not Found
    http_response_code(404);
    echo json_encode([
        'success' => false,
        'error'   => 'Endpoint route tidak ditemukan (404 Not Found)'
    ], JSON_UNESCAPED_UNICODE);
    exit;
}
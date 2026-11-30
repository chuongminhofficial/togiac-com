<?php

declare(strict_types=1);

/**
 * Tố Giác Số (togiac.com) — PHP 8+ Open API Batch-Check Example
 * Một sản phẩm của Chương Minh Studio
 *
 * Chạy thử:
 *   TOGIAC_API_KEY="tg_live_..." php examples/check_account.php
 */

$apiBase = rtrim((string) (getenv('TOGIAC_API_BASE') ?: 'https://api.l.lc/togiac'), '/');
$apiKey  = trim((string) getenv('TOGIAC_API_KEY'));

if ($apiKey === '') {
    fwrite(STDERR, "Thiếu biến môi trường TOGIAC_API_KEY (tạo miễn phí tại https://togiac.com/developers)\n");
    exit(1);
}

/**
 * Kiểm tra hàng loạt tối đa 50 định danh trong 1 request.
 *
 * @param list<string> $values
 * @return array<string, mixed>
 */
function togiacBatchCheck(string $apiBase, string $apiKey, array $values): array
{
    $ch = curl_init($apiBase . '/api/v1/open/batch-check');
    if ($ch === false) {
        throw new RuntimeException('Không thể khởi tạo cURL.');
    }

    $body = json_encode(['values' => array_values($values)], JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);

    curl_setopt_array($ch, [
        CURLOPT_POST           => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 2,
        CURLOPT_TIMEOUT        => 5,
        CURLOPT_HTTPHEADER     => [
            'Content-Type: application/json',
            'Accept: application/json',
            'X-API-Key: ' . $apiKey,
        ],
        CURLOPT_POSTFIELDS     => $body,
    ]);

    $raw  = curl_exec($ch);
    $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $err  = curl_error($ch);
    curl_close($ch);

    if (!is_string($raw) || $err !== '') {
        throw new RuntimeException('Lỗi kết nối Open API: ' . $err);
    }
    if ($code < 200 || $code >= 300) {
        throw new RuntimeException(sprintf('HTTP %d: %s', $code, $raw));
    }

    /** @var array<string, mixed> $decoded */
    $decoded = json_decode($raw, true, 32, JSON_THROW_ON_ERROR);
    return $decoded;
}

$result = togiacBatchCheck($apiBase, $apiKey, [
    '190368889999',
    '0356123299',
    'dichvucong-capnhat-vneid.com',
]);

echo json_encode($result, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE) . PHP_EOL;

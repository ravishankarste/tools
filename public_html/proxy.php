<?php
// proxy.php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  exit;
}

// Your Apps Script URL
$target = 'https://script.google.com/macros/s/AKfycbxog_uV8lLY5CpA8JxmGuVnm0JmJKvv5_fYj5lT9jG6MdMJE3gBxgPk0MHLezXQZhdS7g/exec';

// Build query string (preserve sheet & key)
$qs = http_build_query($_REQUEST);
$url = $target . '?' . $qs;

// Forward request
$ch = curl_init($url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

// **FOLLOW REDIRECTS** so we end up at the real JSON endpoint
curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
curl_setopt($ch, CURLOPT_MAXREDIRS, 5);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  curl_setopt($ch, CURLOPT_POST, true);
  $body = file_get_contents('php://input');
  curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
  curl_setopt($ch, CURLOPT_POSTFIELDS, $body);
}

$resp = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

http_response_code($httpCode);
echo $resp;
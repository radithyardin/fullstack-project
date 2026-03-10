<?php 
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: *");

// 2. Tangani Preflight Request dari Browser
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// 3. Konfigurasi Database
$host = "localhost";
$user = "root";
$pass = "";
$db   = "deskflow_db"; // Pastikan nama DB di phpMyAdmin sama!

$conn = new mysqli($host, $user, $pass, $db);

// 4. Cek Koneksi
if ($conn->connect_error) {
    echo json_encode(["status" => "error", "message" => "Koneksi DB Gagal"]);
    exit();
}
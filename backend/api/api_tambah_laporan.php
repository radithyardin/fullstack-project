<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once '../config/koneksi.php';

$inputJSON = file_get_contents('php://input');
$data = json_decode($inputJSON, true);

if (!$data) {
    echo json_encode(["status" => "error", "message" => "Data kosong!"]);
    exit();
}

// Ambil data sesuai nama field di React dan kolom di Database
$id_user   = $data['id_user'];
$fasilitas = $conn->real_escape_string($data['fasilitas'] ?? ''); 
$keluhan   = $conn->real_escape_string($data['keluhan'] ?? '');   
$lokasi    = $conn->real_escape_string($data['lokasi'] ?? ''); // <--- INI TAMBAHANNYA
$urgensi   = $data['urgensi'] ?? 'NORMAL'; 
$foto1     = $data['foto1'] ?? '';   
$foto2     = $data['foto2'] ?? '';
$foto3     = $data['foto3'] ?? '';

// Query Insert (Kolom lokasi dan nilainya sudah dimasukkan ke sini)
$sql = "INSERT INTO laporan (id_user, fasilitas, keluhan, lokasi, urgensi, foto1, foto2, foto3) 
        VALUES ('$id_user', '$fasilitas', '$keluhan', '$lokasi', '$urgensi', '$foto1', '$foto2', '$foto3')";

if ($conn->query($sql) === TRUE) {
    echo json_encode(["status" => "success", "message" => "Laporan berhasil dikirim!"]);
} else {
    echo json_encode(["status" => "error", "message" => "Gagal: " . $conn->error]);
}

$conn->close();
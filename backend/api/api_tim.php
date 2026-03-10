<?php
// Izinkan React (yang jalan di port 5173) buat ngambil data dari PHP (CORS)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// Konfigurasi Database
$servername = "localhost";
$username = "root"; // Default XAMPP
$password = "";     // Default XAMPP biasanya kosong
$dbname = "deskflow_db"; // 👈 UBAH INI SESUAI NAMA DATABASE KAMU

// Bikin Koneksi
$conn = new mysqli($servername, $username, $password, $dbname);

// Cek Koneksi
if ($conn->connect_error) {
    echo json_encode([
        "status" => "error",
        "message" => "Koneksi gagal: " . $conn->connect_error
    ]);
    exit();
}

// Ambil data dari tabel
$sql = "SELECT initial, name, role, bio, contact FROM tim_sarpras";
$result = $conn->query($sql);

$data = [];
if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
}

// Kirim data ke React dalam format JSON
echo json_encode([
    "status" => "sukses",
    "data" => $data
]);

$conn->close();

<?php
// 1. IZINKAN AKSES DARI REACT (CORS HEADERS)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// Tangkap preflight request dari browser
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// 2. PANGGIL KONEKSI DATABASE
// Naik satu level keluar dari folder 'api', lalu masuk ke folder 'config'
require_once '../config/koneksi.php';

// 3. AMBIL DATA JSON DARI REACT
$inputJSON = file_get_contents('php://input');
$data = json_decode($inputJSON, true);

// Jika tidak ada data yang dikirim
if (!$data) {
    echo json_encode(["status" => "error", "message" => "Data tidak diterima oleh server."]);
    exit();
}

// 4. BERSIHKAN INPUT UNTUK MENCEGAH ERROR SQL (Sanitasi)
/** @var mysqli $conn */ //
$email = $conn->real_escape_string($data['email']);
$password = $conn->real_escape_string($data['password']); // Tetap amankan string-nya

// 5. CEK KE DATABASE
$sql = "SELECT * FROM users WHERE email = '$email' AND password = '$password' LIMIT 1";
$result = $conn->query($sql);

if ($result && $result->num_rows > 0) {
    // Kalau email dan password cocok
    $user = $result->fetch_assoc();

    // Kirim data user ke React
    echo json_encode([
        "status" => "success",
        "message" => "Login Berhasil",
        "user" => [
            "id" => $user['id'],
            "nama" => $user['nama_lengkap'],
            "role" => strtolower($user['role']), // Dibikin huruf kecil (admin/guru/siswa) biar React gampang bacanya
            "kelas" => $user['kelas'] // Tambahan kalau nanti butuh data kelasnya
        ]
    ]);
} else {
    // Kalau salah email atau password
    echo json_encode(["status" => "error", "message" => "Email atau Password Salah!"]);
}

// Tutup koneksi
$conn->close();

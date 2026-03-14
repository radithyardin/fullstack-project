<?php
// Naik satu level keluar dari folder 'api', lalu masuk ke folder 'config'
require_once '../config/koneksi.php';

$inputJSON = file_get_contents('php://input');
$data = json_decode($inputJSON, true);

if (!$data) {
    echo json_encode(["status" => "error", "message" => "Data tidak valid"]);
    exit();
}
/** @var mysqli $conn */ //

$nama     = $conn->real_escape_string($data['nama']);
$email    = $conn->real_escape_string($data['email']);
$password = $data['password']; // Sebaiknya gunakan password_hash untuk produksi
$role     = $conn->real_escape_string($data['role']);
$kelas    = $conn->real_escape_string($data['kelas']);

// Cek apakah email sudah terdaftar
$checkEmail = $conn->query("SELECT email FROM users WHERE email = '$email'");
if ($checkEmail->num_rows > 0) {
    echo json_encode(["status" => "error", "message" => "Email sudah terdaftar!"]);
    exit();
}

// Simpan ke database (Sesuaikan nama kolom tabel users kamu)
$sql = "INSERT INTO users (nama_lengkap, email, password, role, kelas) 
        VALUES ('$nama', '$email', '$password', '$role', '$kelas')";

if ($conn->query($sql)) {
    echo json_encode(["status" => "success", "message" => "Pendaftaran berhasil!"]);
} else {
    echo json_encode(["status" => "error", "message" => "Gagal menyimpan data: " . $conn->error]);
}

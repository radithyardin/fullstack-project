<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// Tangani preflight request dari React (WAJIB ADA)
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Naik satu level keluar dari folder 'api', lalu masuk ke folder 'config'
require_once '../config/koneksi.php';

// Pastikan memanggil variabel koneksi yang benar. 
// Disini saya samakan menggunakan $conn seperti di api_admin_dashboard.php
$sql = "SELECT id, nama_lengkap, email, role, kelas FROM users ORDER BY id DESC";
$result = $conn->query($sql);


if (!$result) {
    // Jika query gagal, kirimkan pesan error
    echo json_encode([
        "status" => "error",
        "message" => "Gagal mengambil data: " . ($conn instanceof mysqli ? $conn->error : "Unknown error")
    ]);
    exit;
}


$data_user = [];
/** @var mysqli_result $result */
if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $data_user[] = [
            "id" => (int)$row['id'],
            "nama_lengkap" => $row['nama_lengkap'],
            "email" => $row['email'],
            "role" => $row['role'],
            "kelas" => $row['kelas'] ?? '-' // Jika kelas kosong, beri tanda strip
        ];
    }
}

// Kirim data pengguna ke React
echo json_encode([
    "status" => "sukses",
    "pengguna" => $data_user
]);
/** @var mysqli $conn */ //
$conn->close();

<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Naik satu level keluar dari folder 'api', lalu masuk ke folder 'config'
require_once '../config/koneksi.php';

$response = [
    "status" => "sukses",
    "stats" => ["total" => 0, "baru" => 0, "diproses" => 0, "selesai" => 0, "pengguna" => 0],
    "laporan" => [],
    "aktivitas" => []
];

// 1. MENGAMBIL STATISTIK
$res_user = $conn->query("SELECT COUNT(*) as jml FROM users");

/** @var mysqli_result $res_user */
if ($res_user) $response['stats']['pengguna'] = (int)$res_user->fetch_assoc()['jml'];

/** @var mysqli $conn */ //
$response['stats']['total'] = (int)$conn->query("SELECT COUNT(*) as jml FROM laporan")->fetch_assoc()['jml'];
$response['stats']['baru'] = (int)$conn->query("SELECT COUNT(*) as jml FROM laporan WHERE status='masuk'")->fetch_assoc()['jml'];
$response['stats']['diproses'] = (int)$conn->query("SELECT COUNT(*) as jml FROM laporan WHERE status='proses'")->fetch_assoc()['jml'];
$response['stats']['selesai'] = (int)$conn->query("SELECT COUNT(*) as jml FROM laporan WHERE status='selesai'")->fetch_assoc()['jml'];

// 2. MENGAMBIL DATA LAPORAN & NAMA PELAPOR
$sql = "SELECT l.*, u.nama_lengkap 
        FROM laporan l 
        LEFT JOIN users u ON l.id_user = u.id 
        ORDER BY l.id_laporan DESC";

$result = $conn->query($sql);

/** @var mysqli_result $result */
if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $response['laporan'][] = [
            "id_laporan"   => (int)$row['id_laporan'],
            // ID User sudah dihapus dari sini, hanya menampilkan Anonim jika kosong
            "id_user"      => (int)$row['id_user'],
            "nama_pelapor" => $row['nama_lengkap'] ?? 'Anonim',
            "fasilitas"    => $row['fasilitas'],
            "keluhan"      => $row['keluhan'],
            // INI DIA TAMBAHANNYA: Mengirim data lokasi ke React
            "lokasi"       => $row['lokasi'] ?? '',
            "urgensi"      => $row['urgensi'],
            "status"       => $row['status'],
            "tgl_lapor"    => $row['tgl_lapor'],
            "keterangan"   => $row['keterangan'] ?? '-',
            "foto1"        => $row['foto1'],
            "foto2"        => $row['foto2'],
            "foto3"        => $row['foto3']
        ];
    }
}

echo json_encode($response);
/** @var mysqli $conn */ //
$conn->close();

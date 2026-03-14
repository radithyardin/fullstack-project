<?php
// HEADER CORS WAJIB
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Naik satu level keluar dari folder 'api', lalu masuk ke folder 'config'
require_once '../config/koneksi.php';

$inputJSON = file_get_contents('php://input');
$data = json_decode($inputJSON, true);

if (!isset($data['id_user']) || empty($data['id_user'])) {
    echo json_encode(["status" => "error", "pesan" => "ID User tidak valid"]);
    exit();
}
/** @var mysqli $conn */ //

$id_user = $conn->real_escape_string($data['id_user']);

// KUNCI UTAMANYA DI SINI:
// Hanya ambil laporan yang statusnya 'selesai' atau 'ditolak'
$query = "SELECT * FROM laporan WHERE id_user = '$id_user' AND status IN ('selesai', 'ditolak') ORDER BY tgl_lapor DESC";
$result = $conn->query($query);

$riwayat_data = [];

if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {

        // Bikin format tanggal biar cantik (contoh: 03 Mar 2026)
        $bulan_inggris = date('M', strtotime($row['tgl_lapor']));
        $bulan_indo = str_replace(
            ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
            $bulan_inggris
        );
        $tgl_format = date('d ', strtotime($row['tgl_lapor'])) . $bulan_indo . date(' Y', strtotime($row['tgl_lapor']));

        $riwayat_data[] = [
            "id" => $row['id_laporan'],
            "tanggal" => $tgl_format,
            "fasilitas" => $row['fasilitas'],
            "keluhan" => $row['keluhan'],
            "teknisi" => isset($row['teknisi']) ? $row['teknisi'] : 'Belum Ditentukan',
            "status" => strtolower($row['status']),
            "rating" => "TIDAK ADA" // Sementara hardcode karena kita belum bikin rating
        ];
    }
    echo json_encode(["status" => "sukses", "data" => $riwayat_data]);
} else {
    echo json_encode(["status" => "kosong"]);
}

$conn->close();

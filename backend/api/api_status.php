<?php
// 1. HEADER CORS WAJIB (Agar tidak diblokir React)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// Tangani preflight request dari browser
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Naik satu level keluar dari folder 'api', lalu masuk ke folder 'config'
require_once '../config/koneksi.php';

// 2. BACA DATA DARI REACT
$inputJSON = file_get_contents('php://input');
$data = json_decode($inputJSON, true);

// 3. VALIDASI ID USER
if (!isset($data['id_user']) || empty($data['id_user'])) {
    // Kalau React tidak ngirim ID, lemparkan error ke UI
    echo json_encode(["status" => "error", "pesan" => "ID User kosong. Cek proses Login!"]);
    exit();
}
/** @var mysqli $conn */ //

$id_user = $conn->real_escape_string($data['id_user']);

// 4. TARIK DATA DARI DATABASE
// Tampilkan semua laporan milik user ini, urutkan dari yang paling baru
$query = "SELECT * FROM laporan WHERE id_user = '$id_user' ORDER BY tgl_lapor DESC";
$result = $conn->query($query);

$laporan_data = [];

if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        // SUDAH DIGANTI: Menggunakan id_laporan
        $id_laporan = $row['id_laporan'];

        // 5. TARIK DATA LOG (Terminal)
        // SUDAH DIGANTI: Mencari berdasarkan id_laporan dan menggunakan tgl_log
        $log_query = "SELECT DATE_FORMAT(tgl_log, '%H:%i') as time, pesan, tipe 
                      FROM laporan_logs WHERE id_laporan = '$id_laporan' ORDER BY tgl_log ASC";
        $log_result = $conn->query($log_query);

        $logs = [];
        if ($log_result && $log_result->num_rows > 0) {
            while ($log_row = $log_result->fetch_assoc()) {
                $prefix = strtoupper($log_row['tipe']) . ': ';
                $logs[] = [
                    "time" => $log_row['time'],
                    "msg"  => $prefix . $log_row['pesan']
                ];
            }
        } else {
            // Log otomatis kalau tabel logs masih kosong
            $tgl = isset($row['tgl_lapor']) ? $row['tgl_lapor'] : 'now';
            $logs[] = [
                "time" => date('H:i', strtotime($tgl)),
                "msg"  => "SYSTEM: Laporan berhasil masuk ke server."
            ];
        }

        // 6. BUNGKUS KE ARRAY
        // 6. BUNGKUS KE ARRAY
        $laporan_data[] = [
            "id" => $row['id_laporan'],
            "fasilitas" => isset($row['fasilitas']) ? $row['fasilitas'] : '-',
            "keluhan" => isset($row['keluhan']) ? $row['keluhan'] : '-',
            "urgensi" => isset($row['urgensi']) ? strtoupper($row['urgensi']) : 'NORMAL',
            "tanggal" => isset($row['tgl_lapor']) ? date('d M Y, H:i \W\I\B', strtotime($row['tgl_lapor'])) : '-',
            "status" => isset($row['status']) ? $row['status'] : 'masuk',

            // GANTI BAGIAN INI:
            "keterangan" => isset($row['keterangan']) ? $row['keterangan'] : 'Belum Ditentukan',

            "estimasi" => isset($row['estimasi']) ? $row['estimasi'] : '-',
            "logs" => $logs
        ];
    }
    // Kirim respons SUKSES beserta datanya
    echo json_encode(["status" => "sukses", "data" => $laporan_data]);
} else {
    // Jika tidak ada data di DB untuk user ini
    echo json_encode(["status" => "kosong", "pesan" => "Belum ada laporan untuk User ID: " . $id_user]);
}

$conn->close();

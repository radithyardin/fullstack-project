<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET");

// Naik satu level keluar dari folder 'api', lalu masuk ke folder 'config'
require_once '../config/koneksi.php';

// Query untuk mengambil data fasilitas
// Asumsi: Kamu punya kolom 'fasilitas' di tabel laporan
// Atau jika kamu sudah buat tabel 'master_fasilitas', ganti nama tabelnya di sini
$query = "SELECT DISTINCT fasilitas FROM laporan WHERE fasilitas IS NOT NULL AND fasilitas != ''";
$result = $conn->query($query);

$dataFinal = [];

// Mapping Ikon dan Deskripsi Statis (Agar tampilan di React tetap keren)
$mapping = [
    'Ruang Kelas' => ['icon' => '🏫', 'desc' => 'Fasilitas meja, kursi, papan tulis, dan kipas angin/AC.'],
    'Laboratorium' => ['icon' => '🔬', 'desc' => 'Lab Komputer, Biologi, Fisika, dan Kimia.'],
    'Toilet' => ['icon' => '🚽', 'desc' => 'Fasilitas sanitasi siswa dan guru.'],
    'Lapangan' => ['icon' => '🏀', 'desc' => 'Lapangan basket, voli, dan upacara.'],
    'Perpustakaan' => ['icon' => '📚', 'desc' => 'Area literasi dan peminjaman buku.'],
    'Kantin' => ['icon' => '🍲', 'desc' => 'Area makan dan istirahat siswa.']
];
/** @var mysqli $conn */ //
/** @var mysqli_result $result */
if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $nama = $row['fasilitas'];

        // Cari jumlah laporan per fasilitas untuk ditampilkan di 'count'
        $countQuery = "SELECT COUNT(*) as total FROM laporan WHERE fasilitas = '$nama'";
        $countRes = $conn->query($countQuery);
        $countData = $countRes->fetch_assoc();

        $dataFinal[] = [
            'icon' => $mapping[$nama]['icon'] ?? '🏢', // Default ikon jika tidak terdaftar di mapping
            'name' => $nama,
            'count' => $countData['total'] . ' Laporan',
            'desc' => $mapping[$nama]['desc'] ?? 'Fasilitas pendukung kegiatan belajar mengajar.'
        ];
    }
} else {
    // JIKA DATABASE KOSONG: Kirim data default agar UI React tidak kosong melompong
    $dataFinal = [
        ['icon' => '🏫', 'name' => 'Ruang Kelas', 'count' => '0 Laporan', 'desc' => 'Fasilitas meja, kursi, papan tulis, dan kipas angin/AC.'],
        ['icon' => '🔬', 'name' => 'Laboratorium', 'count' => '0 Laporan', 'desc' => 'Lab Komputer, Biologi, Fisika, dan Kimia.'],
        ['icon' => '🚽', 'name' => 'Toilet', 'count' => '0 Laporan', 'desc' => 'Fasilitas sanitasi siswa dan guru.'],
        ['icon' => '🏀', 'name' => 'Lapangan', 'count' => '0 Laporan', 'desc' => 'Lapangan basket, voli, dan upacara.']
    ];
}

echo json_encode($dataFinal);

$conn->close();

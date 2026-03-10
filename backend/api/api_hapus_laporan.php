<?php
// Header untuk mengizinkan akses dari React (CORS)
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Koneksi ke Database (Sesuaikan dengan nama DB kamu)
$host = "localhost";
$db_name = "deskflow_db"; // Ganti jika nama database berbeda
$username = "root";
$password = "";

try {
    $conn = new PDO("mysql:host=$host;dbname=$db_name", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $exception) {
    echo json_encode(["success" => false, "message" => "Koneksi database gagal: " . $exception->getMessage()]);
    exit;
}

// Mengambil data JSON yang dikirim oleh React (body: JSON.stringify({ id_laporan: id }))
$data = json_decode(file_get_contents("php://input"));

// Validasi input
if (!empty($data->id_laporan)) {
    try {
        // Query Hapus
        $query = "DELETE FROM laporan WHERE id_laporan = :id";
        $stmt = $conn->prepare($query);

        // Bind Parameter
        $stmt->bindParam(":id", $data->id_laporan);

        if ($stmt->execute()) {
            // Jika berhasil dihapus
            echo json_encode([
                "success" => true,
                "message" => "Laporan dengan ID " . $data->id_laporan . " berhasil dihapus secara permanen."
            ]);
        } else {
            echo json_encode(["success" => false, "message" => "Gagal menghapus data."]);
        }
    } catch (PDOException $e) {
        echo json_encode(["success" => false, "message" => "Error Query: " . $e->getMessage()]);
    }
} else {
    // Jika ID tidak dikirim
    echo json_encode(["success" => false, "message" => "ID Laporan tidak ditemukan."]);
}

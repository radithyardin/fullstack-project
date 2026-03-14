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

// Mengambil data JSON yang dikirim dari React Admin
$data = json_decode(file_get_contents("php://input"));

if (isset($data->id_laporan) && isset($data->status)) {
    $id_laporan = $data->id_laporan;
    $status = $data->status;
    $keterangan = isset($data->keterangan) ? $data->keterangan : '';

    // Tangkap id_user yang dikirim dari ModalUpdateLaporan.jsx
    $id_user = isset($data->id_user) ? intval($data->id_user) : null;

    // 1. UPDATE TABEL LAPORAN
    $query = "UPDATE laporan SET status = ?, keterangan = ? WHERE id_laporan = ?";
    $stmt = $conn->prepare($query);

    if ($stmt) {
        /** @var mysqli_stmt $stmt */ //
        $stmt->bind_param("ssi", $status, $keterangan, $id_laporan);

        if ($stmt->execute()) {

            // 2. INSERT KE TABEL NOTIFIKASI (Pemicu Lingkaran Merah)
            // Syarat: id_user harus ada (bukan 0/null)
            if ($id_user && $id_user > 0) {
                $pesan_notif = "Laporan kamu diperbarui menjadi " . strtoupper($status) . ". " . ($keterangan ? "Catatan: $keterangan" : "");

                // is_read = 0 adalah kunci agar unreadCount di Topbar bertambah
                $query_notif = "INSERT INTO notifikasi (id_user, pesan, is_read) VALUES (?, ?, 0)";
                $stmt_notif = $conn->prepare($query_notif);

                /** @var mysqli_stmt $stmt_notif */ //
                if ($stmt_notif) {
                    $stmt_notif->bind_param("is", $id_user, $pesan_notif);
                    $stmt_notif->execute();
                    $stmt_notif->close();
                }
            }

            echo json_encode([
                "success" => true, 
                "message" => "Laporan berhasil diupdate dan notifikasi dikirim!",
                "debug_id_user" => $id_user // Untuk mengecek apakah ID User masuk atau tidak
            ]);
        } else {
            /** @var mysqli_stmt $stmt */ //
            echo json_encode(["success" => false, "message" => "Gagal update: " . $stmt->error]);
        }
        $stmt->close();
    } else {
        /** @var mysqli $conn */ //
        echo json_encode(["success" => false, "message" => "Gagal prepare: " . $conn->error]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Data tidak lengkap dari React"]);
}

/** @var mysqli $conn */ //
$conn->close();
?>
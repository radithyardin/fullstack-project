<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

require_once '../config/koneksi.php';

$id_user = isset($_GET['id_user']) ? intval($_GET['id_user']) : 0;

if ($id_user > 0) {
    // Menghitung jumlah notifikasi yang is_read = 0 (belum dibaca)
    $query = "SELECT COUNT(*) as unread_count FROM notifikasi WHERE id_user = ? AND is_read = 0";
    $stmt = $conn->prepare($query);
    
    
    if ($stmt) {
        /** @var mysqli_stmt $stmt */ //
        $stmt->bind_param("i", $id_user);
        $stmt->execute();
        $result = $stmt->get_result();
        $row = $result->fetch_assoc();
        
        echo json_encode(["success" => true, "count" => $row['unread_count']]);
        $stmt->close();
    } else {
        echo json_encode(["success" => false, "message" => "Query gagal"]);
    }
} else {
    echo json_encode(["success" => false, "message" => "ID User tidak valid"]);
}
/** @var mysqli $conn */ //
$conn->close();
?>  
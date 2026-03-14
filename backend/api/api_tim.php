<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

require_once '../config/koneksi.php';

$sql = "SELECT * FROM tim_sarpras";
$result = $conn->query($sql);

$data = [];
$base_url = "http://localhost/deskflow/backend/uploads/tim/";

/** @var mysqli_result $result */
if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        if (!empty($row['foto'])) {
            $row['foto'] = $base_url . $row['foto'];
        }
        // 👇 Tambahkan bagian ini untuk foto kedua
        if (!empty($row['foto_hover'])) {
            $row['foto_hover'] = $base_url . $row['foto_hover'];
        }

        $data[] = $row;
    }
}



echo json_encode([
    "status" => "sukses",
    "data" => $data
]);

/** @var mysqli $conn */ //
$conn->close();

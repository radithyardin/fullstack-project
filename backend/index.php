<?php
include 'koneksi.php';
?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Sistem Laporan Sekolah (SILAPOR)</title>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 20px; background-color: #f4f7f6; }
        .container { max-width: 800px; margin: auto; }
        .card { background: white; border: 1px solid #ddd; padding: 15px; margin-bottom: 15px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        .card h3 { margin-top: 0; color: #333; }
        .darurat { color: white; background-color: #e74c3c; padding: 3px 8px; border-radius: 4px; font-size: 12px; }
        .tinggi { color: white; background-color: #e67e22; padding: 3px 8px; border-radius: 4px; font-size: 12px; }
        .sedang { color: white; background-color: #f1c40f; padding: 3px 8px; border-radius: 4px; font-size: 12px; }
        .rendah { color: white; background-color: #3498db; padding: 3px 8px; border-radius: 4px; font-size: 12px; }
        .status { font-weight: bold; color: #2c3e50; text-transform: uppercase; }
        .text-muted { color: #7f8c8d; font-size: 14px; }
    </style>
</head>
<body>

<div class="container">
    <h2>📋 Daftar Laporan Masuk</h2>

    <?php
    // Ini Query JOIN untuk mengambil data dari 3 tabel sekaligus
    $query_sql = "
        SELECT 
            laporan.*, 
            users.nama AS nama_pelapor, 
            fasilitas.nama AS nama_fasilitas, 
            fasilitas.ikon 
        FROM laporan 
        JOIN users ON laporan.user_id = users.id 
        JOIN fasilitas ON laporan.fasilitas_id = fasilitas.id 
        ORDER BY laporan.created_at DESC
    ";

    $result = mysqli_query($koneksi, $query_sql);

    // Looping datanya
    while ($row = mysqli_fetch_assoc($result)) {
        // Format tanggal biar lebih rapi dibaca
        $tanggal = date('d M Y, H:i', strtotime($row['created_at']));
    ?>
        
        <div class="card">
            <h3><?php echo $row['kode_laporan']; ?> - <?php echo $row['judul']; ?></h3>
            
            <p class="text-muted">
                <strong>Pelapor:</strong> <?php echo $row['nama_pelapor']; ?> | 
                <strong>Fasilitas:</strong> <?php echo $row['ikon']; ?> <?php echo $row['nama_fasilitas']; ?>
            </p>
            
            <p><strong>Lokasi:</strong> <?php echo $row['lokasi_detail']; ?></p>
            <p><em>"<?php echo $row['deskripsi']; ?>"</em></p>
            
            <p>
                Urgensi: <span class="<?php echo $row['urgensi']; ?>"><?php echo strtoupper($row['urgensi']); ?></span> | 
                Status: <span class="status"><?php echo $row['status']; ?></span> |
                Dilaporkan pada: <?php echo $tanggal; ?>
            </p>
        </div>

    <?php
    } 
    ?>
</div>

</body>
</html>
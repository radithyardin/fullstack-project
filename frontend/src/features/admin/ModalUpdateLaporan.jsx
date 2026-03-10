import React, { useState } from "react";

export default function ModalUpdateLaporan({ laporan, onClose }) {
  // State untuk form
  const [status, setStatus] = useState(laporan?.status?.toLowerCase() || "masuk");
  const [pesan, setPesan] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  if (!laporan) return null;

  const handleUpdate = async () => {
    if (!pesan.trim()) {
      alert("Tolong isi keterangan/pesan untuk user terlebih dahulu!");
      return;
    }

    setIsSaving(true);
    try {
      // Pastikan URL API ini sesuai dengan backend kamu
      const response = await fetch("http://localhost/deskflow_new/backend/api/api_update_laporan.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id_laporan: laporan.id_laporan,
          id_user: laporan.id_user, // Dibutuhkan backend untuk mengirim notifikasi ke user ini
          status: status,
          keterangan: pesan, // Ini yang akan masuk ke lonceng notifikasi user
        }),
      });
      
      const result = await response.json();
      if (result.success) {
        alert("Status berhasil diupdate dan notifikasi terkirim ke user!");
        onClose();
        window.location.reload(); // Refresh data tabel
      } else {
        alert("Gagal mengupdate: " + result.message);
      }
    } catch (error) {
      alert("Terjadi kesalahan jaringan.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm font-mono">
      {/* Box Utama - Tema Terang/Beige */}
      <div className="bg-[#F2EFE9] border-2 border-stone-900 w-full max-w-xl shadow-[10px_10px_0px_rgba(0,0,0,1)] relative flex flex-col">
        
        {/* HEADER MODAL */}
        <div className="bg-[#111] text-white p-4 flex justify-between items-center border-b-2 border-stone-900">
          <div className="flex items-center gap-3">
            <span className="bg-[#E65100] p-1 text-[10px] font-bold tracking-widest">UPDATE</span>
            <h2 className="text-xl font-black tracking-widest uppercase font-bebas leading-none mt-1">
              TINDAK LANJUT LAPORAN
            </h2>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-white text-xl leading-none">×</button>
        </div>

        {/* BODY MODAL */}
        <div className="p-8 flex flex-col gap-6">
          
          {/* Info Singkat Laporan */}
          <div className="bg-white border border-stone-300 p-4 text-xs">
            <div className="flex justify-between mb-2">
              <span className="text-stone-500 font-bold tracking-widest uppercase text-[10px]">Pelapor: {laporan.nama_pelapor || "Anonim"}</span>
              <span className="text-stone-500 font-bold tracking-widest uppercase text-[10px]">{laporan.tgl_lapor}</span>
            </div>
            <p className="font-bold text-stone-900 uppercase text-sm mb-1">{laporan.fasilitas}</p>
            <p className="text-stone-600 italic">"{laporan.keluhan}"</p>
          </div>

          {/* Form Update Status */}
          <div>
            <label className="block text-[10px] font-bold mb-2 tracking-widest text-stone-600 uppercase">
              Ubah Status Laporan
            </label>
            <select 
              value={status} 
              onChange={(e) => setStatus(e.target.value)}
              className="w-full p-3 bg-white border-2 border-stone-900 font-bold text-sm outline-none focus:border-[#E65100] uppercase tracking-wider cursor-pointer"
            >
              <option value="masuk">📥 MASUK (Baru)</option>
              <option value="proses">⏳ DIPROSES (Sedang Dikerjakan)</option>
              <option value="selesai">✅ SELESAI (Sudah Diperbaiki)</option>
              <option value="ditolak">❌ DITOLAK (Laporan Tidak Valid)</option>
            </select>
          </div>

          {/* Form Pesan Notifikasi */}
          <div>
            <label className="block text-[10px] font-bold mb-2 tracking-widest text-stone-600 uppercase">
              Pesan untuk User (Masuk ke Lonceng Notifikasi)
            </label>
            <textarea 
              value={pesan}
              onChange={(e) => setPesan(e.target.value)}
              placeholder="Contoh: Laporan diterima. Teknisi sedang menuju ke lokasi untuk pengecekan..."
              className="w-full h-28 p-3 bg-white border-2 border-stone-900 font-bold text-xs outline-none focus:border-[#E65100] resize-none"
            />
          </div>

        </div>

        {/* FOOTER ACTION */}
        <div className="flex border-t-2 border-stone-900">
          <button 
            onClick={onClose} 
            className="flex-1 py-4 bg-[#F2EFE9] text-stone-900 font-bold text-[11px] tracking-widest hover:bg-stone-200 transition-colors uppercase"
          >
            Batal
          </button>
          <button 
            onClick={handleUpdate} 
            disabled={isSaving}
            className="flex-1 py-4 bg-[#E65100] text-white font-black text-[11px] tracking-widest hover:bg-[#BF360C] transition-colors border-l-2 border-stone-900 uppercase"
          >
            {isSaving ? "MENGIRIM..." : "SIMPAN & KIRIM NOTIF"}
          </button>
        </div>

      </div>
    </div>
  );
}
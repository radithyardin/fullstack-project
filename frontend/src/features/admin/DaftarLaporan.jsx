import React, { useState } from "react";
// 1. IMPORT KOMPONEN POP-UP YANG BARU DIBUAT
import DetailLaporan from "./DetailLaporan";
import ModalUpdateLaporan from "./ModalUpdateLaporan"; // Pastikan path ini sudah benar

export default function DaftarLaporan({ dataLaporan = [], loading }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("SEMUA");

  // 2. STATE UNTUK MENGONTROL POP-UP
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLaporan, setSelectedLaporan] = useState(null);

  // --- 1. LOGIKA FILTER & PENCARIAN ---
  const filteredData = dataLaporan.filter((item) => {
    const currentStatus = item.status?.toLowerCase() || "masuk";
    let targetStatus = activeFilter.toLowerCase();
    if (activeFilter === "BARU") targetStatus = "masuk";
    if (activeFilter === "DIPROSES") targetStatus = "proses";

    const matchStatus =
      activeFilter === "SEMUA" || currentStatus === targetStatus;

    const keyword = searchTerm.toLowerCase();
    const matchSearch =
      (item.fasilitas || "").toLowerCase().includes(keyword) ||
      (item.keluhan || "").toLowerCase().includes(keyword) ||
      (item.nama_pelapor || "").toLowerCase().includes(keyword) ||
      (item.lokasi || "").toLowerCase().includes(keyword);

    return matchStatus && matchSearch;
  });

  // --- FUNGSI HAPUS ---
  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Apakah anda yakin ingin menghapus laporan ini secara permanen?",
      )
    )
      return;
    try {
      const response = await fetch(
        "http://localhost/deskflow_new/backend/api/api_hapus_laporan.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id_laporan: id }),
        },
      );
      const result = await response.json();
      if (result.success) {
        alert("Laporan berhasil dihapus.");
        window.location.reload();
      }
    } catch (error) {
      alert("Gagal menghubungi server.");
    }
  };

  // --- HELPER VISUAL ---
  const getUrgensiBadge = (urgensi) => {
    const u = urgensi?.toUpperCase() || "NORMAL";
    if (u === "DARURAT") return "bg-[#D84315] text-white";
    if (u === "TINGGI") return "bg-[#FBC02D] text-black";
    if (u === "SEDANG") return "bg-[#111111] text-white";
    return "bg-stone-300 text-stone-800";
  };

  const getStatusBadge = (status) => {
    const s = status?.toLowerCase() || "masuk";
    if (s === "masuk" || s === "baru") return "bg-[#E65100] text-white";
    if (s === "proses" || s === "diproses") return "bg-[#2962FF] text-white";
    if (s === "selesai") return "bg-[#2E7D32] text-white";
    if (s === "ditolak") return "bg-[#C62828] text-white";
    return "bg-stone-600 text-white";
  };

  const formatTanggal = (tglStr) => {
    if (!tglStr) return "-";
    const date = new Date(tglStr);
    return isNaN(date)
      ? tglStr.split(" ")[0]
      : date.toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "2-digit",
        });
  };

  return (
    <div className="min-h-screen w-full font-mono bg-[#F2EFE9] text-stone-900 p-10 overflow-x-hidden relative">
      {/* HEADER */}
      <div className="flex justify-between items-end border-b-2 border-stone-900 pb-4 mb-6">
        <h1 className="text-4xl font-black tracking-widest uppercase font-bebas leading-none text-stone-900">
          SEMUA LAPORAN
        </h1>
        <div className="text-stone-500 text-[11px] font-bold tracking-widest uppercase">
          {filteredData.length} LAPORAN TERDATA
        </div>
      </div>

      {/* SEARCH & FILTER */}
      <div className="flex flex-wrap gap-4 mb-8 items-center">
        <div className="relative w-80 h-10 border border-stone-800 bg-[#F2EFE9] flex items-center">
          <span className="absolute left-3 text-stone-500 text-sm">🔍</span>
          <input
            type="text"
            placeholder="Cari keluhan, fasilitas, lokasi..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-full pl-9 pr-4 bg-transparent outline-none text-xs font-bold uppercase"
          />
        </div>
        <div className="flex h-10 font-bold text-[10px] tracking-[2px] uppercase border border-stone-800 bg-[#111]">
          {["SEMUA", "BARU", "DIPROSES", "SELESAI", "DITOLAK"].map((status) => (
            <button
              key={status}
              onClick={() => setActiveFilter(status)}
              className={`px-6 h-full transition-all border-r border-stone-800 last:border-0 ${activeFilter === status ? "bg-[#E65100] text-white" : "text-stone-400 hover:text-white"}`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* TABLE */}
      <div className="w-full text-left overflow-x-auto">
        <div className="min-w-[1000px]">
          {/* HEADER TABEL */}
          <div className="grid grid-cols-12 gap-4 pb-4 border-b-2 border-stone-900 text-[10px] uppercase tracking-[3px] font-bold text-stone-500">
            <div className="col-span-4">KELUHAN & LOKASI</div>
            <div className="col-span-2">PELAPOR</div>
            <div className="col-span-2">FASILITAS</div>
            <div className="col-span-1 text-center">URGENSI</div>
            <div className="col-span-1 text-center">STATUS</div>
            <div className="col-span-1 text-center">TANGGAL</div>
            <div className="col-span-1 text-right">AKSI</div>
          </div>

          <div className="flex flex-col">
            {loading ? (
              <div className="py-16 text-center text-stone-500 font-bold uppercase tracking-[5px] text-xs animate-pulse">
                MEMUAT DATA...
              </div>
            ) : filteredData.length === 0 ? (
              <div className="py-16 text-center text-stone-500 font-bold uppercase tracking-widest text-xs">
                TIDAK ADA LAPORAN.
              </div>
            ) : (
              filteredData.map((item, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-12 gap-4 py-4 border-b border-stone-300 items-center hover:bg-black/5 transition-colors group"
                >
                  {/* KELUHAN & LOKASI */}
                  <div className="col-span-4 pr-2 border-l-2 border-transparent group-hover:border-[#E65100] pl-2 transition-all">
                    <div className="font-bold text-xs uppercase text-stone-900 truncate">
                      {item.keluhan || "TIDAK ADA DETAIL KELUHAN"}
                    </div>
                    <div className="text-[10px] text-[#E65100] mt-0.5 truncate uppercase font-bold tracking-tighter">
                      {item.lokasi
                        ? `📍 ${item.lokasi}`
                        : "📍 LOKASI BELUM TERISI"}
                    </div>
                  </div>

                  {/* PELAPOR */}
                  <div className="col-span-2 pr-2">
                    <div className="font-bold text-[11px] uppercase text-stone-800 truncate">
                      {item.nama_pelapor || "USER ANONIM"}
                    </div>
                  </div>

                  {/* FASILITAS */}
                  <div className="col-span-2 flex items-center text-[10px] font-bold text-stone-600 uppercase pr-2">
                    <span className="truncate">
                      {item.fasilitas || "LAINNYA"}
                    </span>
                  </div>

                  {/* URGENSI & STATUS */}
                  <div className="col-span-1 flex justify-center">
                    <span
                      className={`px-2 py-1 text-[9px] font-bold uppercase rounded-sm ${getUrgensiBadge(item.urgensi)}`}
                    >
                      {item.urgensi || "NORMAL"}
                    </span>
                  </div>
                  <div className="col-span-1 flex justify-center">
                    <span
                      className={`px-2 py-1 text-[9px] font-bold uppercase rounded-sm ${getStatusBadge(item.status)}`}
                    >
                      {item.status || "MASUK"}
                    </span>
                  </div>

                  {/* TANGGAL */}
                  <div className="col-span-1 text-[10px] font-bold text-stone-500 text-center uppercase tracking-wider">
                    {formatTanggal(item.tgl_lapor)}
                  </div>

                  {/* 3. TOMBOL AKSI (PENSIL) DIHUBUNGKAN KE STATE MODAL */}
                  <div className="col-span-1 flex justify-end gap-1">
                    <button
                      onClick={() => {
                        setSelectedLaporan(item); // Simpan data baris ini
                        setIsModalOpen(true); // Buka modal
                      }}
                      className="bg-[#111] text-white px-2 py-1.5 text-[9px] hover:bg-blue-600 transition-colors"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDelete(item.id_laporan)}
                      className="bg-[#111] text-white px-2 py-1.5 text-[9px] hover:bg-red-600 transition-colors"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* 4. MEMANGGIL KOMPONEN POP-UP DARI FILE LAIN */}
      {isModalOpen && (
        <DetailLaporan
          laporan={selectedLaporan}
          onClose={() => setIsModalOpen(false)}
        />
      )}
      {/* MODAL UPDATE STATUS & NOTIFIKASI KHUSUS ADMIN */}
      {selectedLaporan && (
        <ModalUpdateLaporan
          laporan={selectedLaporan}
          onClose={() => setSelectedLaporan(null)}
        />
      )}
    </div>
  );
}

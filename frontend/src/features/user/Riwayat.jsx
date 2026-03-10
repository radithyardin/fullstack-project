import { useState, useEffect } from "react";

export default function Riwayat({ onNavigate }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterBulan, setFilterBulan] = useState("SEMUA");
  const [historyData, setHistoryData] = useState([]); // State untuk data dari database
  const [loading, setLoading] = useState(true);

  // Ambil Data User dari LocalStorage
  const userData = JSON.parse(localStorage.getItem("user"));

  // Tarik data dari API saat halaman pertama kali dibuka
  useEffect(() => {
    if (!userData || !userData.id) return;

    // PASTIKAN URL INI SESUAI DENGAN FOLDER XAMPP KAMU
    fetch("http://localhost/deskflow_new/backend/api/api_riwayat.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id_user: userData.id }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "sukses") {
          setHistoryData(data.data);
        } else {
          setHistoryData([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Gagal tarik data riwayat:", err);
        setLoading(false);
      });
  }, [userData]);

  // Logika Filter Pencarian & Bulan
  const filteredHistory = historyData.filter((item) => {
    const idString = String(item.id);
    const matchCari =
      item.fasilitas.toLowerCase().includes(searchTerm.toLowerCase()) ||
      idString.includes(searchTerm);
    const matchBulan =
      filterBulan === "SEMUA" || item.tanggal.includes(filterBulan);
    return matchCari && matchBulan;
  });

  return (
    <div className="min-h-[calc(100vh-88px)] bg-ink p-10 md:p-14 animate-fade-up">
      {/* ── HEADER & KONTROL ── */}
      <div className="flex flex-col md:flex-row justify-between items-end border-b-4 border-stone-800 pb-8 mb-10 gap-6">
        <div>
          <button
            onClick={() => onNavigate("beranda")}
            className="text-[10px] text-stone-500 hover:text-orange tracking-[3px] uppercase mb-6 flex items-center gap-2 transition-colors"
          >
            ← Kembali ke Beranda
          </button>
          <div className="flex items-center gap-4 mb-2">
            <div className="w-8 h-8 bg-stone-800 flex items-center justify-center text-stone-400">
              📂
            </div>
            <h1 className="font-bebas text-6xl text-cream tracking-wider leading-none">
              ARSIP <span className="text-orange">LAPORAN</span>
            </h1>
          </div>
          <p className="text-[10px] font-mono-custom text-stone-500 tracking-widest mt-2 uppercase">
            // DATABASE RIWAYAT PELAPORAN FASILITAS ANDA
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex gap-4 w-full md:w-auto">
          <div className="flex-1 md:w-[250px]">
            <input
              type="text"
              placeholder="Cari ID / Fasilitas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#121212] border-2 border-stone-800 p-3 text-[11px] font-mono-custom text-cream focus:border-orange outline-none transition-colors placeholder:text-stone-600"
            />
          </div>
          <select
            value={filterBulan}
            onChange={(e) => setFilterBulan(e.target.value)}
            className="bg-[#121212] border-2 border-stone-800 p-3 text-[11px] font-mono-custom text-cream outline-none cursor-pointer focus:border-orange transition-colors"
          >
            <option value="SEMUA">SEMUA WAKTU</option>
            <option value="Feb">FEBRUARI</option>
            <option value="Jan">JANUARI</option>
            <option value="Nov">NOVEMBER</option>
            <option value="Okt">OKTOBER</option>
          </select>
        </div>
      </div>

      {/* ── TABEL DATA (BRUTALIST STYLE) ── */}
      <div className="border-2 border-stone-800 bg-[#0a0a0a] overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b-2 border-stone-800 bg-[#121212]">
              <th className="p-5 text-[10px] font-bold text-stone-500 tracking-[3px] uppercase border-r border-stone-800">
                ID Laporan
              </th>
              <th className="p-5 text-[10px] font-bold text-stone-500 tracking-[3px] uppercase border-r border-stone-800">
                Tanggal
              </th>
              <th className="p-5 text-[10px] font-bold text-stone-500 tracking-[3px] uppercase border-r border-stone-800">
                Fasilitas & Keluhan
              </th>
              <th className="p-5 text-[10px] font-bold text-stone-500 tracking-[3px] uppercase border-r border-stone-800">
                Teknisi
              </th>
              <th className="p-5 text-[10px] font-bold text-stone-500 tracking-[3px] uppercase border-r border-stone-800">
                Status
              </th>
              <th className="p-5 text-[10px] font-bold text-stone-500 tracking-[3px] uppercase text-center">
                Penilaian
              </th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan="6"
                  className="p-14 text-center text-stone-500 font-mono-custom uppercase tracking-widest"
                >
                  MEMUAT DATA ARSIP...
                </td>
              </tr>
            ) : filteredHistory.length > 0 ? (
              filteredHistory.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-stone-800 hover:bg-[#1a1a1a] transition-colors group"
                >
                  <td className="p-5 border-r border-stone-800">
                    <span className="font-bebas text-2xl text-cream tracking-widest group-hover:text-orange transition-colors">
                      #{item.id}
                    </span>
                  </td>
                  <td className="p-5 border-r border-stone-800">
                    <span className="text-[11px] text-stone-400 font-mono-custom">
                      {item.tanggal}
                    </span>
                  </td>
                  <td className="p-5 border-r border-stone-800 max-w-[300px]">
                    <div className="font-bold text-[12px] text-cream uppercase tracking-wide mb-1">
                      {item.fasilitas}
                    </div>
                    <div className="text-[10px] text-stone-500 font-mono-custom truncate">
                      {item.keluhan}
                    </div>
                  </td>
                  <td className="p-5 border-r border-stone-800">
                    <span className="text-[11px] text-stone-400 font-mono-custom uppercase">
                      {item.teknisi}
                    </span>
                  </td>
                  <td className="p-5 border-r border-stone-800">
                    <span
                      className={`inline-block px-2 py-1 text-[9px] font-bold tracking-widest uppercase border ${
                        item.status === "selesai"
                          ? "border-[#10b981] text-[#10b981] bg-[#10b981]/10"
                          : "border-red-500 text-red-500 bg-red-500/10"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="p-5 text-center">
                    <span
                      className={`text-[10px] font-mono-custom font-bold text-stone-600`}
                    >
                      {item.rating}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="p-14 text-center">
                  <div className="text-stone-600 text-[40px] mb-3">🗄️</div>
                  <div className="font-bebas text-2xl text-stone-500 tracking-widest">
                    DATA TIDAK DITEMUKAN
                  </div>
                  <div className="text-[10px] font-mono-custom text-stone-600 mt-2">
                    Belum ada riwayat laporan yang selesai/ditolak.
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Summary Footer */}
      <div className="mt-6 flex justify-between items-center text-[10px] font-mono-custom text-stone-500 uppercase tracking-widest">
        <div>
          Menampilkan {filteredHistory.length} dari {historyData.length} Arsip
        </div>
        <button className="border border-stone-700 px-4 py-2 hover:bg-stone-800 hover:text-cream transition-colors">
          [ CETAK PDF ]
        </button>
      </div>
    </div>
  );
}

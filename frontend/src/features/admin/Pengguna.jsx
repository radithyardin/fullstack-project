import { useState, useEffect } from "react";

export default function Pengguna() {
  const [search, setSearch] = useState("");
  const [listPengguna, setListPengguna] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  // Fungsi ambil data dengan penanganan Error 404/500
  const ambilDataDatabase = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const response = await fetch(
        "http://localhost/deskflow_new/backend/api/api_pengguna.php",
      );

      if (!response.ok) {
        throw new Error(
          `Error ${response.status}: File API tidak ditemukan atau Server mati.`,
        );
      }

      const data = await response.json();
      if (data.status === "sukses") {
        setListPengguna(data.pengguna);
      } else {
        setErrorMsg(data.message || "Gagal mengambil data dari database.");
      }
    } catch (err) {
      console.error("Koneksi gagal:", err);
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    ambilDataDatabase();
  }, []);

  // Filter pencarian berdasarkan nama_lengkap atau email
  const filteredData = listPengguna.filter(
    (user) =>
      user.nama_lengkap?.toLowerCase().includes(search.toLowerCase()) ||
      user.email?.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="flex-1 p-10 bg-[#e5e1d8] min-h-screen font-mono text-black">
      {/* Header dengan total pengguna asli */}
      <div className="flex items-center justify-between mb-8 border-b-2 border-black pb-6">
        <div className="flex items-center gap-4">
          <div className="bg-black text-white text-[10px] font-bold px-3 py-1 tracking-[2px] uppercase animate-pulse">
            // LIVE_DATABASE_SYNC
          </div>
          <h1 className="text-5xl font-black tracking-tighter uppercase italic leading-none">
            MANAJEMEN PENGGUNA
          </h1>
        </div>
        <div className="text-right">
          <span className="text-xs font-bold text-stone-500 uppercase tracking-widest italic bg-white px-2 py-1 border border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            {listPengguna.length} ENTITAS TERDAFTAR
          </span>
        </div>
      </div>

      {/* Kotak Statistik Dinamis */}
      <div className="grid grid-cols-5 gap-4 mb-10">
        {["ADMIN", "SARPRAS", "GURU", "SISWA", "STAF"].map((roleName) => (
          <div
            key={roleName}
            className="border-2 border-black p-6 bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-1"
          >
            <div className="text-5xl font-black mb-1">
              {
                listPengguna.filter(
                  (u) => u.role?.toUpperCase() === roleName.toUpperCase(),
                ).length
              }
            </div>
            <div className="text-[10px] font-bold tracking-[2px] uppercase opacity-40">
              {roleName}
            </div>
          </div>
        ))}
      </div>

      {/* Input Pencarian Brutalist */}
      <div className="mb-10 group">
        <label className="text-[10px] font-bold uppercase tracking-[3px] mb-2 block text-stone-500 group-focus-within:text-black transition-colors">
          Cari_Parameter_Pengguna
        </label>
        <input
          type="text"
          placeholder="KETIK NAMA ATAU EMAIL UNTUK MEMFILTER..."
          className="w-full bg-white border-2 border-black py-5 px-8 text-sm focus:outline-none shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)] focus:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all font-bold uppercase"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Area Pesan Error Jika 404 */}
      {errorMsg && (
        <div className="bg-red-600 text-white p-4 mb-10 font-bold text-xs border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] uppercase">
          [!] SYSTEM_ERROR: {errorMsg} <br />
          <span className="opacity-70 italic text-[10px]">
            Pastikan file 'api_pengguna.php' ada di htdocs/deskflow_new/backend/
          </span>
        </div>
      )}

      {/* Tabel Data */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-[10px] text-stone-500 uppercase tracking-[3px] border-b-2 border-stone-400">
              <th className="pb-4 font-bold">IDENTITAS</th>
              <th className="pb-4 font-bold">EMAIL_ADDRESS</th>
              <th className="pb-4 font-bold">ROLE_SISTEM</th>
              <th className="pb-4 font-bold">KELAS_BAGIAN</th>
              <th className="pb-4 font-bold text-right">KONTROL_AKSI</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-300">
            {loading ? (
              <tr>
                <td
                  colSpan="5"
                  className="py-20 text-center font-black animate-pulse tracking-[10px] opacity-20 text-4xl italic"
                >
                  SYNCHRONIZING...
                </td>
              </tr>
            ) : filteredData.length > 0 ? (
              filteredData.map((user, idx) => (
                <tr
                  key={user.id || idx}
                  className="group hover:bg-black/5 transition-colors"
                >
                  <td className="py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-bold border-2 border-black shadow-[3px_3px_0px_0px_rgba(230,81,0,1)]">
                        {user.nama_lengkap?.charAt(0)}
                      </div>
                      <span className="font-black text-sm uppercase tracking-tight">
                        {user.nama_lengkap}
                      </span>
                    </div>
                  </td>
                  <td className="py-6 text-xs text-stone-500 italic font-bold">
                    {user.email}
                  </td>
                  <td className="py-6">
                    <span className="bg-[#E65100] text-white text-[9px] font-black px-4 py-2 tracking-[2px] uppercase border border-black">
                      {user.role}
                    </span>
                  </td>
                  <td className="py-6 text-xs font-bold uppercase italic text-stone-600">
                    {user.kelas || "-"}
                  </td>
                  <td className="py-6 text-right">
                    <button
                      onClick={() => alert(`Nonaktifkan ${user.nama_lengkap}?`)}
                      className="border-2 border-stone-300 text-stone-400 hover:text-red-600 hover:border-red-600 hover:shadow-[4px_4px_0px_0px_rgba(220,38,38,1)] text-[9px] font-black px-4 py-2 uppercase italic transition-all active:translate-y-1 active:shadow-none"
                    >
                      ✕ TERMINATE_ACCESS
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="py-20 text-center font-bold text-stone-400 italic uppercase"
                >
                  Tidak ada data pengguna yang ditemukan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

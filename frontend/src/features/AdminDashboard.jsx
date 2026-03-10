import { useState, useEffect } from "react";
import Ticker from "../components/Ticker";
import TopbarAdmin from "../components/TopbarAdmin";
import StatsRow from "./admin/StatsRow";
import DetailLaporan from "./admin/DetailLaporan";
import BerandaAdmin from "./admin/BerandaAdmin";
import DaftarLaporan from "./admin/DaftarLaporan";
import Pengguna from "./admin/Pengguna";
import GrafikLaporan from './admin/GrafikLaporan'; 
import ModalUpdateLaporan from "./admin/ModalUpdateLaporan"; // Pastikan path ini sudah benar

export default function AdminDashboard({ onLogout, user }) {
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [loading, setLoading] = useState(true);
  const [selectedLaporan, setSelectedLaporan] = useState(null);
  const [dashboardData, setDashboardData] = useState({
    stats: {},
    laporan: [],
    aktivitas: [],
  });

  useEffect(() => {
    // 1. Bungkus proses fetch ke dalam satu fungsi agar bisa dipanggil berulang
    const fetchData = () => {
      fetch("http://localhost/deskflow_new/backend/api/api_admin_dashboard.php")
        .then((res) => res.json())
        .then((data) => {
          if (data.status === "sukses") {
            setDashboardData({
              stats: data.stats,
              laporan: data.laporan,
              aktivitas: data.aktivitas || [],
            });
          }
          setLoading(false);
        })
        .catch((err) => {
          console.error("Gagal mengambil data otomatis:", err);
          setLoading(false);
        });
    };

    // 2. Jalankan saat halaman pertama kali dibuka
    fetchData();

    // 3. Jalankan fitur AUTO-UPDATE (Polling) setiap 10 detik (10000 ms)
    const interval = setInterval(() => {
      fetchData();
    }, 10000);

    // 4. Bersihkan memori interval saat admin keluar/pindah (Unmount)
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-[#050505] font-mono text-stone-300">
      <TopbarAdmin
        activePage={activeMenu}
        onNavigate={setActiveMenu}
        onLogout={onLogout}
        user={user}
      />

      <main className="flex-1 flex flex-col overflow-hidden">
        <Ticker />

        {/* STATS ROW */}
        <StatsRow stats={dashboardData.stats} loading={loading} />

        <div className="flex-1 overflow-y-auto">
          {/* NAVIGASI HALAMAN */}
          {activeMenu === "dashboard" ? (
            // Grafik dicabut dari sini, kembali seperti semula
            <BerandaAdmin
              laporan={dashboardData.laporan}
              aktivitas={dashboardData.aktivitas}
              totalPengguna={dashboardData.stats?.pengguna || 0}
              onDetail={(item) => setSelectedLaporan(item)}
            />
      ) : activeMenu === "laporan" ? (
            <DaftarLaporan
              dataLaporan={dashboardData.laporan}
              loading={loading}
              // === TAMBAHKAN BARIS INI AGAR MODAL EDIT BISA TERBUKA ===
              onDetail={(item) => setSelectedLaporan(item)} 
            />
          ) : activeMenu === "grafik" ? (
            // === HALAMAN GRAFIK DITAMBAHKAN DI SINI ===
            <div className="flex flex-col bg-[#F2EFE9] min-h-full p-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="bg-[#111] text-[#E65100] px-3 py-1 text-[10px] font-bold tracking-[3px] uppercase">
                  // ANALITIK
                </div>
                <h2 className="text-4xl font-black tracking-widest uppercase text-stone-900 font-bebas">
                  DATA STATISTIK
                </h2>
              </div>
              <GrafikLaporan laporan={dashboardData.laporan} />
            </div>
            // ==========================================
          ) : activeMenu === "pengguna" ? (
            <Pengguna />
          ) : (
            <div className="flex-1 p-20 flex items-center justify-center text-stone-800 tracking-[15px] uppercase font-bold opacity-20">
              Module_{activeMenu.toUpperCase()}_Under_Dev
            </div>
          )}
        </div>
      </main>

  {/* MODAL UPDATE STATUS & NOTIFIKASI KHUSUS ADMIN */}
      {selectedLaporan && (
        <ModalUpdateLaporan 
          laporan={selectedLaporan} 
          onClose={() => setSelectedLaporan(null)} 
        />
      )}
      {/* MODAL DETAIL */}
      {selectedLaporan && (
        <DetailLaporan
          laporan={selectedLaporan}
          onClose={() => setSelectedLaporan(null)}
        />
      )}
    
    </div>
  );
}
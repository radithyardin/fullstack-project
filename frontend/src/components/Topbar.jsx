import React, { useState, useEffect } from "react";

const NAV_ITEMS = [
  { id: "beranda", label: "Beranda" },
  { id: "tentang", label: "Tentang" },
  { id: "laporan", label: "Laporan" },
  { id: "status", label: "Status" },
  { id: "riwayat", label: "Riwayat" },
];

export default function Topbar({ activePage, onNavigate, user, onLogout }) {
  // 1. STATE UNTUK JUMLAH NOTIFIKASI
  const [unreadCount, setUnreadCount] = useState(0);

  // 2. EFFECT UNTUK MENGAMBIL DATA NOTIFIKASI DARI BACKEND
  useEffect(() => {
    const fetchNotifCount = async () => {
      // Pastikan user sudah login dan punya id_user
      if (!user?.id_user) return;

      try {
        const response = await fetch(
          `http://localhost/deskflow_new/backend/api/api_get_notif_count.php?id_user=${user.id_user}`,
        );
        const data = await response.json();
        if (data.success) {
          setUnreadCount(data.count); // Update angka di lonceng
        }
      } catch (error) {
        console.error("Gagal mengambil jumlah notifikasi", error);
      }
    };

    // Panggil saat navbar pertama kali dimuat
    fetchNotifCount();

    // Auto-refresh setiap 10 detik agar realtime
    const interval = setInterval(fetchNotifCount, 10000);
    return () => clearInterval(interval);
  }, [user]);

  return (
    <header className="sticky top-0 z-50 bg-ink border-b-4 border-orange animate-fadeIn text-[#111]">
      <div
        className="grid h-14 bg-[#111]"
        style={{ gridTemplateColumns: "260px 1fr auto" }}
      >
        {/* ── KIRI: Logo ── */}
        <div className="flex items-center gap-2.5 px-6 border-r-2 border-stone-800">
          <div className="w-7 h-7 bg-[#E65100] flex items-center justify-center font-bebas text-base text-[#F2EFE9] shrink-0">
            D
          </div>
          <div className="font-bebas leading-none">
            <div className="text-xl text-[#F2EFE9] tracking-widest">
              DESKFLOW
            </div>
            <div className="text-[9px] text-[#E65100] tracking-[3px]">
              Fasilitas Sekolah
            </div>
          </div>
        </div>

        {/* ── TENGAH: Navigasi ── */}
        <nav className="flex items-center px-3">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`
                relative h-14 px-4 text-[10px] tracking-[1.5px] uppercase transition-all duration-150
                ${
                  activePage === item.id
                    ? "text-[#F2EFE9] after:absolute after:bottom-0 after:left-4 after:right-4 after:h-[3px] after:bg-[#E65100]"
                    : "text-stone-500 hover:text-[#F2EFE9] hover:bg-stone-900"
                }
              `}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* ── KANAN: User & Logout ── */}
        <div className="flex items-center border-l-2 border-stone-800">
          {/* 3. NOTIFIKASI LONCENG YANG SUDAH DIUPDATE */}
          <button
            onClick={() => onNavigate("status")}
            title="Lihat Status Laporan"
            className="relative w-14 h-14 flex items-center justify-center text-[#F2EFE9] hover:bg-stone-900 transition-colors border-r-2 border-stone-800 text-xl"
          >
            🔔
            {/* INI BADGE MERAHNYA */}
            {unreadCount > 0 && (
              <span className="absolute top-3 right-3 flex h-3 w-3 items-center justify-center rounded-full bg-red-600 border border-[#111] animate-pulse">
                {/* Kosongkan saja dalamnya kalau cuma mau titik bulat merah, 
                    atau isi {unreadCount} kalau mau memunculkan angkanya */}
              </span>
            )}
          </button>

          {/* Profil User (Dinamis Sesuai Login) */}
          <div className="h-14 px-4 flex items-center gap-2.5 hover:bg-stone-900 transition-colors border-r-2 border-stone-800 cursor-default">
            {/* Inisial Nama (Otomatis ambil huruf pertama dari nama user) */}
            <div className="w-7 h-7 bg-[#E65100] flex items-center justify-center font-bebas text-sm text-[#F2EFE9] uppercase">
              {user?.nama ? user.nama.charAt(0) : "-"}
            </div>

            {/* Nama & Role Dinamis */}
            <div className="text-left hidden md:block">
              {/* Nama yang login */}
              <div className="text-[10px] text-stone-300 tracking-wide uppercase font-bold">
                {user?.nama || "TIDAK DIKETAHUI"}
              </div>
              {/* Role yang login */}
              <div className="text-[9px] text-stone-600 uppercase">
                {user?.role || "USER"} {user?.kelas ? `· ${user.kelas}` : ""}
              </div>
            </div>
          </div>

          {/* Tombol Logout */}
          <button
            onClick={onLogout}
            title="Keluar dari sistem"
            className="h-14 px-4 flex items-center gap-2 text-stone-500 hover:bg-red-900/30 hover:text-red-400 transition-colors text-[10px] tracking-[1.5px] uppercase font-bold"
          >
            <span>⍈</span> <span className="hidden md:inline">KELUAR</span>
          </button>
        </div>
      </div>
    </header>
  );
}

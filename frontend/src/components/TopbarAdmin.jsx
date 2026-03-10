const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard" },
  { id: "laporan", label: "Laporan" },
  { id: "grafik", label: "Grafik" },
];

export default function TopbarAdmin({
  activePage,
  onNavigate,
  user,
  onLogout,
}) {
  return (
    <header className="sticky top-0 z-50 bg-ink border-b-4 border-orange animate-fadeIn">
      <div
        className="grid h-14"
        style={{ gridTemplateColumns: "260px 1fr auto" }}
      >
        {/* ── KIRI: Logo ── */}
        <div className="flex items-center gap-2.5 px-6 border-r-2 border-stone-800">
          <div className="w-7 h-7 bg-orange flex items-center justify-center font-bebas text-base text-cream shrink-0">
            D
          </div>
          <div className="font-bebas leading-none">
            <div className="text-xl text-cream tracking-widest">DESKFLOW</div>
            <div className="text-[9px] text-orange tracking-[3px]">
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
                    ? "text-cream after:absolute after:bottom-0 after:left-4 after:right-4 after:h-[3px] after:bg-orange"
                    : "text-stone-500 hover:text-cream hover:bg-stone-900"
                }
              `}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* ── KANAN: User & Logout ── */}
        <div className="flex items-center border-l-2 border-stone-800">
          {/* Notifikasi Lonceng */}
          <button className="relative w-14 h-14 flex items-center justify-center text-stone-500 hover:text-cream hover:bg-stone-900 transition-colors border-r-2 border-stone-800 text-base">
            🔔
          </button>

          {/* Profil User (Dinamis Sesuai Login) */}
          <div className="h-14 px-4 flex items-center gap-2.5 hover:bg-stone-900 transition-colors border-r-2 border-stone-800 cursor-default">
            {/* Inisial Nama (Otomatis ambil huruf pertama dari nama user) */}
            <div className="w-7 h-7 bg-orange flex items-center justify-center font-bebas text-sm text-cream uppercase">
              {user?.nama ? user.nama.charAt(0) : "-"}
            </div>

            {/* Nama & Role Dinamis */}
            <div className="text-left hidden md:block">
              {/* Nama yang login */}
              <div className="text-[10px] text-stone-300 tracking-wide uppercase font-bold">
                {user?.nama || "ADMINISTRATOR"}
              </div>
              {/* Role yang login */}
              <div className="text-[9px] text-stone-600 uppercase">
                {user?.role || "ADMIN"} {user?.kelas ? `· ${user.kelas}` : ""}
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

// Sidebar.jsx
export default function Sidebar({ activeMenu, setActiveMenu, onLogout }) {
  const menus = [
    { id: "dashboard", label: "DASHBOARD" },
    { id: "laporan", label: "LAPORAN" },
    { id: "pengguna", label: "PENGGUNA" },
    { id: "fasilitas", label: "FASILITAS" },
  ];

  return (
    <aside className="w-64 bg-[#0a0a0a] border-r border-stone-800 flex flex-col sticky top-0 h-screen">
      {/* Brand Logo Section */}
      <div className="p-6 border-b border-stone-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#E65100] flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(230,81,0,0.3)]">
            D
          </div>
          <div>
            <div className="text-white font-bold text-xl tracking-tighter leading-none uppercase">
              DESKFLOW
            </div>
            <div className="text-[8px] text-[#E65100] tracking-[2px] uppercase font-bold">
              Terminal Admin
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-8 space-y-2">
        {menus.map((menu) => (
          <button
            key={menu.id}
            onClick={() => setActiveMenu(menu.id)}
            className={`w-full flex items-center gap-4 px-4 py-3 text-[10px] font-bold tracking-[3px] transition-all border ${
              activeMenu === menu.id
                ? "bg-[#E65100]/10 border-[#E65100] text-[#E65100]"
                : "border-transparent text-stone-500 hover:text-white hover:bg-white/5"
            }`}
          >
            {menu.label}
          </button>
        ))}
      </nav>

      {/* Logout Section */}
      <div className="p-6 border-t border-stone-800">
        <button
          onClick={onLogout}
          className="w-full text-[9px] text-stone-500 border border-stone-800 py-2 hover:bg-red-900/20 hover:text-red-500 uppercase font-bold tracking-[2px] transition-all"
        >
          Log out ⍈
        </button>
      </div>
    </aside>
  );
}

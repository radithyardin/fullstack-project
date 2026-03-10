export default function Footer({ onNavigate }) {
  const links = [
    { id: "beranda", label: "Beranda" },
    { id: "tentang", label: "Tentang Sistem" },
    { id: "laporan", label: "Buat Laporan" },
    { id: "status", label: "Status Fasilitas" },
    { id: "riwayat", label: "Riwayat Laporan" },
  ];

  return (
    <footer className="bg-ink border-t-4 border-orange px-14 pt-10 pb-6">
      <div className="grid grid-cols-4 gap-9">
        {/* Brand */}
        <div>
          <div className="font-bebas text-2xl text-cream tracking-widest mb-3">
            DESK<span className="text-orange">FLOW</span>
          </div>
          <p className="text-[10px] text-stone-600 leading-loose tracking-wide">
            Sistem Informasi Laporan Kerusakan Fasilitas Sekolah — SMA Negeri 1
            Jakarta. Platform resmi pelaporan dan pemantauan sarana & prasarana.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-[9px] text-orange tracking-[3px] uppercase mb-3.5">
            Navigasi
          </h4>
          <ul className="space-y-2">
            {links.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => onNavigate(l.id)}
                  className="text-[11px] text-stone-600 hover:text-cream transition-colors tracking-wide"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-[9px] text-orange tracking-[3px] uppercase mb-3.5">
            Kontak Sarpras
          </h4>
          <ul className="space-y-2">
            {[
              "sarpras@sman1jkt.sch.id",
              "Ekstensi: 100 (Admin)",
              "Darurat: Ext. 999",
            ].map((c) => (
              <li key={c} className="text-[11px] text-stone-600 tracking-wide">
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-4 text-[9px] text-stone-700 leading-loose tracking-wide">
            SENIN – JUM'AT
            <br />
            07:00 – 16:00 WIB
            <br />
            <span className="text-orange">●</span> TIM AKTIF SEKARANG
          </div>
        </div>

        {/* School */}
        <div>
          <h4 className="text-[9px] text-orange tracking-[3px] uppercase mb-3.5">
            Sekolah
          </h4>
          <ul className="space-y-2">
            {[
              "SMA Negeri 1 Jakarta",
              "Jl. Budi Utomo No.7",
              "Jakarta Pusat, 10710",
              "(021) 384-2536",
            ].map((s) => (
              <li key={s} className="text-[11px] text-stone-600 tracking-wide">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-stone-800 mt-5 pt-4 flex justify-between">
        <span className="text-[9px] text-stone-700 tracking-wide uppercase">
          © 2026 SILAPOR — SMA NEGERI 1 JAKARTA. HAK CIPTA DILINDUNGI.
        </span>
        <span className="text-[9px] text-stone-700 tracking-wide uppercase">
          VERSI 2.1.0 · DIPERBARUI 20 FEB 2026
        </span>
      </div>
    </footer>
  );
}

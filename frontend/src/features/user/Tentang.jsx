import { useState, useEffect } from "react";
import PixelTransition from "../../components/PixelTransition/PixelTransition";

const VALUES = [
  {
    num: "01",
    title: "Transparan",
    desc: "Setiap laporan dapat dipantau statusnya secara real-time. Tidak ada laporan yang hilang tanpa kabar.",
  },
  {
    num: "02",
    title: "Cepat & Responsif",
    desc: "Laporan darurat ditangani dalam 24 jam. Tim Sarpras menerima notifikasi instan setiap laporan masuk.",
  },
  {
    num: "03",
    title: "Akuntabel",
    desc: "Setiap tindakan dicatat beserta penanggung jawab dan tanggalnya. Riwayat lengkap tersedia untuk audit.",
  },
  {
    num: "04",
    title: "Mudah Digunakan",
    desc: "Dirancang untuk semua pengguna — guru, siswa, hingga staf TU — tanpa pelatihan teknis khusus.",
  },
];

const NUMBERS = [
  { big: "47", suffix: "+", label: "Perbaikan Selesai Tahun Ini" },
  { big: "1,240", suffix: "", label: "Total Siswa Terdaftar" },
  { big: "98", suffix: "%", label: "Laporan Tertangani" },
  { big: "2.3", suffix: "h", label: "Rata-rata Waktu Respons" },
];

export default function Tentang({ onNavigate }) {
  const [teamData, setTeamData] = useState([]);

  useEffect(() => {
    const fetchTim = async () => {
      try {
        const response = await fetch(
          "http://localhost/deskflow/backend/api/api_tim.php",
        );
        const result = await response.json();
        if (result.status === "sukses") {
          setTeamData(result.data);
        }
      } catch (error) {
        console.error("Gagal mengambil data tim:", error);
      }
    };

    fetchTim();
  }, []);

  return (
    <div className="bg-[#F2EFE9]">
      {/* HERO SECTION */}
      <section className="grid grid-cols-2 border-b-4 border-ink">
        <div className="p-16 border-r-4 border-ink animate-fade-up">
          <div className="text-[9px] text-orange tracking-[4px] uppercase mb-4 font-bold">
            Tentang SILAPOR
          </div>
          <h1
            className="font-bebas leading-[0.9] mb-7"
            style={{ fontSize: "clamp(56px, 6.5vw, 88px)" }}
          >
            SISTEM
            <br />
            LAPORAN
            <br />
            <span className="text-orange">FASILITAS</span>
          </h1>
          <div className="space-y-4 text-[12px] text-mid leading-loose max-w-md">
            <p>
              SILAPOR (Sistem Informasi Laporan Kerusakan Fasilitas) adalah
              platform digital resmi SMA Negeri 1 Jakarta untuk melaporkan,
              memantau, dan mengelola kerusakan fasilitas sekolah secara
              transparan dan efisien.
            </p>
            <p>
              Dibuat untuk memudahkan guru, siswa, dan staf dalam melaporkan
              kendala fasilitas agar segera tertangani oleh tim terkait.
            </p>
          </div>
          <button
            onClick={() => onNavigate("laporan")}
            className="mt-8 bg-ink text-cream px-7 py-3.5 font-mono text-[11px] font-bold tracking-[2px] uppercase hover:bg-orange transition-all active:scale-95"
          >
            ◼ BUAT LAPORAN
          </button>
        </div>

        <div className="bg-ink p-14 animate-fade-up-delay-1">
          <h2 className="font-bebas text-3xl text-orange tracking-widest mb-7 uppercase">
            NILAI KAMI
          </h2>
          {VALUES.map((v) => (
            <div
              key={v.num}
              className="grid py-5 border-b border-stone-800 last:border-b-0 last:pb-0"
              style={{ gridTemplateColumns: "36px 1fr", gap: "14px" }}
            >
              <div className="font-bebas text-2xl text-orange leading-none">
                {v.num}
              </div>
              <div>
                <div className="font-bold uppercase text-cream tracking-wide mb-1.5 text-[14px]">
                  {v.title}
                </div>
                <div className="text-[11px] text-stone-500 leading-relaxed">
                  {v.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="bg-ink border-b-4 border-orange px-14 py-16">
        <div className="flex items-baseline gap-5 border-b-2 border-stone-800 pb-3.5 mb-10">
          <span className="bg-orange text-ink font-bebas tracking-[3px] text-sm px-3 py-1 uppercase font-bold">
            // DATA SEKOLAH
          </span>
        </div>
        <div className="grid grid-cols-4">
          {NUMBERS.map((n, i) => (
            <div
              key={i}
              className="px-7 border-r-2 border-stone-800 last:border-r-0 first:pl-0"
            >
              <div className="font-bebas text-7xl text-cream leading-none tracking-tighter">
                {n.big}
                <span className="text-orange">{n.suffix}</span>
              </div>
              <div className="text-[9px] text-stone-600 tracking-[2px] uppercase mt-2 font-bold">
                {n.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM SECTION DENGAN PIXEL TRANSITION */}
      <section className="p-14 border-b-4 border-ink">
        <div className="flex items-baseline gap-5 border-b-[3px] border-ink pb-3.5 mb-10">
          <span className="bg-ink text-orange font-bebas tracking-[3px] text-sm px-3 py-1 uppercase font-bold">
            // STRUKTUR PENGELOLA
          </span>
          <h2 className="font-bebas text-5xl tracking-wide uppercase">
            TIM SARANA & PRASARANA
          </h2>
        </div>

        {/* Container Grid untuk Tim */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamData.map((m, i) => (
            <div key={i} className="flex flex-col items-center group">
             
            <PixelTransition
  firstContent={
    <div className="w-full h-full bg-ink flex items-center justify-center border-2 border-stone-800 overflow-hidden">
      {/* FOTO UTAMA (Muka Datar / Formal) */}
      {m.foto ? (
        <img src={m.foto} alt={m.name} className="w-full h-full object-cover" />
      ) : (
        <span className="font-bebas text-3xl text-stone-700 tracking-widest">NO PHOTO</span>
      )}
    </div>
  }
  secondContent={
    <div className="relative w-full h-full border-2 border-orange overflow-hidden">
      
      {/* FOTO KEDUA (Muka Senyum / Beda Pose) */}
      <img 
        // 👇 Memanggil m.foto_hover. Kalau kosong, otomatis balik pakai m.foto biar gak error
        src={m.foto_hover ? m.foto_hover : m.foto} 
        alt={`${m.name} hover`} 
        className="absolute inset-0 w-full h-full object-cover" 
      />
      
      {/* OVERLAY GELAP & INFO TEKS */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/90 to-transparent flex flex-col justify-end p-5">
        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out z-10">
          <h3 className="font-bebas text-2xl text-cream tracking-wide mb-1 leading-none">{m.name}</h3>
          <p className="text-orange text-[9px] tracking-[2px] uppercase font-bold mb-3 border-b border-stone-700 pb-2">
            // {m.role}
          </p>
          <p className="text-stone-300 font-mono text-[9px] leading-relaxed mb-3">
            {m.bio}
          </p>
          <div className="text-cream text-[10px] font-bold font-mono flex items-center gap-2">
            <span className="text-orange">✉</span> {m.contact}
          </div>
        </div>
      </div>
      
    </div>
  }
  gridSize={10}
  pixelColor="#E65100"
  animationStepDuration={0.4}
  className="shadow-[10px_10px_0px_rgba(0,0,0,1)] group-hover:shadow-[0px_0px_20px_rgba(230,81,0,0.4)] transition-all duration-300 h-[350px]"
/>

              {/* INFO NAMA & JABATAN */}
              <div className="mt-6 text-center">
                <div className="font-bebas text-2xl tracking-wide text-ink mb-1 group-hover:text-orange transition-colors uppercase">
                  {m.name}
                </div>
                <div className="text-[10px] text-orange tracking-[3px] uppercase font-bold">
                  // {m.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

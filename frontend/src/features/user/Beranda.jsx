import { useState, useEffect } from "react";

// Data Filosofi Logo Tetap Sama
const FILOSOFI_DATA = [
  {
    id: "sudut",
    name: "SUDUT TEGAS",
    title: "TRANSPARANSI & KETEGASAN",
    desc: "Garis dan sudut yang tajam pada kotak melambangkan alur birokrasi pelaporan yang tidak berbelit-belit. Lapor, proses, dan selesai tanpa kebingungan.",
    symbol: "◼",
    activeColor: "text-cream",
    activeBorder: "border-cream",
  },
  {
    id: "warna",
    name: "PANAH ORANYE",
    title: "URGENSI & ENERGI",
    desc: "Bentuk panah ke atas dengan warna oranye adalah simbol dari tindakan cepat (action-oriented), progres perbaikan, dan dedikasi tim Sarpras.",
    symbol: "▲",
    activeColor: "text-orange",
    activeBorder: "border-orange",
  },
  {
    id: "titik",
    name: "TITIK NADI",
    title: "PEMANTAUAN AKTIF",
    desc: "Titik yang berdenyut merepresentasikan sistem yang 24/7 hidup, selalu siaga menerima laporan dan memantau aset sekolah secara real-time.",
    symbol: "●",
    activeColor: "text-yellow",
    activeBorder: "border-yellow",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Isi Formulir Laporan",
    desc: "Lengkapi formulir dengan lokasi, jenis kerusakan, tingkat urgensi, dan deskripsi detail.",
  },
  {
    num: "02",
    title: "Verifikasi oleh Sarpras",
    desc: "Tim Sarana & Prasarana menerima notifikasi dan melakukan verifikasi laporan dalam 1×24 jam kerja.",
  },
  {
    num: "03",
    title: "Penjadwalan Perbaikan",
    desc: "Perbaikan dijadwalkan sesuai prioritas. Laporan darurat ditangani dalam 24 jam.",
  },
  {
    num: "04",
    title: "Konfirmasi Selesai",
    desc: "Pelapor mendapat notifikasi saat perbaikan selesai dan diminta mengkonfirmasi hasilnya.",
  },
];

export default function Beranda({ onNavigate }) {
  const [fasilitasData, setFasilitasData] = useState([]);
  const [activePhilosophy, setActivePhilosophy] = useState(0);

  // Ambil data dari API Fasilitas
  useEffect(() => {
    fetch("http://localhost/deskflow_new/backend/api/api_fasilitas.php")
      .then((res) => res.json())
      .then((data) => {
        // Pastikan data adalah array sebelum di-set
        if (Array.isArray(data)) {
          setFasilitasData(data);
        }
      })
      .catch((err) => {
        console.error("Gagal mengambil data fasilitas:", err);
        // Fallback jika API gagal/database kosong
        setFasilitasData([
          {
            icon: "🏫",
            name: "Ruang Kelas",
            count: "0 Laporan",
            desc: "Fasilitas meja, kursi, papan tulis, dan kipas angin/AC.",
          },
          {
            icon: "🔬",
            name: "Laboratorium",
            count: "0 Laporan",
            desc: "Lab Komputer, Biologi, Fisika, dan Kimia.",
          },
          {
            icon: "🚽",
            name: "Toilet",
            count: "0 Laporan",
            desc: "Fasilitas sanitasi siswa dan guru.",
          },
          {
            icon: "🏀",
            name: "Lapangan",
            count: "0 Laporan",
            desc: "Lapangan basket, voli, dan upacara.",
          },
        ]);
      });
  }, []);

  return (
    <div>
      {/* ── HERO ── */}
      <section
        className="grid border-b-4 border-ink"
        style={{
          gridTemplateColumns: "1fr 420px",
          minHeight: "calc(100vh - 88px)",
        }}
      >
        {/* Left */}
        <div className="flex flex-col justify-between p-14 border-r-4 border-ink animate-fade-up">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-7 h-0.5 bg-orange" />
              <span className="text-[10px] text-mid tracking-[4px] uppercase">
                SMKN 46 JAKARTA · Sistem Pelaporan
              </span>
            </div>
            <h1 className="font-bebas text-[clamp(72px,9vw,120px)] leading-[0.88] tracking-wider text-ink">
              LAPORKAN
              <br />
              KERUSAKAN
              <br />
              <span className="text-orange">SEKARANG.</span>
            </h1>
            <p className="text-[12px] leading-loose text-mid mt-6 max-w-lg">
              Portal resmi pelaporan kerusakan fasilitas sekolah. Laporkan
              kerusakan ruang kelas, laboratorium, toilet, lapangan, dan
              fasilitas lainnya secara langsung kepada tim Sarana & Prasarana
              sekolah.
            </p>
            <div className="flex gap-3.5 mt-10 flex-wrap">
              <button
                onClick={() => onNavigate("laporan")}
                className="bg-ink text-cream px-8 py-4 font-mono-custom text-[11px] font-bold tracking-[2px] uppercase hover:bg-orange transition-colors flex items-center gap-2.5"
              >
                ◼ BUAT LAPORAN
              </button>
              <button
                onClick={() => onNavigate("status")}
                className="border-2 border-ink text-ink px-7 py-3.5 font-mono-custom text-[11px] font-bold tracking-[2px] uppercase hover:bg-ink hover:text-cream transition-colors flex items-center gap-2.5"
              >
                → CEK STATUS
              </button>
            </div>
          </div>

          {/* Stats Singkat */}
          <div className="grid grid-cols-3 gap-0 border-t-2 border-faint pt-7">
            {[
              { num: "12", label: "Laporan Aktif", accent: true },
              { num: "3", label: "Dalam Perbaikan", accent: false },
              { num: "47", label: "Selesai Tahun Ini", accent: false },
            ].map((s) => (
              <div key={s.label}>
                <div
                  className={`font-bebas text-5xl leading-none ${s.accent ? "text-orange" : "text-ink"}`}
                >
                  {s.num}
                </div>
                <div className="text-[9px] text-mid tracking-[2px] uppercase mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — FILOSOFI LOGO INTERAKTIF */}
        <div className="bg-ink p-12 flex flex-col justify-center animate-fade-up-delay-1 relative">
          <div className="font-bebas text-3xl text-orange tracking-widest mb-1">
            IDENTITAS VISUAL
          </div>
          <div className="text-[9px] text-stone-500 tracking-[2px] mb-10">
            // MAKNA DI BALIK LOGO SILAPOR
          </div>

          <div className="flex justify-center items-center mb-10">
            <div
              className="relative w-40 h-40 group cursor-pointer"
              onClick={() => setActivePhilosophy((prev) => (prev + 1) % 3)}
            >
              <div
                className={`absolute inset-0 border-[6px] transition-colors duration-500 ${activePhilosophy === 0 ? "border-cream shadow-[0_0_15px_rgba(244,238,224,0.3)]" : "border-stone-700"}`}
              ></div>
              <div
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 
                border-l-[30px] border-l-transparent border-r-[30px] border-r-transparent border-b-[50px] transition-all duration-500
                ${activePhilosophy === 1 ? "border-b-orange scale-110" : "border-b-stone-600"}`}
              ></div>
              <div
                className={`absolute -top-3 -right-3 w-6 h-6 rounded-full transition-all duration-500 
                ${activePhilosophy === 2 ? "bg-yellow scale-125 shadow-[0_0_20px_#facc15]" : "bg-stone-800"}`}
              >
                <div className="absolute inset-0 rounded-full bg-yellow opacity-50 animate-ping"></div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-6">
            {FILOSOFI_DATA.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setActivePhilosophy(index)}
                className={`py-3 border-b-2 text-center transition-all ${activePhilosophy === index ? `${item.activeBorder} ${item.activeColor}` : "border-stone-800 text-stone-600 hover:text-stone-400"}`}
              >
                <div className="text-xl mb-1">{item.symbol}</div>
                <div className="text-[9px] font-bold tracking-widest">
                  {item.name}
                </div>
              </button>
            ))}
          </div>

          <div className="min-h-[120px] bg-[#121212] border border-stone-800 p-5 transition-all">
            <h3
              className={`font-bebas text-xl tracking-wider mb-2 ${FILOSOFI_DATA[activePhilosophy].activeColor}`}
            >
              {FILOSOFI_DATA[activePhilosophy].title}
            </h3>
            <p className="text-[11px] text-stone-400 leading-relaxed font-mono-custom">
              {FILOSOFI_DATA[activePhilosophy].desc}
            </p>
          </div>
        </div>
      </section>

      {/* ── STATS ROW ── */}
      <section className="grid grid-cols-4 bg-ink border-b-4 border-orange">
        {[
          { big: "12", label: "Laporan Belum Ditangani", accent: true },
          {
            big: "3",
            label: "Sedang Dalam Perbaikan",
            accent: false,
            yellow: true,
          },
          { big: "47", label: "Kerusakan Selesai Diperbaiki", accent: false },
          {
            big: "2.3",
            label: "Rata-rata Respons Pertama",
            suffix: "hr",
            accent: true,
          },
        ].map((s, i) => (
          <div
            key={i}
            className="p-7 border-r-2 border-stone-800 last:border-r-0"
          >
            <div
              className={`font-bebas text-6xl leading-none ${s.accent ? "text-orange" : s.yellow ? "text-yellow" : "text-cream"}`}
            >
              {s.big}
              {s.suffix && (
                <span className="text-3xl text-stone-600">{s.suffix}</span>
              )}
            </div>
            <div className="text-[9px] text-stone-600 tracking-[2px] uppercase mt-1">
              {s.label}
            </div>
          </div>
        ))}
      </section>

      {/* ── AREA FASILITAS (DINAMIS DARI DATABASE) ── */}
      <section className="p-14 border-b-4 border-ink">
        <div className="flex items-baseline gap-5 border-b-[3px] border-ink pb-3.5 mb-10">
          <span className="bg-ink text-orange font-bebas tracking-[3px] text-sm px-3 py-1">
            // FASILITAS
          </span>
          <h2 className="font-bebas text-5xl tracking-wide">
            AREA YANG DAPAT DILAPORKAN
          </h2>
        </div>
        <div className="grid grid-cols-4">
          {fasilitasData.map((f, i) => (
            <div
              key={i}
              className="p-7 border-r-2 border-b-2 border-faint last-col:border-r-0 hover:bg-cream transition-colors cursor-pointer
              [&:nth-child(4n)]:border-r-0 [&:nth-last-child(-n+4)]:border-b-0"
            >
              <span className="text-3xl block mb-3.5">{f.icon}</span>
              <div className="font-barlow text-[17px] font-bold uppercase tracking-wide mb-1.5">
                {f.name}
              </div>
              <div className="text-[10px] text-orange font-bold tracking-wide mb-2">
                {f.count}
              </div>
              <div className="text-[11px] text-mid leading-relaxed">
                {f.desc}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CARA KERJA & SOP ── */}
      <section className="grid grid-cols-2 border-b-4 border-ink">
        <div className="p-14 border-r-4 border-ink">
          <div className="flex items-baseline gap-5 border-b-[3px] border-ink pb-3.5 mb-8">
            <span className="bg-ink text-orange font-bebas tracking-[3px] text-sm px-3 py-1">
              // CARA KERJA
            </span>
            <h2 className="font-bebas text-5xl tracking-wide">
              PROSEDUR PELAPORAN
            </h2>
          </div>
          <p className="text-[12px] text-mid leading-loose max-w-md">
            SILAPOR dirancang untuk mempercepat penanganan kerusakan fasilitas
            sekolah. Setiap laporan langsung diterima oleh tim Sarana &
            Prasarana dan ditindaklanjuti sesuai tingkat urgensi.
          </p>
          <button
            onClick={() => onNavigate("laporan")}
            className="mt-8 bg-ink text-cream px-7 py-3.5 font-mono-custom text-[11px] font-bold tracking-[2px] uppercase hover:bg-orange transition-colors flex items-center gap-2"
          >
            ◼ MULAI LAPORAN
          </button>
        </div>
        <div className="bg-ink p-14">
          <h2 className="font-bebas text-3xl text-orange tracking-widest mb-8">
            SOP PENANGANAN TIM SARPRAS
          </h2>
          {STEPS.map((s, i) => (
            <div
              key={i}
              className="grid pb-5 border-b border-stone-800 last:border-b-0 last:pb-0 mb-5 last:mb-0"
              style={{ gridTemplateColumns: "44px 1fr", gap: "14px" }}
            >
              <div className="font-bebas text-3xl text-orange leading-none">
                {s.num}
              </div>
              <div>
                <div className="font-barlow text-base font-bold uppercase text-cream tracking-wide mb-1.5">
                  {s.title}
                </div>
                <div className="text-[11px] text-stone-500 leading-loose">
                  {s.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

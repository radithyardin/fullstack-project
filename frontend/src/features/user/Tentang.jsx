import { useState, useEffect } from "react";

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
  // 👇 1. Bikin state untuk nyimpen data tim
  const [teamData, setTeamData] = useState([]);

  // 👇 2. Bikin efek untuk narik data dari PHP
  useEffect(() => {
    const fetchTim = async () => {
      try {
        const response = await fetch(
          "http://localhost/deskflow_new/backend/api/api_tim.php",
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
    <div>
      {/* HERO */}
      <section className="grid grid-cols-2 border-b-4 border-ink">
        <div className="p-16 border-r-4 border-ink animate-fade-up">
          <div className="text-[9px] text-orange tracking-[4px] uppercase mb-4">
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
          <div className="space-y-4 text-[12px] text-mid leading-loose">
            <p>
              SILAPOR (Sistem Informasi Laporan Kerusakan Fasilitas) adalah
              platform digital resmi SMA Negeri 1 Jakarta untuk melaporkan,
              memantau, dan mengelola kerusakan fasilitas sekolah secara
              transparan dan efisien.
            </p>
            <p>
              Dibangun atas dasar kebutuhan nyata dari guru, siswa, dan staf
              yang selama ini melaporkan kerusakan melalui cara manual — surat,
              grup WhatsApp, atau laporan lisan — yang sering kali tidak
              tercatat dan tidak ditindaklanjuti.
            </p>
            <p>
              Dengan SILAPOR, setiap laporan tercatat, terlacak, dan dapat
              dipertanggungjawabkan. Tidak ada lagi kerusakan yang terlupakan.
            </p>
          </div>
          <button
            onClick={() => onNavigate("laporan")}
            className="mt-8 bg-ink text-cream px-7 py-3.5 font-mono-custom text-[11px] font-bold tracking-[2px] uppercase hover:bg-orange transition-colors"
          >
            ◼ BUAT LAPORAN
          </button>
        </div>

        <div className="bg-ink p-14 animate-fade-up-delay-1">
          <h2 className="font-bebas text-3xl text-orange tracking-widest mb-7">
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
                <div className="font-barlow text-[15px] font-bold uppercase text-cream tracking-wide mb-1.5">
                  {v.title}
                </div>
                <div className="text-[11px] text-stone-500 leading-loose">
                  {v.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NUMBERS */}
      <section className="bg-ink border-b-4 border-orange px-14 py-16">
        <div className="flex items-baseline gap-5 border-b-2 border-stone-800 pb-3.5 mb-10">
          <span className="bg-orange text-ink font-bebas tracking-[3px] text-sm px-3 py-1">
            // DATA SEKOLAH
          </span>
        </div>
        <div className="grid grid-cols-4">
          {NUMBERS.map((n, i) => (
            <div
              key={i}
              className="px-7 border-r-2 border-stone-800 last:border-r-0 first:pl-0"
            >
              <div className="font-bebas text-7xl text-cream leading-none">
                {n.big}
                <span className="text-orange">{n.suffix}</span>
              </div>
              <div className="text-[9px] text-stone-600 tracking-[2px] uppercase mt-2">
                {n.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM */}
      <section className="p-14 border-b-4 border-ink">
        <div className="flex items-baseline gap-5 border-b-[3px] border-ink pb-3.5 mb-10">
          <span className="bg-ink text-orange font-bebas tracking-[3px] text-sm px-3 py-1">
            // STRUKTUR PENGELOLA
          </span>
          <h2 className="font-bebas text-5xl tracking-wide">
            TIM SARANA & PRASARANA
          </h2>
        </div>
        <div className="grid grid-cols-3">
          {/* 👇 3. Ganti TEAM.map menjadi teamData.map biar datanya ngambil dari state */}
          {teamData.map((m, i) => (
            <div
              key={i}
              className="p-8 border-r-2 border-b-2 border-faint hover:bg-cream transition-colors [&:nth-child(3n)]:border-r-0 [&:nth-last-child(-n+3)]:border-b-0"
            >
              <div className="w-14 h-14 bg-ink flex items-center justify-center font-bebas text-2xl text-orange border-2 border-faint mb-4 hover:border-orange transition-colors">
                {m.initial}
              </div>
              <div className="font-barlow text-[17px] font-bold uppercase tracking-wide mb-1">
                {m.name}
              </div>
              <div className="text-[10px] text-orange tracking-[2px] uppercase mb-3">
                {m.role}
              </div>
              <div className="text-[11px] text-mid leading-loose mb-2">
                {m.bio}
              </div>
              <div className="text-[10px] text-orange">{m.contact}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

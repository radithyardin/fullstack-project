import { useState, useEffect } from "react";

const STATUS_STEPS = [
  { id: "masuk", label: "DITERIMA" },
  { id: "proses", label: "DIPROSES" },
  { id: "selesai", label: "SELESAI" },
];

export default function Status({ user, onNavigate }) {
  const [laporanList, setLaporanList] = useState([]);
  const [activeLaporan, setActiveLaporan] = useState(null); // Variabel sudah diganti

  const [isFetchingData, setIsFetchingData] = useState(true);
  const [isSwitchingLaporan, setIsSwitchingLaporan] = useState(false); // Variabel sudah diganti
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    // 🛠️ DEBUGGING: Cek User ID yang masuk ke halaman Status
    console.log("=== DEBUG DATA USER ===", user);

    const fetchData = async () => {
      if (!user || !user.id) {
        setErrorMsg("SESI_TIDAK_VALID: ID User tidak ditemukan di React.");
        setIsFetchingData(false);
        return;
      }

      try {
        const response = await fetch(
          "http://localhost/deskflow_new/backend/api/api_status.php",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id_user: user.id }),
          },
        );

        const result = await response.json();
        console.log("=== DEBUG HASIL PHP ===", result);

        if (result.status === "sukses") {
          setLaporanList(result.data);
        } else if (result.status === "kosong") {
          setLaporanList([]);
        } else {
          setErrorMsg(result.pesan || "GAGAL_MENGAMBIL_DATA");
        }
      } catch (error) {
        console.error("Error Fetch:", error);
        setErrorMsg("SERVER_TIDAK_MERESPON");
      } finally {
        setIsFetchingData(false);
      }
    };

    fetchData();
  }, [user]);

  const handleSelectLaporan = (laporan) => {
    if (activeLaporan?.id === laporan.id) return;
    setIsSwitchingLaporan(true);
    setActiveLaporan(null);
    setTimeout(() => {
      setActiveLaporan(laporan);
      setIsSwitchingLaporan(false);
    }, 400);
  };

  const getCurrentStepIndex = (status) => {
    if (status === "ditolak") return -1;
    return STATUS_STEPS.findIndex((s) => s.id === status);
  };

  return (
    <div className="min-h-[calc(100vh-88px)] bg-ink flex flex-col md:flex-row border-b-4 border-ink">
      {/* ── KIRI: DAFTAR LAPORAN SAYA ── */}
      <div className="w-full md:w-[420px] border-r-4 border-stone-800 flex flex-col bg-[#0a0a0a]">
        <div className="p-10 pb-6 border-b border-stone-800">
          <button
            onClick={() => onNavigate("beranda")}
            className="text-[10px] text-stone-500 hover:text-orange tracking-[3px] uppercase mb-8 flex items-center gap-2 transition-colors"
          >
            ← Kembali ke Beranda
          </button>

          <h2 className="font-bebas text-4xl text-cream tracking-widest leading-none mb-1">
            DAFTAR LAPORAN
            <br />
            <span className="text-orange">PRIBADI</span>
          </h2>
          <div className="text-[10px] text-stone-500 tracking-[2px] uppercase mt-4">
            Total:{" "}
            <span className="text-cream">{laporanList.length} Laporan</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-stone-700 p-6 space-y-3">
          {isFetchingData ? (
            <div className="text-center text-[10px] text-orange font-mono-custom animate-pulse mt-10">
              SINKRONISASI_DATABASE...
            </div>
          ) : errorMsg ? (
            <div className="text-center text-[10px] text-red-500 font-mono-custom mt-10">
              ERROR: {errorMsg}
            </div>
          ) : laporanList.length === 0 ? (
            <div className="text-center text-[10px] text-stone-500 font-mono-custom mt-10">
              TIDAK_ADA_DATA_LAPORAN
            </div>
          ) : (
            laporanList.map((laporan) => (
              <button
                key={laporan.id}
                onClick={() => handleSelectLaporan(laporan)}
                className={`w-full text-left p-5 border transition-all relative overflow-hidden group ${
                  activeLaporan?.id === laporan.id
                    ? "border-orange bg-orange/10"
                    : "border-stone-800 bg-[#121212] hover:border-stone-600"
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <span
                    className={`text-[9px] font-bold tracking-widest uppercase px-2 py-1 ${
                      laporan.status === "selesai"
                        ? "text-[#10b981] bg-[#10b981]/10"
                        : laporan.status === "proses"
                          ? "text-orange bg-orange/10"
                          : laporan.status === "ditolak"
                            ? "text-red-500 bg-red-500/10"
                            : "text-stone-400 bg-stone-800"
                    }`}
                  >
                    {laporan.status.toUpperCase()}
                  </span>
                  <span className="text-[10px] text-stone-600 font-mono-custom">
                    {laporan.tanggal.split(",")[0]}
                  </span>
                </div>

                <div
                  className={`font-bebas text-2xl tracking-wider mb-1 ${activeLaporan?.id === laporan.id ? "text-cream" : "text-stone-300"}`}
                >
                  {laporan.id}
                </div>
                <div className="text-[11px] text-stone-500 font-mono-custom truncate">
                  {laporan.fasilitas}
                </div>

                {activeLaporan?.id === laporan.id && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange animate-pulse"></div>
                )}
              </button>
            ))
          )}
        </div>
      </div>

      {/* ── KANAN: MONITOR DETAIL LAPORAN ── */}
      <div className="flex-1 p-10 relative overflow-hidden bg-ink">
        {!activeLaporan && !isSwitchingLaporan ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center opacity-20 pointer-events-none">
            <div className="text-[120px] mb-4 text-stone-600">📂</div>
            <div className="font-bebas text-4xl tracking-widest text-stone-500">
              PILIH LAPORAN DI SAMPING
            </div>
            <div className="text-[12px] font-mono-custom text-stone-600 tracking-widest mt-2">
              UNTUK MELIHAT DETAIL PROGRESS
            </div>
          </div>
        ) : isSwitchingLaporan ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-orange font-mono-custom text-[12px] tracking-widest animate-pulse">
              MEMPROSES_DATA_LAPORAN...
            </div>
          </div>
        ) : activeLaporan ? (
          <div className="animate-fade-up h-full flex flex-col">
            <div className="flex justify-between items-start border-b-2 border-stone-800 pb-6 mb-8">
              <div>
                <div className="text-[10px] text-stone-500 tracking-[3px] uppercase mb-2">
                  DETAIL LAPORAN
                </div>
                <h1 className="font-bebas text-6xl text-cream tracking-wider">
                  {activeLaporan.id}
                </h1>
                <div className="text-[12px] font-mono-custom text-orange mt-2">
                  {activeLaporan.fasilitas}
                </div>
              </div>
              <div className="text-right">
                <span
                  className={`inline-block px-3 py-1 text-[10px] font-bold tracking-widest uppercase border ${
                    activeLaporan.urgensi === "DARURAT"
                      ? "border-red-500 text-red-500 bg-red-500/10"
                      : activeLaporan.urgensi === "TINGGI"
                        ? "border-orange text-orange bg-orange/10"
                        : "border-yellow text-yellow bg-yellow/10"
                  }`}
                >
                  URGENSI: {activeLaporan.urgensi}
                </span>
                <div className="text-[10px] text-stone-500 font-mono-custom mt-3">
                  {activeLaporan.tanggal}
                </div>
              </div>
            </div>

            <div className="mb-10">
              <div className="text-[10px] text-stone-500 tracking-[2px] uppercase mb-5">
                // PROGRESS PENANGANAN
              </div>
              <div className="flex justify-between relative">
                <div className="absolute top-3 left-0 w-full h-1 bg-stone-800 -z-10"></div>

                {activeLaporan.status !== "ditolak" && (
                  <div
                    className="absolute top-3 left-0 h-1 bg-orange transition-all duration-1000 -z-10"
                    style={{
                      width: `${(getCurrentStepIndex(activeLaporan.status) / (STATUS_STEPS.length - 1)) * 100}%`,
                    }}
                  ></div>
                )}

                {STATUS_STEPS.map((step, index) => {
                  const isActive =
                    getCurrentStepIndex(activeLaporan.status) >= index;
                  const isCurrent =
                    getCurrentStepIndex(activeLaporan.status) === index;
                  const isRejected = activeLaporan.status === "ditolak";

                  return (
                    <div
                      key={step.id}
                      className="flex flex-col items-center gap-3 bg-ink px-2"
                    >
                      <div
                        className={`w-7 h-7 flex items-center justify-center border-2 transition-colors ${
                          isRejected
                            ? "bg-ink border-red-900 text-red-900"
                            : isActive
                              ? "bg-orange border-orange text-ink"
                              : "bg-ink border-stone-700 text-stone-700"
                        } ${isCurrent ? "shadow-[0_0_15px_#f97316] scale-110" : ""}`}
                      >
                        {isActive ? "◼" : "◻"}
                      </div>
                      <span
                        className={`text-[9px] font-bold tracking-widest ${
                          isRejected
                            ? "text-red-900"
                            : isActive
                              ? "text-cream"
                              : "text-stone-600"
                        }`}
                      >
                        {step.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 flex-1">
              <div className="flex flex-col gap-6">
                <div className="p-6 border border-stone-800 bg-[#121212]">
                  <div className="text-[9px] text-stone-500 tracking-[2px] uppercase mb-2">
                    DESKRIPSI KELUHAN
                  </div>
                  <p className="text-[12px] text-cream leading-relaxed">
                    {activeLaporan.keluhan}
                  </p>
                </div>

                <div className="p-6 border border-stone-800 bg-[#121212] flex-1">
                  <div className="text-[9px] text-stone-500 tracking-[2px] uppercase mb-4">
                    INFO PENANGANAN
                  </div>
                  <div className="space-y-4">
                    <div>
                      <div className="text-[9px] text-stone-600 uppercase">
                        Petugas / Keterangan
                      </div>
                      <div className="text-[14px] text-cream font-mono-custom mt-1">
                        {activeLaporan.keterangan || "Belum Ditentukan"}{" "}
                        {/* <-- UBAH KE KETERANGAN */}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className="flex-1 bg-[#050505] border border-stone-800 p-5 font-mono-custom text-[10px] uppercase overflow-y-auto scrollbar-thin scrollbar-thumb-stone-700 flex flex-col gap-3">
                  <div className="text-stone-600 mb-2">// ACTIVITY_LOG.TXT</div>

                  {activeLaporan.logs && activeLaporan.logs.length > 0 ? (
                    activeLaporan.logs.map((log, i) => (
                      <div
                        key={i}
                        className={`flex gap-3 ${
                          log.msg.toLowerCase().includes("selesai")
                            ? "text-[#10b981]"
                            : log.msg.toLowerCase().includes("tolak")
                              ? "text-red-500"
                              : "text-stone-400"
                        }`}
                      >
                        <span className="text-stone-600 shrink-0">
                          [{log.time}]
                        </span>
                        <span>{log.msg}</span>
                      </div>
                    ))
                  ) : (
                    <div className="text-stone-500">
                      _BELUM ADA AKTIVITAS BARU
                    </div>
                  )}
                </div>

                {activeLaporan.status === "selesai" && (
                  <div className="p-5 border-2 border-orange bg-orange/5 animate-fade-up">
                    <div className="text-[11px] font-bold text-cream tracking-widest uppercase mb-1">
                      KONFIRMASI HASIL
                    </div>
                    <div className="text-[10px] text-stone-400 mb-4">
                      Apakah perbaikan sudah sesuai?
                    </div>
                    <div className="flex gap-3">
                      <button className="flex-1 bg-orange text-cream py-3 font-mono-custom text-[10px] font-bold tracking-[2px] uppercase hover:bg-amber-600 transition-colors">
                        SUDAH BENAR ✓
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

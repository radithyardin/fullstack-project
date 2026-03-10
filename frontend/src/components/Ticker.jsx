export default function Ticker() {
  const tickerItems = [
    "12 LAPORAN AKTIF",
    "3 SEDANG DIPERBAIKI",
    "DIPERBARUI: 26 FEB 2026 09:30",
    "ATAP KELAS XII IPA 2 - PERBAIKAN DIJADWALKAN SENIN",
    "TOILET LANTAI 3 - SELESAI DIPERBAIKI",
  ];

  return (
    // Padding vertikal diperkecil (py-1.5)
    <div className="bg-orange py-1.5 overflow-hidden whitespace-nowrap flex text-cream font-mono-custom select-none">
      {/* Container animasi */}
      <div className="flex ticker-track w-max cursor-default items-center">
        {/* Kelompok teks PERTAMA */}
        <div className="flex items-center w-max">
          {tickerItems.map((item, index) => (
            <div key={`ticker-1-${index}`} className="flex items-center px-6">
              {/* Kotak Putih diperkecil menjadi 4px */}
              <div className="w-1 h-1 bg-cream"></div>

              {/* Ukuran teks diperkecil jadi text-[10px] */}
              <span className="ml-4 text-[10px] tracking-[0.2em] uppercase font-semibold">
                {item}
              </span>
            </div>
          ))}
        </div>

        {/* Kelompok teks KEDUA (Duplikat) */}
        <div className="flex items-center w-max">
          {tickerItems.map((item, index) => (
            <div key={`ticker-2-${index}`} className="flex items-center px-6">
              <div className="w-1 h-1 bg-cream"></div>
              <span className="ml-4 text-[10px] tracking-[0.2em] uppercase font-semibold">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

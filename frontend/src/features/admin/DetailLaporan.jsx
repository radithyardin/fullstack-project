// DetailLaporan.jsx
export default function DetailLaporan({ laporan, onClose }) {
  if (!laporan) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md">
      {/* Box Utama */}
      <div className="bg-[#0a0a0a] border border-stone-800 w-full max-w-2xl p-10 relative shadow-[0_0_50px_rgba(230,81,0,0.1)] max-h-[90vh] overflow-y-auto">
        {/* Tombol Close */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-stone-600 hover:text-white transition-colors"
        >
          <span className="text-[10px] tracking-widest uppercase mr-2 font-bold">
            Close
          </span>
          <span className="text-2xl font-light">×</span>
        </button>

        <div className="text-[#E65100] text-[10px] font-bold tracking-[5px] mb-3 uppercase italic">
          // TRANSMISSION_DETAILS
        </div>
        <h2 className="text-4xl font-black text-white mb-10 tracking-tighter uppercase italic leading-none border-b border-stone-900 pb-6">
          {laporan.fasilitas}
        </h2>

        {/* Info Pelapor & Status */}
        <div className="grid grid-cols-2 gap-10 mb-8">
          <div className="border-l-2 border-stone-800 pl-4">
            <div className="text-stone-600 text-[9px] font-bold uppercase tracking-[2px] mb-2">
              SENDER_NAME
            </div>
            <div className="text-white font-bold text-lg uppercase">
              {laporan.nama_pelapor || laporan.nama}
            </div>
          </div>
          <div className="border-l-2 border-[#E65100] pl-4">
            <div className="text-stone-600 text-[9px] font-bold uppercase tracking-[2px] mb-2">
              CURRENT_STATUS
            </div>
            <div className="text-[#E65100] font-bold text-lg uppercase tracking-widest">
              {laporan.status}
            </div>
          </div>
        </div>

        {/* Isi Laporan */}
        <div className="mb-8 bg-white/[0.02] p-6 border border-stone-900">
          <p className="text-stone-300 leading-relaxed font-mono text-sm">
            "{laporan.keluhan}"
          </p>
        </div>

        {/* --- SECTION BUKTI FOTO --- */}
        <div className="mb-12">
          <div className="text-[#E65100] text-[10px] font-bold tracking-[5px] mb-4 uppercase italic">
            // BUKTI FOTO (3)
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[laporan.foto1, laporan.foto2, laporan.foto3].map((foto, index) =>
              foto ? (
                // Jika foto ada
                <div
                  key={index}
                  className="relative border border-dashed border-stone-600 h-32 bg-[#121212] group overflow-hidden cursor-pointer hover:border-[#E65100] transition-colors"
                >
                  <img
                    src={foto}
                    alt={`Bukti ${index + 1}`}
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity"
                  />
                  {/* Ikon '+' di pojok kanan bawah seperti di desain */}
                  <div className="absolute bottom-1 right-1 bg-black/80 text-white text-[10px] w-5 h-5 flex items-center justify-center font-mono border border-stone-700 group-hover:bg-[#E65100] group-hover:border-[#E65100] transition-colors">
                    +
                  </div>
                </div>
              ) : (
                // Jika foto kosong/null
                <div
                  key={index}
                  className="relative border border-dashed border-stone-800 h-32 bg-[#0c0c0c] flex items-center justify-center"
                >
                  <span className="text-stone-700 text-[9px] tracking-widest uppercase">
                    NO_IMAGE
                  </span>
                </div>
              ),
            )}
          </div>
        </div>

        {/* Tombol Aksi */}
        <div className="flex gap-4">
          <button className="flex-1 bg-white text-black font-black py-4 text-[10px] tracking-[4px] hover:bg-[#E65100] hover:text-white transition-all uppercase">
            APPROVE & PROCESS
          </button>
          <button
            onClick={onClose}
            className="px-8 border border-stone-800 text-stone-500 font-bold py-4 text-[10px] tracking-[4px] hover:bg-red-900/20 hover:text-red-500 transition-all uppercase"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}

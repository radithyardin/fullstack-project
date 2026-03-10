import React from 'react';

export default function BerandaAdmin({ laporan = [], aktivitas = [], onDetail }) {
  // --- HELPER STATISTIK (Dihitung otomatis dari data laporan) ---
  const totalLaporan = laporan.length;
  const baruMasuk = laporan.filter(l => ['baru', 'masuk'].includes(l.status?.toLowerCase())).length;
  const diproses = laporan.filter(l => ['proses', 'diproses', 'verifikasi'].includes(l.status?.toLowerCase())).length;
  const selesai = laporan.filter(l => l.status?.toLowerCase() === 'selesai').length;
  const darurat = laporan.filter(l => l.urgensi?.toUpperCase() === 'DARURAT').length;

  // --- HELPER WARNA BADGE URGENSI ---
  const getUrgensiBadge = (urgensi) => {
    const u = urgensi?.toUpperCase() || 'NORMAL';
    if (u === 'DARURAT') return 'bg-[#D84315] text-white'; 
    if (u === 'TINGGI') return 'bg-[#FBC02D] text-black'; 
    if (u === 'SEDANG') return 'bg-[#757575] text-white'; 
    if (u === 'RENDAH') return 'bg-[#d6d3c9] text-stone-600'; 
    return 'bg-stone-300 text-stone-800';
  };

  // --- HELPER WARNA BADGE STATUS ---
  const getStatusBadge = (status) => {
    const s = status?.toLowerCase() || 'masuk';
    if (s === 'masuk' || s === 'baru') return 'bg-[#E65100] text-white'; 
    if (s === 'proses' || s === 'diproses') return 'bg-[#2962FF] text-white'; 
    if (s === 'verifikasi') return 'bg-[#0D47A1] text-white'; 
    if (s === 'selesai') return 'bg-[#2E7D32] text-white'; 
    if (s === 'ditolak') return 'bg-[#C62828] text-white'; 
    return 'bg-stone-600 text-white';
  };

  return (
    <div className="flex flex-col h-full w-full font-mono">

      
      
     


      {/* ========================================= */}
      {/* 3. MAIN SPLIT (KIRI CREAM, KANAN DARK)    */}
      {/* ========================================= */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* --- KIRI: TABEL LAPORAN (CREAM) --- */}
        <div className="flex-1 bg-[#F2EFE9] p-10 overflow-y-auto">
          
          {/* Banner Informasi Hitam */}
          <div className="bg-[#111] text-stone-300 px-6 py-4 flex justify-between items-center text-[11px] font-bold border-l-2 border-[#E65100] mb-10">
            <div className="flex items-center gap-4">
              <span className="text-[#E65100] text-sm">↑</span>
              <span className="tracking-wide">Bulan ini: <span className="text-[#E65100]">{baruMasuk}</span> laporan baru masuk.</span>
            </div>
            <div className="text-[#E65100] tracking-widest uppercase">
              ⚠ {darurat} LAPORAN DARURAT
            </div>
          </div>

          {/* Judul Area */}
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-[#111] text-[#E65100] px-3 py-1 text-[10px] font-bold tracking-[3px] uppercase">
              // LAPORAN
            </div>
            <h2 className="text-4xl font-black tracking-widest uppercase text-stone-900 font-bebas">
              LAPORAN TERKINI
            </h2>
          </div>

          {/* Tabel Container */}
          <div className="w-full text-left mt-6">
            {/* Header Tabel */}
            <div className="grid grid-cols-12 gap-4 pb-4 border-b-2 border-stone-900 text-[10px] uppercase tracking-[3px] font-bold text-stone-500">
              <div className="col-span-4">FASILITAS & KELUHAN</div>
              <div className="col-span-3">PELAPOR</div>
              <div className="col-span-2">URGENSI</div>
              <div className="col-span-2">STATUS</div>
              <div className="col-span-1 text-right">AKSI</div>
            </div>

            {/* List Data Laporan */}
            <div className="flex flex-col">
              {laporan.length === 0 ? (
                <div className="py-12 text-center text-stone-500 font-bold uppercase tracking-widest text-xs">
                  BELUM ADA LAPORAN
                </div>
              ) : (
                laporan.map((item, idx) => (
                  <div key={idx} className="grid grid-cols-12 gap-4 py-5 border-b border-stone-300 items-center hover:bg-black/5 transition-colors">
                    
                    {/* FASILITAS & KELUHAN */}
                    <div className="col-span-4 pr-4 border-l-4 border-transparent hover:border-[#E65100] pl-2 transition-all">
                      <div className="font-bold text-xs uppercase text-stone-900 truncate" title={item.fasilitas}>
                        {item.fasilitas || 'TIDAK ADA NAMA BARANG'}
                      </div>
                      <div className="text-[10px] text-stone-500 truncate mt-1" title={item.keluhan}>
                        {item.keluhan || 'Tidak ada detail keluhan...'}
                      </div>
                    </div>
                    
                    {/* PELAPOR */}
                    <div className="col-span-3 text-[10px] font-bold text-stone-600 uppercase flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-stone-400"></div>
                      {item.nama_pelapor || `USER ID: ${item.id_user}`}
                    </div>

                    {/* URGENSI */}
                    <div className="col-span-2">
                      <span className={`px-2 py-1 text-[9px] font-bold tracking-widest uppercase ${getUrgensiBadge(item.urgensi)}`}>
                        {item.urgensi || 'NORMAL'}
                      </span>
                    </div>

                    {/* STATUS */}
                    <div className="col-span-2">
                      <span className={`px-2 py-1 text-[9px] font-bold tracking-widest uppercase ${getStatusBadge(item.status)}`}>
                        {item.status || 'MASUK'}
                      </span>
                    </div>

                    {/* AKSI */}
                    <div className="col-span-1 text-right">
                      <button 
                        onClick={() => onDetail(item)}
                        className="bg-[#111] text-white px-4 py-2 text-[9px] font-bold tracking-[2px] uppercase hover:bg-[#E65100] transition-colors"
                      >
                        DETAIL
                      </button>
                    </div>

                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* --- KANAN: AKTIVITAS (DARK MODE) --- */}
        <div className="w-[360px] bg-[#111111] border-l-2 border-stone-800 flex flex-col shrink-0 overflow-y-auto">
          <div className="p-8">
            <h3 className="text-[#E65100] text-2xl font-black tracking-widest uppercase mb-1 font-bebas">
              AKTIVITAS
            </h3>
            <p className="text-stone-600 text-[9px] tracking-[3px] font-bold mb-10 uppercase">
              // LOG SISTEM TERKINI
            </p>

            <div className="flex flex-col gap-8">
              {aktivitas && aktivitas.length > 0 ? (
                aktivitas.map((act, i) => (
                  <div key={i} className="relative pl-0 group">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[#E65100] text-[9px] font-bold tracking-[2px] uppercase group-hover:text-white transition-colors">
                        {act.jenis || act.tipe || 'SISTEM'}
                      </span>
                      <span className="text-stone-600 text-[9px] tracking-wider uppercase text-right w-24">
                        {act.waktu || act.created_at || act.tanggal || '-'}
                      </span>
                    </div>
                    <p className="text-stone-300 text-[11px] leading-relaxed mb-2 font-sans">
                      {act.deskripsi || act.keterangan || act.aktivitas || 'Aktivitas terekam dalam sistem.'}
                    </p>
                    <div className="text-stone-600 text-[9px] tracking-widest uppercase border-b border-stone-800 pb-4">
                      OLEH: {act.user || act.nama_user || act.pelaku || 'SISTEM'}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-stone-600 text-[10px] font-bold uppercase tracking-widest border border-stone-800 p-4 text-center">
                  BELUM ADA AKTIVITAS TERKINI.
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
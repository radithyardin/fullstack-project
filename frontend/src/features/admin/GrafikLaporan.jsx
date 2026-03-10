import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

export default function GrafikLaporan({ laporan = [] }) {
  // --- 1. MENGOLAH DATA UNTUK GRAFIK ---
  // Kita hitung jumlah laporan berdasarkan statusnya
  const dataGrafik = [
    { 
      name: 'BARU', 
      jumlah: laporan.filter(l => ['baru', 'masuk'].includes(l.status?.toLowerCase())).length 
    },
    { 
      name: 'DIPROSES', 
      jumlah: laporan.filter(l => ['proses', 'diproses'].includes(l.status?.toLowerCase())).length 
    },
    { 
      name: 'SELESAI', 
      jumlah: laporan.filter(l => l.status?.toLowerCase() === 'selesai').length 
    },
    { 
      name: 'DITOLAK', 
      jumlah: laporan.filter(l => l.status?.toLowerCase() === 'ditolak').length 
    },
  ];

  return (
    <div className="bg-[#111] p-6 border-l-4 border-[#E65100] mb-8 shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-[#E65100] text-xl font-black tracking-widest uppercase font-bebas">
          STATISTIK STATUS LAPORAN
        </h3>
        <span className="text-stone-500 text-[10px] tracking-[2px] font-bold uppercase">
          TOTAL: {laporan.length} DATA
        </span>
      </div>

      {/* --- AREA GRAFIK --- */}
      <div className="h-[250px] w-full font-mono text-[10px] tracking-widest font-bold">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={dataGrafik} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            {/* Garis Latar Belakang */}
            <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
            
            {/* Sumbu X (Bawah) */}
            <XAxis 
              dataKey="name" 
              stroke="#666" 
              tick={{ fill: '#888' }} 
              tickLine={false}
              axisLine={{ stroke: '#333' }}
            />
            
            {/* Sumbu Y (Kiri) */}
            <YAxis 
              stroke="#666" 
              tick={{ fill: '#888' }} 
              tickLine={false}
              axisLine={false}
              allowDecimals={false} // Supaya angkanya tidak koma (0.5, 1.5)
            />
            
            {/* Tooltip (Muncul saat di-hover) */}
            <Tooltip 
              cursor={{ fill: '#1a1a1a' }}
              contentStyle={{ 
                backgroundColor: '#000', 
                borderColor: '#E65100',
                color: '#fff',
                textTransform: 'uppercase'
              }}
              itemStyle={{ color: '#E65100', fontWeight: 'bold' }}
            />
            
            {/* Batang Grafik */}
            <Bar 
              dataKey="jumlah" 
              name="JUMLAH" 
              fill="#E65100" 
              radius={[4, 4, 0, 0]} 
              barSize={40} // Lebar batang
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
// StatsRow.jsx
export default function StatsRow({ stats, loading }) {
  const statList = [
    { label: "TOTAL LAPORAN", value: stats.total, color: "text-white" },
    { label: "BARU MASUK", value: stats.baru, color: "text-[#E65100]" },
    { label: "DIPROSES", value: stats.diproses, color: "text-white" },
    { label: "SELESAI", value: stats.selesai, color: "text-white" },
    { label: "PENGGUNA", value: stats.pengguna, color: "text-white" },
  ];

  return (
    <div className="grid grid-cols-5 w-full bg-[#0a0a0a] border-b border-stone-800">
      {statList.map((stat, idx) => (
        <div
          key={idx}
          className="px-8 py-10 border-r border-stone-800 last:border-0 hover:bg-white/[0.01] transition-colors"
        >
          <div
            className={`text-6xl font-bold leading-none mb-3 tracking-tighter ${stat.color}`}
          >
            {loading ? "..." : stat.value || 0}
          </div>
          <div className="text-[10px] text-stone-500 tracking-[3px] uppercase font-bold whitespace-nowrap">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}

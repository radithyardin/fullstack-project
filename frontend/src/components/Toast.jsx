export default function Toast() {
  return (
    <div className="fixed bottom-7 right-7 z-50 bg-ink border-l-4 border-green p-4 animate-fade-up max-w-xs">
      <p className="text-cream font-mono-custom text-[11px] tracking-wide">
        ✓ LAPORAN TERKIRIM
      </p>
      <p className="text-stone-600 font-mono-custom text-[9px] mt-1 leading-relaxed">
        ID: #L-0043 · Tim Sarpras akan menghubungi Anda dalam 15 menit.
      </p>
    </div>
  );
}

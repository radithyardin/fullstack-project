import Topbar from "../components/Topbar";
import Ticker from "../components/Ticker";
import Footer from "../components/Footer";
import Toast from "../components/Toast";

// Import Pages (Jalur disesuaikan karena file ini ada di src/modules/user/)
import Beranda from "./user/Beranda";
import Tentang from "./user/Tentang";
import Laporan from "./user/Laporan";
import Status from "./user/Status";
import Riwayat from "./user/Riwayat";

export default function UserDashboard({
  user,
  activePage,
  navigate,
  showToast,
  handleLogout,
  toast,
}) {
  // Daftar Halaman User Biasa
  const pages = {
    beranda: Beranda,
    tentang: Tentang,
    laporan: Laporan,
    status: Status,
    riwayat: Riwayat,
  };

  const ActivePage = pages[activePage] || Beranda;

  return (
    <div className="min-h-screen bg-bg font-mono-custom text-ink">
      <Topbar
        activePage={activePage}
        onNavigate={navigate}
        user={user}
        onLogout={handleLogout}
      />
      <Ticker />

      <main>
        <ActivePage onNavigate={navigate} onSubmit={showToast} user={user} />
      </main>

      <Footer onNavigate={navigate} />
      {toast && <Toast />}
    </div>
  );
}

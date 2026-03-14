import { useState, useEffect } from "react";
import Auth from "./Auth";
import AdminDashboard from "./features/AdminDashboard";
import UserDashboard from "./features/UserDashboard"; // Import komponen baru

export default function App() {
  const [user, setUser] = useState(null);
  const [activePage, setActivePage] = useState("beranda");
  const [toast, setToast] = useState(false);

  // 🛠️ CEK SESI LOGIN SAAT HALAMAN DIMUAT
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      if (parsedUser.role === "admin") {
        setActivePage("admin_dashboard");
      }
    }
  }, []);

  const showToast = () => {
    setToast(true);
    setTimeout(() => setToast(false), 4000);
  };

  const navigate = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    setActivePage(userData.role === "admin" ? "admin_dashboard" : "beranda");
  };

  const handleLogout = () => {
    localStorage.removeItem("user"); 
    setUser(null);
    setActivePage("beranda");
  };

  // 1️⃣ JIKA BELUM LOGIN
  if (!user) {
    return <Auth onLoginSuccess={handleLoginSuccess} />;
  }

  // 2️⃣ JIKA LOGIN SEBAGAI ADMIN
  if (user.role === "admin" || activePage === "admin_dashboard") {
    return <AdminDashboard onLogout={handleLogout} user={user} />;
  }

  // 3️⃣ JIKA LOGIN SEBAGAI USER BIASA
  return (
    <UserDashboard
      user={user}
      activePage={activePage}
      navigate={navigate}
      showToast={showToast}
      handleLogout={handleLogout}
      toast={toast}
    />
  );
}

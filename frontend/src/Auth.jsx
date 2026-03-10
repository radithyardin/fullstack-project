import { useState, useEffect } from "react";

export default function Auth({ onLoginSuccess }) {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  // State untuk menentukan apakah lagi di tab Login (true) atau Daftar (false)
  const [isLogin, setIsLogin] = useState(true);

  const [form, setForm] = useState({
    nama: "",
    role: "Guru",
    kelas: "",
    email: "",
    password: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Efek Preloader
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 800);
          return 100;
        }
        return Math.min(oldProgress + Math.floor(Math.random() * 15) + 5, 100);
      });
    }, 150);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // Fungsi saat tombol MASUK atau DAFTAR ditekan
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    // Tentukan URL API berdasarkan tab aktif
    const url = isLogin
      ? "http://localhost/deskflow_new/backend/api/api_login.php"
      : "http://localhost/deskflow_new/backend/api/api_register.php";

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (result.status === "success") {
        if (isLogin) {
          // --- LOGIKA LOGIN SUKSES & ROLE ADMIN ---

          // 1. Simpan data user (termasuk role) ke localStorage agar tidak logout saat di-refresh
          localStorage.setItem("user", JSON.stringify(result.user));

          // 2. Tampilkan notif sapaan beserta role-nya
          const userRole = result.user.role || "User";
          alert(`Selamat Datang, ${result.user.nama} (${userRole})`);

          // 3. Kirim data ke App.jsx untuk diarahkan halamannya (Admin / User biasa)
          if (onLoginSuccess) onLoginSuccess(result.user);
        } else {
          // Kalau daftar sukses
          setSuccessMsg(
            result.message || "Pendaftaran berhasil! Silakan login.",
          );
          // Reset form agar bersih saat pindah ke login
          setForm({
            nama: "",
            role: "Guru",
            kelas: "",
            email: "",
            password: "",
          });
          setIsLogin(true);
        }
      } else {
        // Jika status error (Email/Password salah)
        setErrorMsg(result.message || "Terjadi kesalahan.");
      }
    } catch (error) {
      console.error("Error:", error);
      setErrorMsg("Gagal terhubung ke server. Pastikan XAMPP & CORS aktif!");
    }
  };

  const gridBackground =
    "bg-[#0c0c0c] bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:5rem_5rem]";

  // --- TAMPILAN PRELOADER ---
  if (isLoading) {
    return (
      <div
        className={`h-screen w-full flex flex-col items-center justify-center relative text-white ${gridBackground}`}
      >
        <div className="absolute top-8 left-8 w-6 h-6 border-t border-l border-stone-600 opacity-50"></div>
        <div className="absolute top-8 right-8 w-6 h-6 border-t border-r border-stone-600 opacity-50"></div>
        <div className="absolute bottom-8 left-8 w-6 h-6 border-b border-l border-stone-600 opacity-50"></div>
        <div className="absolute bottom-8 right-8 w-6 h-6 border-b border-r border-stone-600 opacity-50"></div>

        <div className="text-center z-10 animate-pulse">
          <h1 className="font-bebas text-7xl tracking-[0.2em] mb-3">
            DESK<span className="text-[#e65100]">FLOW</span>
          </h1>
          <p className="font-mono text-[9px] tracking-[0.3em] text-stone-500 uppercase mb-8">
            Sistem Laporan Fasilitas Sekolah
          </p>
          <div className="w-64 mx-auto">
            <div className="h-[1px] w-full bg-stone-800 mb-4 relative">
              <div
                className="absolute top-0 left-0 h-full bg-[#e65100] transition-all duration-200"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-stone-400">
              {progress < 10
                ? `00${progress}`
                : progress < 100
                  ? `0${progress}`
                  : progress}
              %
            </p>
          </div>
        </div>
      </div>
    );
  }

  // --- TAMPILAN HALAMAN AUTH ---
  return (
    <div className="h-screen w-full flex text-white font-sans">
      {/* KIRI - Hero Section */}
      <div
        className={`w-[65%] h-full p-16 flex flex-col justify-between border-r-4 border-[#e65100] relative ${gridBackground}`}
      >
        <div className="z-10">
          <p className="font-mono text-[11px] tracking-[0.3em] text-[#e65100] uppercase mb-4">
            SMKN 46 JAKARTA
          </p>
          <h1 className="font-bebas text-[180px] leading-[0.8] tracking-widest text-white mb-8">
            DESK
            <br />
            <span className="text-[#e65100]">FLOW</span>
          </h1>
          <p className="font-mono text-[11px] text-stone-400 leading-loose max-w-md tracking-wider">
            Portal resmi pelaporan kerusakan fasilitas sekolah.
            <br />
            Laporkan masalah langsung kepada tim Sarana & Prasarana.
          </p>
        </div>

        <div className="grid grid-cols-4 gap-8 border-t border-stone-800 pt-8 z-10 w-fit">
          {[
            { num: "47+", label: "Diperbaiki", color: "text-[#e65100]" },
            { num: "1,240", label: "Siswa", color: "text-white" },
            { num: "98%", label: "Tertangani", color: "text-white" },
            { num: "<24H", label: "Respons", color: "text-white" },
          ].map((stat, i) => (
            <div
              key={i}
              className="pr-12 border-r border-stone-800 last:border-0"
            >
              <div className={`font-bebas text-5xl mb-2 ${stat.color}`}>
                {stat.num}
              </div>
              <div className="font-mono text-[9px] tracking-[0.2em] text-stone-600 uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* KANAN - Form Section */}
      <div className="w-[35%] h-full bg-[#0c0c0c] flex flex-col justify-center px-16 relative">
        {/* TAB NAVIGASI MASUK / DAFTAR */}
        <div className="flex border-b border-stone-800 mb-10">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 pb-4 font-mono text-[11px] tracking-[0.3em] transition-colors ${isLogin ? "border-b-2 border-[#e65100] text-white" : "text-stone-600 hover:text-stone-400"}`}
          >
            MASUK
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 pb-4 font-mono text-[11px] tracking-[0.3em] transition-colors ${!isLogin ? "border-b-2 border-[#e65100] text-white" : "text-stone-600 hover:text-stone-400"}`}
          >
            DAFTAR
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Pesan Error / Sukses */}
          {errorMsg && (
            <div className="bg-red-900/30 border border-red-500/50 text-red-400 p-3 text-xs font-mono">
              ⚠️ {errorMsg}
            </div>
          )}
          {successMsg && (
            <div className="bg-green-900/30 border border-green-500/50 text-green-400 p-3 text-xs font-mono">
              ✅ {successMsg}
            </div>
          )}

          {/* INPUT KHUSUS DAFTAR */}
          {!isLogin && (
            <>
              <div>
                <label className="block font-mono text-[10px] tracking-[0.2em] text-stone-400 mb-2 uppercase">
                  Nama Lengkap <span className="text-[#e65100]">*</span>
                </label>
                <input
                  type="text"
                  name="nama"
                  value={form.nama}
                  onChange={handleChange}
                  required={!isLogin}
                  className="w-full bg-[#161616] border border-stone-800 text-stone-300 px-4 py-3 font-mono text-[12px] outline-none focus:border-[#e65100] transition-colors"
                  placeholder="Nama Anda"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.2em] text-stone-400 mb-2 uppercase">
                    Role <span className="text-[#e65100]">*</span>
                  </label>
                  <select
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    className="w-full bg-[#161616] border border-stone-800 text-stone-300 px-4 py-3 font-mono text-[12px] outline-none focus:border-[#e65100] transition-colors cursor-pointer appearance-none"
                  >
                    <option value="Guru">Guru</option>
                    <option value="Siswa">Siswa</option>
                    <option value="Staf">Staf TU</option>
                  </select>
                </div>
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.2em] text-stone-400 mb-2 uppercase">
                    Kelas / Bagian
                  </label>
                  <input
                    type="text"
                    name="kelas"
                    value={form.kelas}
                    onChange={handleChange}
                    className="w-full bg-[#161616] border border-stone-800 text-stone-300 px-4 py-3 font-mono text-[12px] outline-none focus:border-[#e65100] transition-colors"
                    placeholder="XI IPA 2"
                  />
                </div>
              </div>
            </>
          )}

          {/* INPUT EMAIL & PASSWORD */}
          <div>
            <label className="block font-mono text-[10px] tracking-[0.2em] text-stone-400 mb-2 uppercase">
              Email <span className="text-[#e65100]">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full bg-[#161616] border border-stone-800 text-stone-300 px-4 py-3 font-mono text-[12px] outline-none focus:border-[#e65100] transition-colors"
              placeholder="email@sman1jkt.sch.id"
            />
          </div>

          <div>
            <label className="block font-mono text-[10px] tracking-[0.2em] text-stone-400 mb-2 uppercase">
              Password <span className="text-[#e65100]">*</span>
            </label>
            <div className="relative">
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                className="w-full bg-[#161616] border border-stone-800 text-stone-300 px-4 py-3 font-mono text-[12px] outline-none focus:border-[#e65100] transition-colors"
                placeholder="••••••••"
              />
              <span className="absolute right-4 top-3 text-stone-600 text-sm cursor-pointer hover:text-stone-400">
                👁
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#e65100] text-white py-4 mt-2 font-mono text-[11px] font-bold tracking-[0.3em] uppercase hover:bg-[#d84315] transition-colors flex justify-center items-center gap-2"
          >
            {isLogin ? "MASUK" : "DAFTAR"}{" "}
            <span className="text-lg leading-none">→</span>
          </button>

          {!isLogin ? (
            <p className="font-mono text-[9px] text-stone-600 text-center mt-6 tracking-widest">
              Akun akan langsung aktif setelah daftar
            </p>
          ) : (
            <p className="font-mono text-[9px] text-stone-600 text-center mt-6 tracking-widest">
              Gunakan email & password yang sudah terdaftar
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

import { useState } from "react";

export default function Laporan({ user, onNavigate }) {
  const [formData, setFormData] = useState({
    jabatan: "Guru",
    kelas: "",
    lokasi: "",
    fasilitas: "", // ✅ Diperbaiki dari "jenis"
    urgensi: "SEDANG",
    keluhan: "",   // ✅ Diperbaiki dari "deskripsi"
  });

  const [fotos, setFotos] = useState([null, null, null]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // --- FUNGSI BARU: KOMPRESI GAMBAR ---
  // Memperkecil resolusi dan kualitas gambar sebelum dikirim ke backend
  const compressImage = (base64Str) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = base64Str;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const MAX_WIDTH = 800; // Resolusi maksimal
        const MAX_HEIGHT = 600;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        // Output sebagai JPEG dengan kualitas 0.7 (70%)
        resolve(canvas.toDataURL("image/jpeg", 0.7));
      };
    });
  };

  const handleFileChange = (index, e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        // Kompres gambar sebelum disimpan ke state fotos
        const compressedBase64 = await compressImage(reader.result);
        const newFotos = [...fotos];
        newFotos[index] = compressedBase64;
        setFotos(newFotos);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user || !user.id) {
      alert("ERROR: ID User tidak ditemukan. Silakan login ulang.");
      return;
    }

    if (fotos.includes(null)) {
      alert("⚠️ KEAMANAN: Anda wajib mengunggah minimal 3 foto bukti.");
      return;
    }

    setIsSubmitting(true);

    const dataYangDikirim = {
      ...formData,
      id_user: user.id,
      foto1: fotos[0],
      foto2: fotos[1],
      foto3: fotos[2],
    };

    try {
      const response = await fetch(
        "http://localhost/deskflow_new/backend/api/api_tambah_laporan.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(dataYangDikirim),
        },
      );

      const result = await response.json();

      if (result.status === "success") {
        alert(`BERHASIL! Laporan telah diterima.`);
        onNavigate("status");
      } else {
        alert("Gagal: " + result.message);
      }
    } catch (error) {
      console.error("Error Detail:", error);
      alert("Terjadi kesalahan jaringan. Cek koneksi atau ukuran foto.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen bg-[#f4f4f0]">
      {/* KIRI - INFO USER */}
      <div className="p-16 flex flex-col justify-center border-r-4 border-black">
        <h1 className="font-bebas text-8xl leading-none mb-6 text-black">
          UNGGAH
          <br />
          BUKTI
          <br />
          KERUSAKAN.
        </h1>
        <p className="text-sm text-gray-600 max-w-sm mb-8">
          Sistem keamanan diaktifkan. Setiap laporan wajib menyertakan 3 foto
          valid dari lokasi kejadian.
        </p>

        <div className="p-4 border-2 border-orange bg-orange/10 inline-block w-max">
          <span className="text-[10px] uppercase font-bold text-orange tracking-widest">
            PELAPOR AKTIF:
          </span>
          <div className="font-mono text-sm font-bold text-black uppercase">
            {user?.nama || "Unknown"} (ID: {user?.id || "?"})
          </div>
        </div>
      </div>

      {/* KANAN - FORM */}
      <div className="p-16 bg-[#0a0a0a] text-white flex flex-col justify-center overflow-y-auto">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <input
              name="kelas"
              placeholder="Kelas"
              onChange={handleChange}
              required
              className="bg-transparent border border-gray-800 p-4 outline-none focus:border-orange w-full"
            />
            <select
              name="jabatan"
              onChange={handleChange}
              className="bg-[#121212] border border-gray-800 p-4 outline-none w-full"
            >
              <option value="Guru">Guru</option>
              <option value="Siswa">Siswa</option>
            </select>
          </div>

          <input
            name="lokasi"
            placeholder="Lokasi Fasilitas"
            onChange={handleChange}
            required
            className="bg-transparent border border-gray-800 p-4 w-full outline-none focus:border-orange"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              name="fasilitas" // ✅ Diperbaiki dari "jenis"
              placeholder="Nama Barang"
              onChange={handleChange}
              required
              className="bg-transparent border border-gray-800 p-4 w-full outline-none focus:border-orange"
            />
            <select
              name="urgensi"
              onChange={handleChange}
              value={formData.urgensi}
              className="bg-[#121212] border border-gray-800 p-4 w-full outline-none focus:border-orange text-orange font-bold"
            >
              <option value="NORMAL">URGENSI: NORMAL</option>
              <option value="SEDANG">URGENSI: SEDANG</option>
              <option value="TINGGI">URGENSI: TINGGI</option>
              <option value="DARURAT">URGENSI: DARURAT</option>
            </select>
          </div>

          <textarea
            name="keluhan" // ✅ Diperbaiki dari "deskripsi"
            placeholder="Detail kerusakan..."
            onChange={handleChange}
            required
            className="bg-transparent border border-gray-800 p-4 w-full h-24 outline-none focus:border-orange"
          />

          {/* FOTO SECTION */}
          <div className="space-y-3">
            <label className="text-[10px] text-orange tracking-widest font-bold uppercase block">
              Bukti Foto (Wajib 3):
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="relative border-2 border-dashed border-gray-800 h-28 bg-[#121212] flex items-center justify-center group hover:border-orange transition-all overflow-hidden"
                >
                  {fotos[i] ? (
                    <>
                      <img
                        src={fotos[i]}
                        className="w-full h-full object-cover"
                        alt="preview"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          let n = [...fotos];
                          n[i] = null;
                          setFotos(n);
                        }}
                        className="absolute top-1 right-1 bg-red-600 text-white text-[8px] px-1 font-bold"
                      >
                        HAPUS
                      </button>
                    </>
                  ) : (
                    <div className="flex flex-col items-center">
                      <span className="text-2xl text-gray-700 group-hover:text-orange">
                        +
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(i, e)}
                        className="opacity-0 absolute inset-0 cursor-pointer z-10"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-white text-black py-4 font-bold hover:bg-orange hover:text-white transition-all uppercase tracking-widest disabled:bg-gray-600"
          >
            {isSubmitting ? "SEDANG MENGIRIM..." : "◼ KIRIM LAPORAN SEKARANG"}
          </button>
        </form>
      </div>
    </div>
  );
}
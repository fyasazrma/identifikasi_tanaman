"use client";

import Image from "next/image";
import { useState } from "react";
import {
  LayoutDashboard,
  ScanSearch,
  Bug,
  History,
  Sprout,
  Newspaper,
  Camera,
  ShieldCheck,
  Heart,
  Search,
  Upload,
  Eye,
  Leaf,
  ArrowRight,

  Sun,
  Droplets,
  FlaskConical,
  Lightbulb,
  AlertTriangle,
  CheckCircle,
  Share2,
  Bookmark,
  RotateCcw,
} from "lucide-react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Area,
  AreaChart,
} from "recharts";

const chartData = [
  { day: "1 Jun", jumlah: 5 },
  { day: "2 Jun", jumlah: 9 },
  { day: "3 Jun", jumlah: 12 },
  { day: "4 Jun", jumlah: 10 },
  { day: "5 Jun", jumlah: 16 },
  { day: "6 Jun", jumlah: 12 },
  { day: "7 Jun", jumlah: 6 },
];

const menu = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "identifikasi", label: "Identifikasi", icon: ScanSearch },
  { id: "hama", label: "Hama & Penyakit", icon: Bug },
  { id: "riwayat", label: "Riwayat", icon: History },
  { id: "tanaman", label: "Tanaman Saya", icon: Sprout },
  { id: "artikel", label: "Artikel", icon: Newspaper },
];

const plants = [
  {
    name: "Cabai Rawit",
    type: "Tanaman Sayur",
    status: "Sehat",
    acc: "97%",
    img: "/cabai.jpg"
  },
  {
    name: "Tomat",
    type: "Tanaman Buah",
    status: "Hama",
    acc: "95%",
    img: "/tomat.jpg"
  },
  {
    name: "Monstera",
    type: "Tanaman Hias",
    status: "Sehat",
    acc: "98%",
    img: "/monstera.jpg"
  },
  {
    name: "Mangga",
    type: "Tanaman Buah",
    status: "Sehat",
    acc: "96%",
    img: "/mangga.jpg"
  },
  {
    name: "Mentimun",
    type: "Tanaman Sayur",
    status: "Hama",
    acc: "93%",
    img: "/mentimun.jpg"
  }
];

export default function DashboardPage() {
  const [active, setActive] = useState("dashboard");

  return (
    <main className="dash-wrap">
      <aside className="dash-sidebar">
        <div className="dash-logo">
          <Image src="/logo.png" alt="PlantAI" width={150} height={50} />
        </div>

        <nav>
          {menu.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActive(item.id)}
                className={active === item.id ? "side-link active" : "side-link"}
              >
                <Icon size={20} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>

      <section className="dash-main">
        {active === "dashboard" && <DashboardHome setActive={setActive} />}
        {active === "identifikasi" && <Identifikasi />}
        {active === "hama" && <HamaPenyakit />}
        {active === "riwayat" && <Riwayat />}
        {active === "tanaman" && <TanamanSaya />}
        {active === "artikel" && <Artikel />}
      </section>
    </main>
  );
}

function Header({ title, desc }) {
  return (
    <header className="dash-header">
      <div>
        <h1>{title}</h1>
        <p>{desc}</p>
      </div>
    </header>
  );
}

function DashboardHome({ setActive }) {
  return (
    <>
      <Header title="Dashboard" desc="Selamat datang di sistem identifikasi tanaman berbasis AI." />

      <div className="stat-grid">
        <Stat icon={<Sprout />} number="28" label="Total Identifikasi" />
        <Stat icon={<ShieldCheck />} number="15" label="Tanaman Sehat" />
        <Stat icon={<Bug />} number="7" label="Terkena Hama" danger />
        <Stat icon={<Heart />} number="6" label="Tanaman Favorit" purple />
      </div>

      <div className="dash-two">
        <div className="card">
          <h3>Quick Action</h3>
          <div className="quick-grid">
  <Quick
    title="Identifikasi Tanaman"
    text="Upload foto tanaman untuk diidentifikasi"
    icon={<Camera size={32} />}
    onClick={() => setActive("identifikasi")}
    type="green"
  />

  <Quick
    title="Scan Hama"
    text="Deteksi hama atau penyakit pada tanaman"
    icon={<Bug size={32} />}
    onClick={() => setActive("hama")}
    type="blue"
  />

  <Quick
    title="Baca Artikel"
    text="Dapatkan tips dan informasi terbaru"
    icon={<Newspaper size={32} />}
    onClick={() => setActive("artikel")}
    type="purple"
  />
</div>
        </div>

        <div className="card">
          <h3>Statistik Identifikasi</h3>
          <div className="chart-box">
  <ResponsiveContainer width="100%" height={260}>
    <AreaChart data={chartData}>
      <defs>
        <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#07883f" stopOpacity={0.28} />
          <stop offset="95%" stopColor="#07883f" stopOpacity={0.02} />
        </linearGradient>
      </defs>

      <CartesianGrid stroke="#e5eee8" vertical={false} />

      <XAxis
        dataKey="day"
        tick={{ fill: "#66776d", fontSize: 12 }}
        axisLine={false}
        tickLine={false}
      />

      <YAxis
        tick={{ fill: "#66776d", fontSize: 12 }}
        axisLine={false}
        tickLine={false}
      />

      <Tooltip />

      <Area
        type="monotone"
        dataKey="jumlah"
        stroke="#07883f"
        strokeWidth={3}
        fill="url(#greenGradient)"
        dot={{
          r: 5,
          fill: "#07883f",
          stroke: "#ffffff",
          strokeWidth: 2,
        }}
        activeDot={{
          r: 7,
          fill: "#07883f",
        }}
      />
    </AreaChart>
  </ResponsiveContainer>

  <p className="chart-label">
    <span></span> Jumlah Identifikasi
  </p>
</div>
        </div>
      </div>

      <PlantCards title="Riwayat Terbaru" />
    </>
  );
}

function Stat({ icon, number, label, danger, purple }) {
  return (
    <div className="card stat-card">
      <div className={danger ? "stat-icon danger" : purple ? "stat-icon purple" : "stat-icon"}>
        {icon}
      </div>
      <div>
        <h2>{number}</h2>
        <p>{label}</p>
      </div>
    </div>
  );
}

function Quick({ title, text, icon, onClick, type }) {
  return (
    <div className={`quick ${type}`}>
      <div className="quick-icon">{icon}</div>

      <h4>{title}</h4>
      <p>{text}</p>

      <button onClick={onClick}>
        Mulai
        <ArrowRight size={16} />
      </button>
    </div>
  );
}


function Identifikasi() {
  const [preview, setPreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
    setResult(null);
  };

  const handleIdentify = async () => {
  if (!selectedFile) return;

  setLoading(true);
  setResult(null);

  try {
    const formData = new FormData();
    formData.append("image", selectedFile);

    const response = await fetch("/api/identify", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Identifikasi gagal");
      return;
    }

    setResult(data.result);
  } catch (error) {
    alert("Gagal menghubungkan ke server");
  } finally {
    setLoading(false);
  }
};

  return (
    <>
      <Header
        title="Identifikasi Tanaman"
        desc="Upload foto tanaman untuk mendapatkan informasi lengkap"
      />

      <div className="identify-wrapper">
        <div className="upload-area">
          <div className="upload-inner">
            <Camera size={48} />

            <h3>Upload foto tanaman</h3>
            <p>atau drag and drop di sini</p>

            <label className="upload-btn">
              Pilih Gambar
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                hidden
              />
            </label>

            <small>Format: JPG, PNG, WebP. Maks. 10MB</small>
          </div>
        </div>

        <div className="preview-panel">
          <h3>Preview Gambar</h3>

          <div className="preview-image">
            {preview ? (
              <img src={preview} alt="Preview" className="preview-img" />
            ) : (
              <div className="empty-preview">Belum ada gambar</div>
            )}
          </div>

          <div className="photo-tips">
            <b>Tips mendapatkan hasil terbaik:</b>
            <ul>
              <li>Pastikan foto jelas dan tidak buram</li>
              <li>Ambil gambar pada pencahayaan yang cukup</li>
              <li>Fokus pada daun, bunga, atau buah</li>
            </ul>
          </div>
        </div>
      </div>

      <button
  className="identify-btn"
  disabled={!selectedFile || loading}
  onClick={handleIdentify}
>
  {loading ? "Menganalisis..." : "Identifikasi Sekarang"}
</button>

{loading && (
  <div className="loading-card">
    <div className="loader"></div>
    <h3>AI sedang menganalisis gambar...</h3>
    <p>Mohon tunggu sebentar, sistem sedang membaca tanaman.</p>
  </div>
)}

      {result && (
  <div className="identify-result-layout">
    <div className="result-overview">
      <div className="result-image">
        {preview && <img src={preview} alt="Hasil Tanaman" />}
      </div>

      <div className="result-main-info">
        <span className="result-label">Hasil Identifikasi</span>

        <div className="result-info-row">
          <div>
            <small>Nama Tanaman</small>
            <h2>{result.name}</h2>
            <p>{result.scientific}</p>
          </div>

          <div>
            <small>Jenis Tanaman</small>
            <h3>{result.type}</h3>
          </div>

          <div>
            <small>Status Tanaman</small>
            <span
  className={
    result.status === "Sehat"
      ? "status-pill safe"
      : "status-pill danger"
  }
>
  {result.status === "Sehat" ? (
    <>
      <CheckCircle size={16} />
      Sehat
    </>
  ) : (
    <>
      <AlertTriangle size={16} />
      Terdeteksi Hama
    </>
  )}
</span>
          </div>

          <div>
            <small>Tingkat Akurasi</small>
            <h2 className="accuracy-text">{result.accuracy}</h2>
            <p>Akurasi AI</p>
          </div>
        </div>

        <div className="plant-description">
          <h4>Deskripsi Tanaman</h4>
          <p>
            {result.condition ||
              "Tanaman berhasil diidentifikasi berdasarkan gambar yang diunggah."}
          </p>
        </div>
      </div>
    </div>

    <div className="result-detail-grid">
      <div className="result-detail-card care">
  <h3>
    <Leaf size={18} />
    Cara Merawat
  </h3>

  <div className="care-item">
    <div className="care-icon yellow">
      <Sun size={22} />
    </div>

    <div>
      <h4>Cahaya</h4>
      <p>{result.care?.[0]}</p>
    </div>
  </div>

  <div className="care-item">
    <div className="care-icon blue">
      <Droplets size={22} />
    </div>

    <div>
      <h4>Penyiraman</h4>
      <p>{result.care?.[1]}</p>
    </div>
  </div>

  <div className="care-item">
    <div className="care-icon green">
      <Sprout size={22} />
    </div>

    <div>
      <h4>Media Tanam</h4>
      <p>{result.care?.[2]}</p>
    </div>
  </div>

  <div className="care-item">
    <div className="care-icon emerald">
      <FlaskConical size={22} />
    </div>

    <div>
      <h4>Pemupukan</h4>
      <p>{result.care?.[3]}</p>
    </div>
  </div>
</div>

      <div className="result-detail-card pest">
        <h3>Hama / Penyakit Terdeteksi</h3>

        <h4>{result.pest || "Tidak terdeteksi hama serius"}</h4>

        <p className="symptom-title">Gejala</p>
        <p>{result.symptoms || "Tidak ada gejala khusus yang terlihat."}</p>

        <div className="risk-box">
          <span>Tingkat Risiko</span>
          <b>
            {result.status === "Sehat" ? "Rendah" : "Tinggi"}
          </b>
        </div>
      </div>

      <div className="result-detail-card solution">
        <h3>Solusi Penanganan</h3>
        <p>{result.solution}</p>

        <h4>Catatan</h4>
        <p>{result.note || "Pantau kondisi tanaman secara rutin."}</p>
      </div>

      <div className="result-detail-card tips-ai">
        <h3>Tips AI</h3>
        <ul>
          <li>Periksa tanaman setiap 2–3 hari sekali.</li>
          <li>Pisahkan tanaman yang terserang hama.</li>
          <li>Jaga kelembapan tanah tetap stabil.</li>
          <li>Lakukan penanganan lebih intensif jika gejala memburuk.</li>
        </ul>
      </div>
    </div>

    <div className="result-action-row">
      <button className="btn-outline">
  <RotateCcw size={18} />
  Identifikasi Lagi
</button>

<button className="btn-outline">
  <Bookmark size={18} />
  Simpan ke Tanaman Saya
</button>

<button className="btn-green">
  <Share2 size={18} />
  Bagikan Hasil
</button>
    </div>
  </div>
)}
    </>
  );
}

function HamaPenyakit() {
  const diseases = [
    {
      name: "Kutu Daun",
      level: "Risiko Tinggi",
      desc: "Daun menguning, keriting, dan terdapat serangga kecil di bawah daun.",
      solution: "Semprot neem oil atau air sabun ringan secara berkala.",
    },
    {
      name: "Jamur Daun",
      level: "Risiko Sedang",
      desc: "Muncul bercak coklat atau hitam pada permukaan daun.",
      solution: "Pangkas daun terinfeksi dan kurangi kelembapan.",
    },
    {
      name: "Ulat Daun",
      level: "Risiko Sedang",
      desc: "Daun berlubang dan terdapat bekas gigitan pada tanaman.",
      solution: "Ambil ulat manual atau gunakan pestisida organik.",
    },
    {
      name: "Busuk Akar",
      level: "Risiko Tinggi",
      desc: "Tanaman layu, akar menghitam, dan media terlalu basah.",
      solution: "Kurangi penyiraman dan ganti media tanam.",
    },
  ];

  return (
    <>
      <Header
        title="Hama & Penyakit"
        desc="Kenali jenis hama, gejala, dan solusi penanganannya."
      />

      <div className="disease-list">
        {diseases.map((item) => (
          <div className="disease-item" key={item.name}>
            <div className="disease-icon">
              <Bug size={34} />
            </div>

            <div className="disease-content">
              <div className="disease-top">
                <h3>{item.name}</h3>
                <span>{item.level}</span>
              </div>

              <p>{item.desc}</p>

              <div className="solution-box">
                <b>Solusi:</b> {item.solution}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function Riwayat() {
  return (
    <>
      <Header
        title="Riwayat Identifikasi"
        desc="Lihat daftar hasil identifikasi tanaman yang pernah dilakukan."
      />

      <div className="history-card">
        <div className="history-top">
          <div className="history-search">
            <Search size={18} />
            <span>Cari tanaman...</span>
          </div>

          <button>Export Data</button>
        </div>

        <div className="history-table">
          <table>
            <thead>
              <tr>
                <th>No</th>
                <th>Tanaman</th>
                <th>Jenis</th>
                <th>Status</th>
                <th>Akurasi</th>
                <th>Tanggal</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {plants.map((p, index) => (
                <tr key={p.name}>
                  <td>{index + 1}</td>

                  <td>
                    <div className="history-plant">
                      <div className="history-img">
                        <Leaf size={22} />
                      </div>
                      <b>{p.name}</b>
                    </div>
                  </td>

                  <td>{p.type}</td>

                  <td>
                    <span
                      className={
                        p.status === "Hama"
                          ? "plant-status danger"
                          : "plant-status safe"
                      }
                    >
                      {p.status}
                    </span>
                  </td>

                  <td>
                    <b className="accuracy-text">{p.acc}</b>
                  </td>

                  <td>11 Juni 2026</td>

                  <td>
                    <button className="detail-btn">
                      <Eye size={17} />
                      Detail
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function TanamanSaya() {
  return (
    <>
      <Header
        title="Tanaman Saya"
        desc="Koleksi tanaman yang sudah berhasil diidentifikasi."
      />

      <div className="my-plant-header">
        <div>
          <h3>Koleksi Tanaman</h3>
          <p>Total 5 tanaman tersimpan</p>
        </div>

        <button>+ Tambah Tanaman</button>
      </div>

      <div className="my-plant-grid">
        {plants.map((p) => (
          <div className="my-plant-card" key={p.name}>
            <div className="my-plant-img">
  <Image
    src={p.img}
    alt={p.name}
    width={300}
    height={200}
    className="my-plant-photo"
  />
</div>

            <div className="my-plant-body">
              <span
                className={
                  p.status === "Hama"
                    ? "plant-status danger"
                    : "plant-status safe"
                }
              >
                {p.status}
              </span>

              <h3>{p.name}</h3>
              <p>{p.type}</p>

              <div className="plant-meta">
                <span>Akurasi</span>
                <b>{p.acc}</b>
              </div>

              <button>Lihat Detail</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function Artikel() {
  const [keyword, setKeyword] = useState("");
  const [articles, setArticles] = useState([]);
  const [loadingArticles, setLoadingArticles] = useState(false);

  const categories = [
    "Hama Tomat",
    "Perawatan Cabai",
    "Penyakit Daun",
    "Pupuk Tanaman",
    "Perawatan Monstera",
    "Hama Mentimun",
  ];

  const popularArticles = [
    {
      title: "Cara Mengatasi Hama Tomat",
      category: "Hama",
      image: "/tomat.jpg",
    },
    {
      title: "Panduan Merawat Cabai Rawit",
      category: "Perawatan",
      image: "/cabai.jpg",
    },
    {
      title: "Penyakit Daun Monstera",
      category: "Penyakit",
      image: "/monstera.jpg",
    },
    {
      title: "Cara Merawat Mangga",
      category: "Perawatan",
      image: "/mangga.jpg",
    },
  ];

  const getArticles = async (customKeyword) => {
    const searchKeyword = customKeyword || keyword;

    if (!searchKeyword.trim()) {
      alert("Masukkan kata kunci artikel dulu");
      return;
    }

    setLoadingArticles(true);

    try {
      const response = await fetch(
        `/api/articles?q=${encodeURIComponent(searchKeyword)}`
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        alert(data.message || "Gagal membuat artikel");
        return;
      }

      setArticles(data.articles);
    } catch (error) {
      alert("Gagal menghubungkan ke server artikel");
    } finally {
      setLoadingArticles(false);
    }
  };

  return (
    <>
      <Header
        title="Artikel"
        desc="Buat artikel edukasi otomatis menggunakan AI sesuai topik tanaman."
      />

      <div className="article-search-box">
        <input
          type="text"
          placeholder="Contoh: hama tomat, perawatan cabai, penyakit daun..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />

        <button onClick={() => getArticles()}>
          {loadingArticles ? "Membuat..." : "Buat Artikel AI"}
        </button>
      </div>

      <div className="article-categories">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => {
              setKeyword(item);
              getArticles(item);
            }}
          >
            {item}
          </button>
        ))}
      </div>

      {articles.length === 0 && (
        <>
          <h2 className="article-section-title">Artikel Populer</h2>

          <div className="popular-grid">
            {popularArticles.map((item, index) => (
              <div className="popular-card" key={index}>
                <img src={item.image} alt={item.title} />

                <div className="popular-body">
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {articles.length > 0 && (
        <div className="article-page-grid">
          {articles.map((item, index) => (
            <div className="article-new-card" key={index}>
              <div className="article-cover">
                <Newspaper size={48} />
              </div>

              <div className="article-body">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>

                <div className="article-tips">
                  <b>Tips:</b>
                  <p>{item.tips}</p>
                </div>

                <div className="article-footer">
                  <small>{item.date}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

function PlantCards({ title }) {
  return (
    <div className="card section-card">
      <div className="section-head">
        <h3>{title}</h3>
        <span>Lihat Semua</span>
      </div>

      <div className="plant-card-grid">
        {plants.map((p) => (
          <div className="plant-card" key={p.name}>
            <div className="plant-photo">
  <Image
    src={p.img}
    alt={p.name}
    width={300}
    height={200}
    className="plant-photo-img"
  />
</div>
            <span className={p.status === "Hama" ? "badge-red" : "badge-green"}>{p.status}</span>
            <h4>{p.name}</h4>
            <p>{p.type}</p>
            <small>Akurasi: {p.acc}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
import Image from "next/image";
import Link from "next/link";
import {
  ScanSearch,
  Bug,
  Leaf,
  ClipboardList,
  Sparkles,
  Play,
  Sun,
  Sprout,
  Users,
  ShieldCheck,
  Star
} from "lucide-react";

export default function Home() {
  return (
    <main className="landing-page">
      <nav className="navbar">
        <Link href="/" className="brand">
          <Image src="/logo.png" alt="" width={190} height={60} />
        </Link>

        <div className="nav-menu">
          <a href="#" className="active">Beranda</a>
          <a href="#fitur">Fitur</a>
          <a href="#cara-kerja">Cara Kerja</a>
          <a href="#artikel">Artikel</a>
          <a href="#tentang">Tentang</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-text">
          <div className="badge">
            <Sparkles size={17} />
            <span>AI Plant Care Assistant</span>
          </div>

          <h1>
            Identifikasi Tanaman
            <br />
            dan Deteksi Hama
            <br />
            dengan <span>AI</span>
          </h1>

          <p>
            Upload foto tanaman Anda, AI kami akan mengenali jenis tanaman,
            mendeteksi hama atau penyakit, serta memberikan panduan perawatan
            terbaik.
          </p>

          <div className="hero-buttons">
            <Link href="/dashboard" className="btn-primary">
              <Leaf size={19} />
              Mulai Identifikasi
            </Link>

            <a href="#fitur" className="btn-secondary">
              <Play size={18} />
              Pelajari Lebih Lanjut
            </a>
          </div>
        </div>

        <div className="hero-image">
  <Image
  src="/plant.png"
  alt="Plant"
  width={0}
  height={0}
  sizes="100vw"
  className="plant-img"
  priority
/>
</div>
      </section>

      <section className="features" id="fitur">
        <div className="section-title">
          <h2>Fitur Unggulan</h2>
          <p>Semua yang Anda butuhkan untuk merawat tanaman dengan lebih mudah</p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <ScanSearch size={36} />
            </div>
            <div>
              <h3>Identifikasi Tanaman</h3>
              <p>AI mengenali berbagai jenis tanaman dengan akurasi tinggi hanya dari foto.</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <Bug size={36} />
            </div>
            <div>
              <h3>Deteksi Hama & Penyakit</h3>
              <p>Mendeteksi hama dan penyakit pada tanaman beserta tingkat risikonya.</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <Leaf size={36} />
            </div>
            <div>
              <h3>Panduan Perawatan</h3>
              <p>Dapatkan panduan perawatan lengkap sesuai jenis tanaman Anda.</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <ClipboardList size={36} />
            </div>
            <div>
              <h3>Riwayat Identifikasi</h3>
              <p>Simpan dan lihat kembali semua hasil identifikasi tanaman Anda.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="stat-item">
          <Sprout size={42} />
          <div>
            <h3>50.000+</h3>
            <p>Tanaman Teridentifikasi</p>
          </div>
        </div>

        <div className="stat-item">
          <Users size={42} />
          <div>
            <h3>10.000+</h3>
            <p>Pengguna Aktif</p>
          </div>
        </div>

        <div className="stat-item">
          <ShieldCheck size={42} />
          <div>
            <h3>98%</h3>
            <p>Akurasi AI</p>
          </div>
        </div>

        <div className="stat-item">
          <Star size={42} />
          <div>
            <h3>4.9/5</h3>
            <p>Rating Pengguna</p>
          </div>
        </div>
      </section>
    </main>
  );
}
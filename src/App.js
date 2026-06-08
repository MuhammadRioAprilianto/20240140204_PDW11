import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

// 1. Import Aset (Pastikan gambar ada di src/assets/images/)
// Jika belum ada gambarnya, aplikasi tetap jalan tapi gambar kosong
import logoIpm from './assets/images/logo-ipm.png'; 

function App() {
  const theme = {
    yellow: '#FFCC00',
    green: '#006400',
    red: '#CC0000',
    light: '#F8F9FA',
    dark: '#333333'
  };

  const sectionHeadingStyle = {
    fontSize: '48px',
    fontWeight: '700',
    color: theme.green,
    borderLeft: `10px solid ${theme.red}`,
    paddingLeft: '20px',
    marginBottom: '40px',
    textTransform: 'uppercase',
    fontFamily: 'Poppins'
  };

  return (
    <div style={{ fontFamily: 'Lato, sans-serif', backgroundColor: '#fff' }}>
      
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg sticky-top shadow-sm" style={{ backgroundColor: theme.green }}>
        <div className="container">
          <a className="navbar-brand d-flex align-items-center text-white fw-bold" href="#home">
            <img src={logoIpm} alt="IPM" width="40" className="me-2" />
            IPM ONLINE
          </a>
          <div className="collapse navbar-collapse justify-content-end">
            <ul className="navbar-nav">
              <li className="nav-item"><a className="nav-link text-white px-3" href="#sejarah">Sejarah</a></li>
              <li className="nav-item"><a className="nav-link text-white px-3" href="#visi">Visi Misi</a></li>
              <li className="nav-item"><a className="nav-link text-white px-3" href="#struktur">Struktur</a></li>
              <li className="nav-item"><a className="nav-link text-white px-3" href="#galeri">Galeri</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* HERO SECTION (Mirip Slide Judul) */}
      <header id="home" className="d-flex align-items-center" style={{ minHeight: '90vh', backgroundColor: theme.yellow, position: 'relative', overflow: 'hidden' }}>
        {/* Dekorasi Abstrak */}
        <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '400px', height: '400px', borderRadius: '50%', background: 'rgba(0,100,0,0.1)' }}></div>
        
        <div className="container position-relative">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <h1 style={{ fontSize: '72px', fontWeight: '700', color: theme.red, lineHeight: '1.1', fontFamily: 'Poppins' }}>
                IKATAN PELAJAR <br /> MUHAMMADIYAH
              </h1>
              <p className="lead mt-4 mb-5" style={{ fontSize: '24px', color: theme.green, fontWeight: '500' }}>
                "Nuansa Baru, Semangat Baru: Mewujudkan Pelajar Berkemajuan di Era Digital."
              </p>
              <button className="btn btn-lg px-5 py-3 shadow" style={{ backgroundColor: theme.red, color: '#fff', borderRadius: '0', fontWeight: '700', border: 'none' }}>
                GABUNG SEKARANG
              </button>
            </div>
            <div className="col-lg-5 text-center d-none d-lg-block">
              <img src={logoIpm} alt="Logo Besar" style={{ width: '80%', filter: 'drop-shadow(10px 10px 20px rgba(0,0,0,0.2))' }} />
            </div>
          </div>
        </div>
      </header>

      {/* SEJARAH (Layout Dua Kolom) */}
      <section id="sejarah" className="py-5" style={{ backgroundColor: theme.light }}>
        <div className="container py-5">
          <h2 style={sectionHeadingStyle}>Sejarah Singkat</h2>
          <div className="row g-5 align-items-center">
            <div className="col-md-6">
              <div style={{ padding: '40px', backgroundColor: '#fff', borderBottom: `8px solid ${theme.green}`, boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                <h3 style={{ color: theme.red, fontWeight: '700' }}>18 Juli 1961</h3>
                <p style={{ fontSize: '18px', lineHeight: '1.8' }}>
                  IPM resmi berdiri di Surakarta. Kelahirannya merupakan kebutuhan strategis Muhammadiyah untuk membina kader di kalangan pelajar yang saat itu mulai terpengaruh dinamika politik bangsa.
                </p>
              </div>
            </div>
            <div className="col-md-6">
              <p className="fs-5">
                Melewati berbagai fase, mulai dari perubahan nama menjadi IRM (Ikatan Remaja Muhammadiyah) pada 1992 hingga kembali menjadi IPM pada 2008, organisasi ini tetap teguh menjadi wadah kreativitas dan dakwah pelajar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VISI MISI (Layout Tiles) */}
      <section id="visi" className="py-5">
        <div className="container py-5 text-center">
          <h2 style={{ ...sectionHeadingStyle, borderLeft: 'none', paddingLeft: '0', textAlign: 'center' }}>Visi & Misi</h2>
          <div className="row g-4 mt-4">
            {['Intelektual', 'Religius', 'Terampil'].map((item, index) => (
              <div className="col-md-4" key={index}>
                <div className="h-100 p-5 shadow-sm" style={{ border: `1px solid #eee`, backgroundColor: index === 1 ? theme.yellow : '#fff' }}>
                  <div className="mb-4" style={{ fontSize: '40px', color: theme.red }}>
                    <i className={index === 0 ? "fas fa-brain" : index === 1 ? "fas fa-mosque" : "fas fa-tools"}></i>
                  </div>
                  <h4 className="fw-bold">{item}</h4>
                  <p>Membentuk karakter pelajar yang unggul dalam {item.toLowerCase()} demi masa depan bangsa.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALERI (Layout Grid Konsultan) */}
      <section id="galeri" className="py-5" style={{ backgroundColor: theme.green, color: '#fff' }}>
        <div className="container py-5">
          <h2 style={{ ...sectionHeadingStyle, color: theme.yellow, borderLeftColor: theme.yellow }}>Galeri Kegiatan</h2>
          <div className="row g-3">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div className="col-md-4 col-6" key={i}>
                <div style={{ height: '250px', backgroundColor: 'rgba(255,255,255,0.1)', border: '2px solid rgba(255,255,255,0.2)', overflow: 'hidden' }}>
                  <div className="d-flex align-items-center justify-content-center h-100 text-white-50">
                    Image Placeholder {i}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-4 text-center" style={{ backgroundColor: '#1a1a1a', color: '#888' }}>
        <div className="container">
          <p className="mb-0">© 2024 Ikatan Pelajar Muhammadiyah. Didesain untuk Kader Berkemajuan.</p>
        </div>
      </footer>

    </div>
  );
}

export default App;
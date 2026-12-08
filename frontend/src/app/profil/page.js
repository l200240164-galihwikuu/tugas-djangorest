
import { getProfilSekolah } from "@/services/sekolahService";
import { getMediaUrl } from "@/services/akademikService";
import VisiMisiCards from "@/components/VisiMisiCards";

const statCards = [
  {
    label: "Tahun Berdiri",
    value: "1980",
    icon: "bi bi-calendar-fill",
  },
  {
    label: "Akreditasi",
    value: "A",
    icon: "bi bi-star-fill",
  },
  {
    label: "Jumlah Siswa",
    value: "500+",
    icon: "bi bi-people-fill",
  },
  {
    label: "Ekstrakurikuler",
    value: "12",
    icon: "bi bi-trophy-fill",
  },
];

export default async function ProfilPage() {
  const sekolah = await getProfilSekolah();

  if (!sekolah) {
    return (
      <section className="container profile-error">
        <div className="error-card">
          <div className="error-icon">
            <i className="bi bi-info-circle-fill"></i>
          </div>
          <h1>Profil Sekolah</h1>
          <p>Data profil sekolah belum dapat ditampilkan.</p>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* HERO */}
      <section className="profile-hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <span className="profile-label">Tentang Sekolah</span>
            <h1>Profil Sekolah</h1>
            <p>
              Mengenal lebih dekat {sekolah.nama_sekolah}
            </p>
          </div>
        </div>
      </section>

      <section className="profile-section">
        <div className="container">

          {/* TENTANG SEKOLAH */}
          <div className="profile-intro">
            <div className="section-header">
              <span className="section-label">Tentang Sekolah</span>
              <h2>Sejarah Singkat</h2>
            </div>
            <p className="lead">
              {sekolah.tentang_sekolah || "Deskripsi sekolah belum tersedia."}
            </p>
          </div>

          {/* SEJARAH - TIMELINE */}
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3>Perjalanan Kami</h3>
                <p>
                  {sekolah.sejarah || "Informasi sejarah belum tersedia."}
                </p>
              </div>
            </div>
          </div>

          {/* VISI & MISI */}
          <VisiMisiCards
            visi={sekolah.visi || "Informasi visi belum tersedia."}
            misi={sekolah.misi || "Informasi misi belum tersedia."}
          />

          {/* KONTAK */}
          <div className="school-contact">
            <div className="section-header">
              <span className="section-label">Kontak Kami</span>
              <h2>Hubungi Sekolah</h2>
            </div>

            <div className="contact-grid">
              <div className="contact-card">
                <div className="contact-icon">
                  <i className="bi bi-envelope-fill"></i>
                </div>
                <span>Email</span>
                <p>{sekolah.email || "-"}</p>
              </div>

              <div className="contact-card">
                <div className="contact-icon">
                  <i className="bi bi-telephone-fill"></i>
                </div>
                <span>Nomor Telepon</span>
                <p>{sekolah.nomor_telepon || "-"}</p>
              </div>

              <div className="contact-card">
                <div className="contact-icon">
                  <i className="bi bi-geo-alt-fill"></i>
                </div>
                <span>Alamat</span>
                <p>{sekolah.alamat || "-"}</p>
              </div>
            </div>

            {sekolah.google_maps_url && (
              <>
                <div className="maps-wrapper">
                  <div className="maps-embed">
                    <iframe
                      src={`https://maps.google.com/maps?q=${encodeURIComponent(
                        sekolah.alamat
                      )}&output=embed`}
                      width="100%"
                      height="400"
                      style={{ border: 0 }}
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`Lokasi ${sekolah.nama_sekolah}`}
                    />
                  </div>
                  <a
                    href={sekolah.google_maps_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="maps-link"
                  >
                    <span>Lihat di Google Maps</span>
                    <i className="bi bi-box-arrow-up-right"></i>
                  </a>
                </div>
              </>
            )}
          </div>

        </div>
      </section>
    </>
  );
}

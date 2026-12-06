
import { getProfilSekolah } from "@/services/sekolahService";
import { getMediaUrl } from "@/services/akademikService";

export default async function ProfilPage() {
  const sekolah = await getProfilSekolah();

  if (!sekolah) {
    return (
      <section className="container profile-error">
        <h1>Profil Sekolah</h1>
        <p>Data profil sekolah belum dapat ditampilkan.</p>
      </section>
    );
  }

  return (
    <>
      <section className="profile-hero">
        <div className="container">
          <span className="profile-label">TENTANG KAMI</span>
          <h1>Profil Sekolah</h1>
          <p>Mengenal lebih dekat {sekolah.nama_sekolah}</p>
        </div>
      </section>

      <section className="profile-section">
        <div className="container">

          <div className="profile-intro">
            <h2>TENTANG SEKOLAH</h2>
            <p>{sekolah.tentang_sekolah || "Deskripsi sekolah belum tersedia."}</p>
          </div>

          <div className="profile-history">
            <span className="section-label">PERJALANAN KAMI</span>
            <h2>Sejarah Sekolah</h2>
            <p>{sekolah.sejarah || "Informasi sejarah belum tersedia."}</p>
          </div>

          <div className="profile-values">
            <article className="value-card">
              <div className="value-icon">
                <i className="bi bi-eye-fill"></i>
              </div>
              <h2>Visi</h2>
              <p>{sekolah.visi || "Informasi visi belum tersedia."}</p>
            </article>

            <article className="value-card">
              <div className="value-icon">
                <i className="bi bi-bullseye"></i>
              </div>
              <h2>Misi</h2>
              <p>{sekolah.misi || "Informasi misi belum tersedia."}</p>
            </article>
          </div>

          <div className="school-contact">
            <span className="section-label">INFORMASI KONTAK</span>
            <h2>Hubungi Sekolah</h2>

            <div className="contact-grid">
              <div className="contact-card">
                <span>Email</span>
                <p>{sekolah.email || "-"}</p>
              </div>

              <div className="contact-card">
                <span>Nomor Telepon</span>
                <p>{sekolah.nomor_telepon || "-"}</p>
              </div>

              <div className="contact-card">
                <span>Alamat</span>
                <p>{sekolah.alamat || "-"}</p>
              </div>
            </div>

            {sekolah.google_maps_url && (
            <>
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
                Lihat Lokasi Sekolah →
                </a>
            </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

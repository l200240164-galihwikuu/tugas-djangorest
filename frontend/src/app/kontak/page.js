
import { getProfilSekolah } from "@/services/sekolahService";
import FormKontak from "@/components/FormKontak";

export default async function KontakPage() {
  const sekolah = await getProfilSekolah();

  return (
    <>
      <section className="profile-hero">
        <div className="container">
          <span className="profile-label">HUBUNGI KAMI</span>
          <h1>Kontak Sekolah</h1>
          <p>
            Kami siap menerima pertanyaan, saran, dan informasi
            dari Anda.
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container">
          <div className="contact-layout">
            <div className="contact-information">
              <span className="section-label">INFORMASI SEKOLAH</span>
              <h2>Hubungi Kami</h2>
              <p>
                Silakan hubungi kami melalui informasi berikut
                atau kirimkan pesan melalui formulir.
              </p>

              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <i className="bi bi-geo-alt-fill"></i>
                </div>
                <div>
                  <h3>Alamat</h3>
                  <p>{sekolah?.alamat || "-"}</p>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <i className="bi bi-envelope-fill"></i>
                </div>
                <div>
                  <h3>Email</h3>
                  <p>{sekolah?.email || "-"}</p>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <i className="bi bi-telephone-fill"></i>
                </div>
                <div>
                  <h3>Telepon</h3>
                  <p>{sekolah?.nomor_telepon || "-"}</p>
                </div>
              </div>

              {sekolah?.alamat && (
                <div className="kontak-map">
                    <iframe
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(
                        sekolah.alamat
                    )}&output=embed`}
                    width="100%"
                    height="220"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Lokasi ${sekolah.nama_sekolah}`}
                    />
                </div>
                )}

              {sekolah?.google_maps_url && (
                <a
                  href={sekolah.google_maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="maps-link"
                >
                  Lihat Lokasi Sekolah →
                </a>
              )}
            </div>

            <div className="contact-form-wrapper">
              <span className="section-label">KIRIM PESAN</span>
              <h2>Formulir Kontak</h2>

              <FormKontak />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

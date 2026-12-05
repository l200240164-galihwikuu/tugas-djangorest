
import { getFasilitas } from "@/services/akademikService";
import FasilitasPagination from "@/components/FasilitasPagination";

export default async function FasilitasPage() {
  const fasilitasData = await getFasilitas();
  const fasilitas = Array.isArray(fasilitasData) ? fasilitasData : [];

  return (
    <>
      <section className="profile-hero">
        <div className="container">
          <span className="profile-label">FASILITAS SEKOLAH</span>
          <h1>Fasilitas Kami</h1>
          <p>
            Beragam fasilitas pendukung untuk kenyamanan dan
            kesuksesan belajar peserta didik.
          </p>
        </div>
      </section>

      <section className="extracurricular-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">DAFTAR FASILITAS</span>
              <h2>Semua Fasilitas</h2>
              <p>
                Temukan fasilitas yang tersedia di lingkungan sekolah kami.
              </p>
            </div>
          </div>

          {fasilitas.length > 0 ? (
            <FasilitasPagination fasilitas={fasilitas} />
          ) : (
            <p className="empty-news">
              Belum ada fasilitas yang tersedia.
            </p>
          )}
        </div>
      </section>
    </>
  );
}

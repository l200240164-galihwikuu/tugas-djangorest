
import { getBerita } from "@/services/beritaService";
import BeritaList from "@/components/BeritaList";

export default async function BeritaPage() {
  const berita = await getBerita().catch(() => []);

  return (
    <>
      <section className="profile-hero">
        <div className="container">
          <span className="profile-label">
            INFORMASI TERKINI
          </span>

          <h1>Berita Sekolah</h1>

          <p>
            Informasi, kegiatan, dan berbagai kabar terbaru dari sekolah.
          </p>
        </div>
      </section>

      <section className="news-section">
        <div className="container">
          <BeritaList beritaAwal={berita} />
        </div>
      </section>
    </>
  );
}

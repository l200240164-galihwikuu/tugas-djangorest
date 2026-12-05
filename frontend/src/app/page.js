
import Link from "next/link";
import { getProfilSekolah } from "@/services/sekolahService";
import { getBerita } from "@/services/beritaService";
import { getFasilitas, getMediaUrl } from "@/services/akademikService";
import HeroCarousel from "@/components/HeroCarousel";

function formatTanggal(tanggal) {
  if (!tanggal) return "Tanggal belum tersedia";

  return new Date(tanggal).toLocaleDateString("id-ID", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function NewsImage({ item, className = "" }) {
  return item.gambar ? (
    <img
      src={getMediaUrl(item.gambar)}
      alt={item.judul}
      className={className}
    />
  ) : (
    <div className={`${className} news-placeholder`}>
      Berita Sekolah
    </div>
  );
}

export default async function Home() {
  const [sekolah, beritaData, fasilitasData] = await Promise.all([
    getProfilSekolah().catch(() => null),
    getBerita().catch(() => []),
    getFasilitas().catch(() => []),
  ]);

  const berita = Array.isArray(beritaData) ? beritaData : [];
  const fasilitas = Array.isArray(fasilitasData) ? fasilitasData : [];

  const beritaTampil = berita.slice(0, 7);
  const beritaUtama = beritaTampil[0];
  const beritaSamping = beritaTampil.slice(1, 7);

  const fasilitasTampil = fasilitas.slice(0, 6);

  return (
    <>
      <HeroCarousel
        slides={sekolah?.slides}
        nama={sekolah?.nama_sekolah}
        deskripsi={sekolah?.deskripsi}
      />

      {/* SECTION BERITA */}
      <section className="news-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">INFORMASI TERKINI</span>
              <h2>Berita Sekolah</h2>
              <p>Informasi dan kegiatan terbaru dari sekolah kami.</p>
            </div>
              <Link href="/berita" className="view-all">
              Lihat Semua Berita →
            </Link>
          </div>

          {beritaTampil.length > 0 ? (
            <>
              <div className="news-featured-layout">
                {/* BERITA UTAMA */}
                {beritaUtama && (
                  <Link
                    href={`/berita/${beritaUtama.slug}`}
                    className="news-featured"
                  >
                    <NewsImage
                      item={beritaUtama}
                      className="news-featured-image"
                    />

                    <div className="news-featured-overlay">
                      <span className="news-featured-label">
                        ✦ Berita Terbaru
                      </span>

                      <div className="news-featured-info">
                        <h3>{beritaUtama.judul}</h3>
                        <p>{beritaUtama.ringkasan}</p>
                        <span className="news-featured-date">
                          ▦ {formatTanggal(beritaUtama.tanggal_publikasi)}
                        </span>
                      </div>
                    </div>
                  </Link>
                )}

                {/* ENAM BERITA DI SAMPING */}
                {beritaSamping.length > 0 && (
                  <div className="news-side-grid">
                    {beritaSamping.map((item) => (
                      <article className="news-side-item" key={item.id}>
                        <span className="news-date">
                          {formatTanggal(item.tanggal_publikasi)}
                        </span>

                        <Link href={`/berita/${item.slug}`}>
                          <h3>{item.judul}</h3>
                        </Link>

                        <p>{item.ringkasan}</p>
                      </article>
                    ))}
                  </div>
                )}
              </div>

            </>
          ) : (
            <p className="empty-news">
              Belum ada berita yang dipublikasikan.
            </p>
          )}
        </div>
      </section>

      {/* SECTION FASILITAS */}
      <section className="fasilitas-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">FASILITAS SEKOLAH</span>
              <h2>Fasilitas Kami</h2>
              <p>
                Beragam fasilitas pendukung untuk kenyamanan dan
                kesuksesan belajar peserta didik.
              </p>
            </div>

            <Link href="/fasilitas" className="view-all">
              Lihat Semua Fasilitas →
            </Link>
          </div>

          {fasilitasTampil.length > 0 ? (
            <div className="fasilitas-grid">
              {fasilitasTampil.map((item) => (
                <article className="fasilitas-card" key={item.id}>
                  {item.gambar ? (
                    <img
                      src={getMediaUrl(item.gambar)}
                      alt={item.nama}
                      className="fasilitas-image"
                    />
                  ) : (
                    <div className="fasilitas-placeholder">
                      Fasilitas Sekolah
                    </div>
                  )}

                  <div className="fasilitas-body">
                    <h3>{item.nama}</h3>
                    {item.deskripsi && (
                      <p className="fasilitas-description">
                        {item.deskripsi}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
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

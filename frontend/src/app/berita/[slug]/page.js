
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBerita, getBeritaDetail } from "@/services/beritaService";
import { getMediaUrl } from "@/services/akademikService";

export default async function BeritaDetailPage({ params }) {
  const { slug } = await params;

  const [berita, semuaBerita] = await Promise.all([
    getBeritaDetail(slug),
    getBerita(),
  ]);

  if (!berita) {
    notFound();
  }

  const rekomendasi = (Array.isArray(semuaBerita) ? semuaBerita : [])
    .filter((item) => item.id !== berita.id)
    .slice(0, 5);

  const tanggal = berita.tanggal_publikasi
    ? new Date(berita.tanggal_publikasi).toLocaleDateString("id-ID", {
        weekday: "short",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Tanggal belum tersedia";

  function formatTanggal(tanggal) {
    if (!tanggal) return "Tanggal belum tersedia";

    return new Date(tanggal).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  return (
    <section className="article-section">
      <div className="container article-container">

        {/* BREADCRUMB */}
        <div className="article-breadcrumb">
          <Link href="/">Beranda</Link>
          <span>›</span>
          <Link href="/berita">Berita</Link>
          <span>›</span>
          <span className="article-breadcrumb-current">
            {berita.judul}
          </span>
        </div>

        {/* HEADER BERITA */}
        <header className="article-hero">
          <div className="article-hero-info">
            <span className="article-hero-label">
              BERITA SEKOLAH
            </span>

            <h1>{berita.judul}</h1>

            <div className="article-meta">
              <div>
                <p>
                  Diterbitkan Pada:
                  <strong>{tanggal}</strong>
                </p>
              </div>
            </div>
          </div>

          {berita.gambar && (
            <div className="article-hero-image-wrapper">
              <img
                src={getMediaUrl(berita.gambar)}
                alt={berita.judul}
                className="article-hero-image"
              />
            </div>
          )}
        </header>

        {/* ISI DAN REKOMENDASI BERITA */}
        <div className="article-layout">

          {/* KONTEN UTAMA */}
          <article className="article-main">
            {berita.ringkasan && (
              <p className="article-summary">
                {berita.ringkasan}
              </p>
            )}

            <div className="article-body">
              {berita.isi}
            </div>

            <Link href="/berita" className="article-back">
              ← Kembali ke Semua Berita
            </Link>
          </article>

          {/* SIDEBAR REKOMENDASI */}
          {rekomendasi.length > 0 && (
            <aside className="article-sidebar">
              <h3 className="article-related-title">
                BERITA LAINNYA
              </h3>

              <div className="article-related-list">
                {rekomendasi.map((item) => (
                  <Link
                    href={`/berita/${item.slug}`}
                    className="article-related-item"
                    key={item.id}
                  >
                    <h4>{item.judul}</h4>

                    <span>
                      {formatTanggal(item.tanggal_publikasi)}
                    </span>
                  </Link>
                ))}
              </div>
            </aside>
          )}

        </div>
      </div>
    </section>
  );
}

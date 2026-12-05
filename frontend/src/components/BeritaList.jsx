
"use client";

import { useState } from "react";
import Link from "next/link";
import { getBerita } from "@/services/beritaService";
import { getMediaUrl } from "@/services/akademikService";

export default function BeritaList({ beritaAwal }) {
  const [berita, setBerita] = useState(beritaAwal || []);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);

  // Fungsi pencarian berita
  async function handleSearch(event) {
    event.preventDefault();
    setLoading(true);

    try {
      const hasil = await getBerita(keyword);
      setBerita(Array.isArray(hasil) ? hasil : []);
    } catch (error) {
      console.error("Gagal mencari berita:", error);
      setBerita([]);
    } finally {
      setLoading(false);
    }
  }

  // Format tanggal
  function formatTanggal(tanggal) {
    if (!tanggal) return "Tanggal belum tersedia";

    return new Date(tanggal).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  return (
    <div className="news-list-container">

      {/* HEADER DAN PENCARIAN STICKY */}
      <div className="news-list-toolbar">
        <div className="section-heading">
          <div>
            <span className="section-label">KABAR SEKOLAH</span>
            <h2>Semua Berita</h2>
            <p>
              Temukan informasi terbaru seputar kegiatan sekolah.
            </p>
          </div>
        </div>

        <form className="news-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Cari judul berita..."
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Mencari..." : "Cari"}
          </button>
        </form>
      </div>

      {/* DAFTAR CARD BERITA */}
      {berita.length > 0 ? (
        <div className="news-list">
          {berita.map((item) => (
            <Link
              key={item.id}
              href={`/berita/${item.slug}`}
              passHref
              className="news-list-card-link"
            >
              <article className="news-list-card">

                {/* GAMBAR BERITA */}
                <div className="news-list-image-wrapper">
                  {item.gambar ? (
                    <img
                      src={getMediaUrl(item.gambar)}
                      alt={item.judul}
                      className="news-list-image"
                    />
                  ) : (
                    <div className="news-list-placeholder">
                      Berita Sekolah
                    </div>
                  )}
                </div>

                {/* INFORMASI BERITA */}
                <div className="news-list-body">
                  <span className="news-list-date">
                    {formatTanggal(item.tanggal_publikasi)}
                  </span>

                  <h3>{item.judul}</h3>

                  <p>
                    {item.ringkasan ||
                      "Baca berita selengkapnya untuk mengetahui informasi lebih lanjut."}
                  </p>
                </div>

              </article>
            </Link>
          ))}
        </div>
      ) : (
        <p className="empty-news">
          {loading
            ? "Sedang mencari berita..."
            : "Berita tidak ditemukan."}
        </p>
      )}

    </div>
  );
}

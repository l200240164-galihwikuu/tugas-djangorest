
import { getGuru, getMediaUrl } from "@/services/akademikService";

export default async function GuruPage() {
  const guru = await getGuru();

  return (
    <>
      <section className="profile-hero">
        <div className="container">
          <span className="profile-label">
            SUMBER DAYA MANUSIA SEKOLAH
          </span>

          <h1>Guru dan Tenaga Pendidik</h1>

          <p>
            Mengenal para pendidik yang berperan dalam membimbing
            dan mengembangkan potensi peserta didik.
          </p>
        </div>
      </section>

      <section className="teacher-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">
                TENAGA PENDIDIK
              </span>

              <h2>Daftar Guru</h2>

              <p>
                Tenaga pendidik dan tenaga profesional
                di lingkungan sekolah.
              </p>
            </div>
          </div>

          {guru.length > 0 ? (
            <div className="teacher-grid">
              {guru.map((item) => (
                <article className="teacher-card" key={item.id}>
                  <div className="teacher-photo-wrapper">
                    {item.foto ? (
                      <img
                        src={getMediaUrl(item.foto)}
                        alt={`Foto ${item.nama}`}
                        className="teacher-photo"
                      />
                    ) : (
                      <div className="teacher-photo-placeholder">
                        {item.nama.charAt(0)}
                      </div>
                    )}
                  </div>

                  <div className="teacher-info">
                    <span className="teacher-position">
                      {item.jabatan}
                    </span> 

                    <h3>{item.nama}</h3>

                    {item.mata_pelajaran && (
                      <p className="teacher-subject">
                        Mata Pelajaran: {item.mata_pelajaran}
                      </p>
                    )}

                    {item.deskripsi && (
                      <p className="teacher-description">
                        {item.deskripsi}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="empty-news">
              Data guru belum tersedia.
            </p>
          )}
        </div>
      </section>
    </>
  );
}

import SkeletonCard from "@/components/SkeletonCard";

export default function HomeLoading() {
  return (
    <>
      <section className="profile-hero">
        <div className="container">
          <span className="profile-label">Selamat Datang di Website</span>
          <SkeletonCard variant="default" />
        </div>
      </section>

      <section className="news-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">INFORMASI TERKINI</span>
              <SkeletonCard variant="default" />
            </div>
          </div>
          <div className="news-featured-layout">
            <SkeletonCard variant="news" />
            <div className="news-side-grid">
              <SkeletonCard variant="news" />
              <SkeletonCard variant="news" />
              <SkeletonCard variant="news" />
              <SkeletonCard variant="news" />
              <SkeletonCard variant="news" />
            </div>
          </div>
        </div>
      </section>

      <section className="fasilitas-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">FASILITAS SEKOLAH</span>
              <SkeletonCard variant="default" />
            </div>
          </div>
          <div className="fasilitas-grid">
            <SkeletonCard variant="fasilitas" />
            <SkeletonCard variant="fasilitas" />
            <SkeletonCard variant="fasilitas" />
            <SkeletonCard variant="fasilitas" />
            <SkeletonCard variant="fasilitas" />
            <SkeletonCard variant="fasilitas" />
          </div>
        </div>
      </section>
    </>
  );
}

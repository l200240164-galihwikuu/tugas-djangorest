import SkeletonCard from "@/components/SkeletonCard";

export default function FasilitasLoading() {
  return (
    <>
      <section className="profile-hero">
        <div className="container">
          <span className="profile-label">FASILITAS SEKOLAH</span>
          <SkeletonCard variant="default" />
        </div>
      </section>

      <section className="extracurricular-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">DAFTAR FASILITAS</span>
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
            <SkeletonCard variant="fasilitas" />
            <SkeletonCard variant="fasilitas" />
            <SkeletonCard variant="fasilitas" />
          </div>
        </div>
      </section>
    </>
  );
}

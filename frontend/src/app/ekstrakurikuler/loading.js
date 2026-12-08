import SkeletonCard from "@/components/SkeletonCard";

export default function EkstrakurikulerLoading() {
  return (
    <>
      <section className="profile-hero">
        <div className="container">
          <span className="profile-label">PENGEMBANGAN POTENSI SISWA</span>
          <SkeletonCard variant="default" />
        </div>
      </section>

      <section className="extracurricular-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">KEGIATAN SEKOLAH</span>
              <SkeletonCard variant="default" />
            </div>
          </div>
          <div className="extracurricular-grid">
            <SkeletonCard variant="ekskul" />
            <SkeletonCard variant="ekskul" />
            <SkeletonCard variant="ekskul" />
            <SkeletonCard variant="ekskul" />
            <SkeletonCard variant="ekskul" />
            <SkeletonCard variant="ekskul" />
          </div>
        </div>
      </section>
    </>
  );
}

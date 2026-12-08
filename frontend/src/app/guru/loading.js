import SkeletonCard from "@/components/SkeletonCard";

export default function GuruLoading() {
  return (
    <>
      <section className="profile-hero">
        <div className="container">
          <span className="profile-label">SUMBER DAYA MANUSIA SEKOLAH</span>
          <SkeletonCard variant="default" />
        </div>
      </section>

      <section className="teacher-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">TENAGA PENDIDIK</span>
              <SkeletonCard variant="default" />
            </div>
          </div>
          <div className="teacher-grid">
            <SkeletonCard variant="teacher" />
            <SkeletonCard variant="teacher" />
            <SkeletonCard variant="teacher" />
            <SkeletonCard variant="teacher" />
            <SkeletonCard variant="teacher" />
            <SkeletonCard variant="teacher" />
          </div>
        </div>
      </section>
    </>
  );
}

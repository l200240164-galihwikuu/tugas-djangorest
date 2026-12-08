import SkeletonCard from "@/components/SkeletonCard";

export default function ProfilLoading() {
  return (
    <>
      <section className="profile-hero">
        <div className="container">
          <span className="profile-label">Tentang Sekolah</span>
          <SkeletonCard variant="default" />
        </div>
      </section>

      <section className="profile-section">
        <div className="container">
          <SkeletonCard variant="profile" />
          <SkeletonCard variant="detail" />
          <SkeletonCard variant="default" />
          <SkeletonCard variant="default" />
        </div>
      </section>
    </>
  );
}

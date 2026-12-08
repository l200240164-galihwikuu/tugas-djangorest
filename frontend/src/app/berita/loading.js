import SkeletonCard from "@/components/SkeletonCard";

export default function BeritaLoading() {
  return (
    <>
      <section className="profile-hero">
        <div className="container">
          <span className="profile-label">INFORMASI TERKINI</span>
          <SkeletonCard variant="default" />
        </div>
      </section>

      <section className="news-section">
        <div className="container">
          <SkeletonCard variant="news" />
          <SkeletonCard variant="news" />
          <SkeletonCard variant="news" />
          <SkeletonCard variant="news" />
          <SkeletonCard variant="news" />
          <SkeletonCard variant="news" />
          <SkeletonCard variant="news" />
        </div>
      </section>
    </>
  );
}

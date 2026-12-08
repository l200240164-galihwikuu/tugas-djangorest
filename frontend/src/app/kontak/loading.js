import SkeletonCard from "@/components/SkeletonCard";

export default function KontakLoading() {
  return (
    <>
      <section className="profile-hero">
        <div className="container">
          <span className="profile-label">HUBUNGI KAMI</span>
          <SkeletonCard variant="default" />
        </div>
      </section>

      <section className="contact-section">
        <div className="container">
          <SkeletonCard variant="kontak" />
        </div>
      </section>
    </>
  );
}

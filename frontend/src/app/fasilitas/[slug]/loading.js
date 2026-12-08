import SkeletonCard from "@/components/SkeletonCard";

export default function FasilitasDetailLoading() {
  return (
    <section className="article-section">
      <div className="container article-container">
        <SkeletonCard variant="detail" />
      </div>
    </section>
  );
}

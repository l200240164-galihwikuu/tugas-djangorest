export default function SkeletonCard({ variant = "default" }) {
  return (
    <div className={`skeleton-wrap skeleton-${variant}`}>
      {variant === "news" && (
        <div className="skeleton-news-card">
          <div className="skeleton-img"></div>
          <div className="skeleton-body">
            <div className="skeleton-line short"></div>
            <div className="skeleton-line"></div>
            <div className="skeleton-line short"></div>
          </div>
        </div>
      )}

      {variant === "fasilitas" && (
        <div className="skeleton-fasilitas-card">
          <div className="skeleton-img tall"></div>
          <div className="skeleton-body">
            <div className="skeleton-line short"></div>
            <div className="skeleton-line short"></div>
          </div>
        </div>
      )}

      {variant === "ekskul" && (
        <div className="skeleton-ekskul-card">
          <div className="skeleton-img tall"></div>
          <div className="skeleton-body">
            <div className="skeleton-line short"></div>
            <div className="skeleton-line short"></div>
          </div>
        </div>
      )}

      {variant === "teacher" && (
        <div className="skeleton-teacher-card">
          <div className="skeleton-avatar"></div>
          <div className="skeleton-line short center"></div>
          <div className="skeleton-line short center"></div>
          <div className="skeleton-line shorter center"></div>
        </div>
      )}

      {variant === "profile" && (
        <div className="skeleton-profile-wrap">
          <div className="skeleton-line short"></div>
          <div className="skeleton-line"></div>
          <div className="skeleton-line short"></div>
          <div className="skeleton-grid">
            <div className="skeleton-line"></div>
            <div className="skeleton-line short"></div>
          </div>
        </div>
      )}

      {variant === "detail" && (
        <div className="skeleton-detail-wrap">
          <div className="skeleton-line short"></div>
          <div className="skeleton-line"></div>
          <div className="skeleton-img tall"></div>
          <div className="skeleton-line"></div>
          <div className="skeleton-line"></div>
          <div className="skeleton-line short"></div>
          <div className="skeleton-line short"></div>
        </div>
      )}

      {variant === "kontak" && (
        <div className="skeleton-kontak-wrap">
          <div className="skeleton-line short"></div>
          <div className="skeleton-line"></div>
          <div className="skeleton-line"></div>
          <div className="skeleton-grid">
            <div className="skeleton-line short"></div>
            <div className="skeleton-line short"></div>
            <div className="skeleton-line short"></div>
          </div>
          <div className="skeleton-img tall map"></div>
        </div>
      )}

      {variant === "default" && (
        <div className="skeleton-line short"></div>
      )}
    </div>
  );
}

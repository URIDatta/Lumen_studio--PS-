import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function Lightbox({ photos, index, onClose, onNav }) {
  useEffect(() => {
    const fn = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNav(-1);
      if (e.key === "ArrowRight") onNav(1);
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [onClose, onNav]);

  if (index == null) return null;
  const photo = photos[index];

  return (
    <div className="lightbox open" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={onClose}>
      <button className="lb-close" aria-label="Close" onClick={onClose} onKeyDown={(e) => e.stopPropagation()}>✕</button>
      <button className="lb-nav lb-prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); onNav(-1); }}>‹</button>
      <button className="lb-nav lb-next" aria-label="Next" onClick={(e) => { e.stopPropagation(); onNav(1); }}>›</button>
      <div className="lb-inner" onClick={(e) => e.stopPropagation()}>
        <div className="lb-media">
          <img src={photo.image} alt={photo.title} />
        </div>
        <div className="lb-body">
          <div>
            <b>{photo.title}</b>
            <small>{photo.category}</small>
          </div>
          <Link to="/booking" className="btn btn-ghost" style={{ padding: "11px 20px", fontSize: 13 }}>
            Book similar
          </Link>
        </div>
      </div>
    </div>
  );
}
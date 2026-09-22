import { useEffect, useState, useMemo } from "react";
import { api } from "../api.js";
import { FALLBACK_PHOTOS } from "../data/fallback.js";
import Lightbox from "../components/Lightbox.jsx";
import Reveal from "../components/Reveal.jsx";

const CATS = ["all", "portraits", "weddings", "events", "commercial", "product", "prewed"];

export default function Portfolio() {
  const [photos, setPhotos] = useState(FALLBACK_PHOTOS);
  const [filter, setFilter] = useState("all");
  const [lb, setLb] = useState(null); // index into visible list, or null

  useEffect(() => {
    api.get("/photos").then((p) => p.length && setPhotos(p)).catch(() => {});
  }, []);

  const visible = useMemo(
    () => (filter === "all" ? photos : photos.filter((p) => p.category === filter)),
    [photos, filter]
  );

  return (
    <>
      <section className="page-head container">
        <span className="eyebrow">Portfolio</span>
        <h1>Selected frames</h1>
        <p>Click any image to view it large. Filter by the kind of story you’re planning.</p>
      </section>
      <section className="container" style={{ paddingBottom: 120 }}>
        <div className="filters" role="group" aria-label="Filter gallery">
          {CATS.map((c) => (
            <button
              key={c}
              className={`filter-btn ${filter === c ? "active" : ""}`}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="gallery">
          {visible.map((p, i) => (
            <Reveal key={p._id} delay={(i % 6) * 0.05}>
              <button
                className={`shot ${p.tall ? "tall" : ""}`}
                onClick={() => setLb(i)}
                aria-label={`Open ${p.title}`}
              >
                <img src={p.image} alt={p.title} loading="lazy" />
                <span className="shot-overlay">
                  <span><b>{p.title}</b><br /><small>{p.category}</small></span>
                  <span aria-hidden="true">＋</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>
      <Lightbox
        photos={visible}
        index={lb}
        onClose={() => setLb(null)}
        onNav={(d) => setLb((v) => v == null ? v : (v + d + visible.length) % visible.length)}
      />
    </>
  );
}
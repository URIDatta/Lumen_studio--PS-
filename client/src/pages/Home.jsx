import { Link } from "react-router-dom";
import HeroLens from "../components/HeroLens.jsx";
import Reveal from "../components/Reveal.jsx";
import TiltCard from "../components/TiltCard.jsx";
import StudioShowcase from "../components/StudioShowcase.jsx";
import { api } from "../api.js";
import { FALLBACK_SERVICES, FALLBACK_PHOTOS, TESTIMONIALS } from "../data/fallback.js";
import { useEffect, useState } from "react";

export default function Home() {
  const [photos, setPhotos] = useState(FALLBACK_PHOTOS.slice(0, 3));
  const [services, setServices] = useState(FALLBACK_SERVICES);

  useEffect(() => {
    api.get("/photos").then((p) => p.length && setPhotos(p.slice(0, 3))).catch(() => {});
    api.get("/services").then((s) => s.length && setServices(s)).catch(() => {});
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Fine photography · Est. 2011</span>
            <h1>
              We shape light into <em>memories</em> that last.
            </h1>
            <p className="lead">
              Lumen is a full-service photography studio for people who care about frames —
              weddings, portraits, brands, and everything in between.
            </p>
            <div className="hero-actions">
              <Link to="/booking" className="btn btn-primary">Book a Session</Link>
              <Link to="/portfolio" className="btn btn-ghost">View Portfolio</Link>
            </div>
            <div className="hero-meta">
              <div><strong>480+</strong><span>Sessions a year</span></div>
              <div><strong>15</strong><span>Years of craft</span></div>
              <div><strong>4.9★</strong><span>Client rating</span></div>
            </div>
          </div>
          <HeroLens />
        </div>
      </section>

      <section className="section">
        <div className="container story-grid">
          <Reveal>
            <img className="story-img" src="https://picsum.photos/id/180/900/680" alt="Inside the studio" loading="lazy" />
          </Reveal>
          <Reveal delay={0.12}>
            <span className="eyebrow">The studio</span>
            <h2 className="h2">A studio built around light.</h2>
            <p className="lead" style={{ marginBottom: 26 }}>
              Founded in 2011, Lumen pairs a working cyclorama studio with a calm, editorial eye.
              Every shoot is directed — never improvised.
            </p>
            <Link to="/about" className="link-more">Our story</Link>
          </Reveal>
        </div>
      </section>

      <section className="featured section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Featured work</span>
            <h2 className="h2">Recent frames</h2>
          </Reveal>
          <div className="grid-3">
            {photos.map((p, i) => (
              <Reveal key={p._id} delay={i * 0.08}>
                <TiltCard max={4}>
                  <div className="card">
                    <div className="card-img">
                      <img src={p.image} alt={p.title} loading="lazy" style={{ aspectRatio: "4/3", objectFit: "cover" }} />
                    </div>
                    <div className="card-body">
                      <h3>{p.title}</h3>
                      <p className="cat-tag">{p.category}</p>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
          <div style={{ marginTop: 40 }}>
            <Link to="/portfolio" className="link-more">Explore the full portfolio</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">What we do</span>
            <h2 className="h2">Photography for every milestone</h2>
          </Reveal>
          <div className="grid-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.08}>
                <TiltCard max={5}>
                  <div className="card">
                    <div className="card-body">
                      <h3>{s.name}</h3>
                      <p>{s.description}</p>
                      <div className="price">{s.price} <small>{s.per}</small></div>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
          <div style={{ marginTop: 40 }}>
            <Link to="/services" className="link-more">See packages & pricing</Link>
          </div>
        </div>
      </section>

      <StudioShowcase />

      <section className="section">
        <div className="container">
          <Reveal className="section-head center">
            <span className="eyebrow">Kind words</span>
            <h2 className="h2">Stories our clients tell</h2>
          </Reveal>
          <div className="grid-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.n} delay={i * 0.08}>
                <div className="card"><div className="card-body">
                  <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
                  <p className="quote">“{t.q}”</p>
                  <div className="quote-author">
                    <div className="avatar">{t.n.charAt(0)}</div>
                    <div><b>{t.n}</b><span>{t.r}</span></div>
                  </div>
                </div></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="cta-band">
              <span className="eyebrow">Begin your story</span>
              <h2>Let’s make something worth framing.</h2>
              <p>Tell us about your day, your brand, or the person you want to remember. We’ll shape the light around it.</p>
              <Link to="/booking" className="btn btn-accent">Book a Session</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
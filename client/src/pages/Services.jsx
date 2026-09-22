import { useEffect, useState } from "react";
import { api } from "../api.js";
import { FALLBACK_SERVICES } from "../data/fallback.js";
import ServiceCard from "../components/ServiceCard.jsx";
import Reveal from "../components/Reveal.jsx";

export default function Services() {
  const [services, setServices] = useState(FALLBACK_SERVICES);
  useEffect(() => {
    api.get("/services").then((s) => s.length && setServices(s)).catch(() => {});
  }, []);

  return (
    <>
      <section className="page-head container">
        <span className="eyebrow">Services & pricing</span>
        <h1>Choose your frame</h1>
        <p>Transparent packages. Every shoot includes art direction, colour grading, and an online gallery.</p>
      </section>
      <section className="container" style={{ paddingBottom: 120 }}>
        <div className="grid-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.08}>
              <ServiceCard service={s} />
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="cta-band">
              <span className="eyebrow">Begin your story</span>
              <h2>Not sure which package fits?</h2>
              <p>Tell us the plan — we’ll recommend the right coverage within your budget.</p>
              <a href="/booking" className="btn btn-accent">Book a Session</a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
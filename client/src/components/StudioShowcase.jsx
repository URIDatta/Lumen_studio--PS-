import { useState } from "react";
import { ZONES } from "../data/fallback.js";
import Reveal from "./Reveal.jsx";

export default function StudioShowcase() {
  const [zone, setZone] = useState(0);
  return (
    <section className="showcase section">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Studio showcase</span>
          <h2 className="h2">Walk through the studio</h2>
          <p className="lead">Select an area to explore how a shoot comes together.</p>
        </Reveal>
        <div className="studio-stage">
          <Reveal>
            <div
              className="room"
              style={{ transform: `rotateX(3deg) rotateY(${(zone - 1.5) * 2.2}deg) scale(1.02)` }}
              role="img"
              aria-label="Illustration of the studio floor"
            >
              <img
                src="https://picsum.photos/id/250/1200/750"
                alt="Studio floor"
                loading="lazy"
              />
              {ZONES.map((z, i) => (
                <button
                  key={z.id}
                  className={`room-spot ${zone === i ? "active" : ""}`}
                  style={{ left: `${18 + i * 21}%`, top: `${28 + (i % 2) * 34}%` }}
                  onClick={() => setZone(i)}
                >
                  {z.name}
                </button>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="zone-panel">
              <span className="eyebrow">Area</span>
              <h3>{ZONES[zone].name}</h3>
              <p>{ZONES[zone].desc}</p>
              <ul className="zone-list">
                {ZONES.map((z, i) => (
                  <li key={z.id}>
                    <button className={zone === i ? "active" : ""} onClick={() => setZone(i)}>
                      {z.name}
                      <span aria-hidden="true">→</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
import Reveal from "../components/Reveal.jsx";
import { TESTIMONIALS } from "../data/fallback.js";

const stats = [["15", "Years of craft"], ["6", "Photographers"], ["480+", "Sessions / year"], ["4.9★", "Avg. rating"]];
const kit = [
  ["Cameras", "Hasselblad X2D, Sony A7R V"],
  ["Portrait lenses", "85mm f/1.4 · 135mm f/1.8"],
  ["Studio light", "Profoto B10X Plus ×6"],
  ["Continuous", "Aputure 600d with modifiers"],
  ["Backdrops", "Seamless · canvas · styled sets"],
  ["Delivery", "Colour-managed, hand-graded"],
];

export default function About() {
  return (
    <>
      <section className="page-head container">
        <span className="eyebrow">About the studio</span>
        <h1>Craft, patience, and good light.</h1>
        <p>Lumen began with one photographer, one lens, and a stubborn belief that photographs should feel like memories, not poses.</p>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container story-grid">
          <Reveal>
            <span className="eyebrow">Our story</span>
            <h2 className="h2">Fifteen years behind the lens.</h2>
            <p className="lead">What started as weekend wedding coverage in 2011 is now a six-photographer studio with a dedicated cyclorama floor. We still shoot every frame ourselves and grade every gallery by hand.</p>
          </Reveal>
          <Reveal delay={0.12}>
            <img className="story-img" src="https://picsum.photos/id/1062/900/680" alt="The team at work" loading="lazy" />
          </Reveal>
        </div>
        <div className="container grid-4" style={{ marginTop: 70 }}>
          {stats.map(([a, b], i) => (
            <Reveal key={a} delay={i * 0.06}>
              <div className="stat"><b>{a}</b><span>{b}</span></div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="showcase section">
        <div className="container story-grid" style={{ alignItems: "start" }}>
          <Reveal>
            <span className="eyebrow">The environment</span>
            <h2 className="h2">Where the work happens.</h2>
            <p className="lead" style={{ marginBottom: 24 }}>120 m² of shooting space, 4.2 m ceilings, and light we can sculpt minute by minute.</p>
            <img className="story-img" src="https://picsum.photos/id/250/900/560" alt="Studio space" loading="lazy" />
          </Reveal>
          <Reveal delay={0.12}>
            <span className="eyebrow">The kit</span>
            <h2 className="h2">Equipment & experience</h2>
            <table className="equip">
              <tbody>
                {kit.map(([k, v]) => (
                  <tr key={k}><td>{k}</td><td>{v}</td></tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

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
    </>
  );
}
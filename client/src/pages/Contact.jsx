import { useState } from "react";
import Reveal from "../components/Reveal.jsx";

const info = [
  ["Visit", "14 Temple Lane, Indiranagar, Bengaluru 560038"],
  ["Call", "+91 98765 43210"],
  ["Email", "hello@lumenstudio.co"],
  ["Hours", "Mon–Sat · 9:00–19:00"],
];
const emailOk = (e) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e);

export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", subject: "Wedding enquiry", message: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!f.name.trim() || !emailOk(f.email) || !f.message.trim())
      return setError("Please add your name, a valid email, and a message.");
    setError(""); setSent(true);
  };

  return (
    <>
      <section className="page-head container">
        <span className="eyebrow">Contact</span>
        <h1>Say hello</h1>
        <p>Questions about a shoot, a quote, or just light talk — we reply within a day.</p>
      </section>
      <section className="container" style={{ paddingBottom: 120 }}>
        <div className="contact-grid">
          <Reveal>
            {info.map(([k, v]) => (
              <div className="info-row" key={k}><div><b>{k}</b><span>{v}</span></div></div>
            ))}
            <img className="story-img" style={{ marginTop: 34 }} src="https://picsum.photos/id/287/900/500" alt="Studio location" loading="lazy" />
          </Reveal>
          <Reveal delay={0.12}>
            <form className="bk-panel" onSubmit={submit} noValidate>
              <h2 className="bk-h">Drop us a line</h2>
              <div className="grid-2" style={{ gap: "0 20px" }}>
                <div className="field"><label htmlFor="cName">Name</label>
                  <input id="cName" value={f.name} onChange={set("name")} autoComplete="name" /></div>
                <div className="field"><label htmlFor="cEmail">Email</label>
                  <input id="cEmail" type="email" value={f.email} onChange={set("email")} autoComplete="email" /></div>
              </div>
              <div className="field"><label htmlFor="cSubject">Subject</label>
                <select id="cSubject" value={f.subject} onChange={set("subject")}>
                  <option>Wedding enquiry</option><option>Portrait session</option>
                  <option>Commercial / brand</option><option>Something else</option>
                </select></div>
              <div className="field"><label htmlFor="cMsg">Message</label>
                <textarea id="cMsg" rows={5} value={f.message} onChange={set("message")} placeholder="We’re getting married in December…" /></div>
              {error && <p className="bk-error" role="alert">{error}</p>}
              {sent && <p className="bk-ok">Thanks — we’ll reply within a day.</p>}
              <button className="btn btn-primary" type="submit" style={{ width: "100%" }}>Send message</button>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
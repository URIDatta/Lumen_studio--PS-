import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { api } from "../api.js";
import { FALLBACK_SERVICES } from "../data/fallback.js";

const STEPS = ["Service", "Package", "Date", "Time", "Details", "Done"];
const SLOTS = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"];
const emailOk = (e) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e);

export default function Booking() {
  const location = useLocation();
  const [services, setServices] = useState(FALLBACK_SERVICES);
  const [step, setStep] = useState(0);
  const [bk, setBk] = useState({ serviceSlug: location.state?.serviceSlug || null, pkg: null, date: null, slot: null });
  const [slots, setSlots] = useState(SLOTS.map((s) => ({ slot: s, available: true })));
  const [form, setForm] = useState({ name: "", phone: "", email: "", notes: "" });
  const [error, setError] = useState("");
  const [ref, setRef] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.get("/services").then((s) => s.length && setServices(s)).catch(() => {});
  }, []);

  const svc = services.find((s) => s.slug === bk.serviceSlug);
  const pkg = svc?.packages?.[bk.pkg];

  // if deep-linked from a service card, jump to step 2
  useEffect(() => {
    if (bk.serviceSlug && step === 0) setStep(1);
  }, []); // eslint-disable-line

  const fetchSlots = async (date) => {
    try {
      const s = await api.get(`/bookings/slots?date=${date}&serviceSlug=${bk.serviceSlug || ""}`);
      if (s.length) setSlots(s);
    } catch { /* keep defaults */ }
  };

  const pickDate = (iso) => {
    setBk((b) => ({ ...b, date: iso, slot: null }));
    fetchSlots(iso);
    setStep(3);
  };

  const next = async () => {
    setError("");
    if (step === 0 && !bk.serviceSlug) return setError("Pick a service to continue.");
    if (step === 1 && bk.pkg == null) return setError("Pick a package to continue.");
    if (step === 2 && !bk.date) return setError("Choose a date.");
    if (step === 3 && !bk.slot) return setError("Choose a time.");
    if (step === 4) {
      if (!form.name.trim() || !form.phone.trim() || !emailOk(form.email))
        return setError("Please fill in your name, phone, and a valid email.");
      setBusy(true);
      try {
        const res = await api.post("/bookings", {
          serviceSlug: bk.serviceSlug, packageName: pkg?.name || "—",
          date: bk.date, slot: bk.slot, ...form,
        });
        setRef(res.ref);
        setStep(5);
      } catch (e) {
        setError(e.message);
      } finally { setBusy(false); }
      return;
    }
    setStep((s) => Math.min(s + 1, 5));
  };

  // build a 5-week calendar starting next Monday
  const days = [];
  const monday = new Date(); monday.setHours(0, 0, 0, 0);
  monday.setDate(monday.getDate() + ((8 - monday.getDay()) % 7 || 7));
  for (let i = 0; i < 35; i++) {
    const d = new Date(monday); d.setDate(monday.getDate() + i);
    days.push(d);
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const canNext = [!!bk.serviceSlug, bk.pkg != null, !!bk.date, !!bk.slot, true, false][step];

  return (
    <>
      <section className="page-head container" style={{ paddingBottom: 20 }}>
        <span className="eyebrow">Booking</span>
        <h1>Reserve your session</h1>
        <p>Six short steps. We’ll confirm by phone within a few hours.</p>
      </section>
      <div className="booking-wrap container">
        <div className="steps">
          {STEPS.map((s, i) => (
            <div key={s} className={`step ${i === step ? "current" : ""} ${i < step ? "done" : ""}`}>
              <div className="step-dot">{i + 1}</div>
              <span>{s}</span>
            </div>
          ))}
        </div>

        <div className="bk-panel">
          {step === 0 && (
            <div className="bk-view active">
              <h2 className="bk-h">What are we shooting?</h2>
              <div className="choice-grid">
                {services.map((s) => (
                  <button key={s.slug}
                    className={`choice ${bk.serviceSlug === s.slug ? "active" : ""}`}
                    onClick={() => { setBk((b) => ({ ...b, serviceSlug: s.slug, pkg: null })); setError(""); }}>
                    <b>{s.name}</b>
                    <small>{s.description.slice(0, 64)}…</small>
                    <div className="price sm">{s.price}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="bk-view active">
              <h2 className="bk-h">Pick your package</h2>
              <div className="choice-grid">
                {svc?.packages.map((p, i) => (
                  <button key={p.name}
                    className={`choice ${bk.pkg === i ? "active" : ""}`}
                    onClick={() => { setBk((b) => ({ ...b, pkg: i })); setError(""); }}>
                    <b>{p.name}</b><small>{p.detail}</small>
                    <div className="price sm">{p.price}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="bk-view active">
              <h2 className="bk-h">Choose a date</h2>
              <p className="bk-sub">Availability shown for the next 5 weeks. Closed Sundays.</p>
              <div className="date-grid">
                {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span className="dow" key={i}>{d}</span>)}
                {days.map((d) => {
                  const iso = d.toISOString().slice(0, 10);
                  const booked = d.getDay() === 0 || (d.getDate() + d.getMonth()) % 11 === 3;
                  return (
                    <button key={iso} className={`day ${bk.date === iso ? "active" : ""}`} disabled={booked}
                      onClick={() => pickDate(iso)} aria-label={d.toDateString()}>
                      {d.getDate()}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="bk-view active">
              <h2 className="bk-h">Pick a time</h2>
              <div className="choice-grid">
                {slots.map(({ slot, available }) => (
                  <button key={slot} className={`slot ${bk.slot === slot ? "active" : ""}`} disabled={!available}
                    onClick={() => { setBk((b) => ({ ...b, slot })); setError(""); }}>
                    {slot}{svc?.slug === "weddings" ? " — full day" : ""}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="bk-view active">
              <h2 className="bk-h">Your details</h2>
              <div className="grid-2" style={{ gap: "0 20px" }}>
                <div className="field"><label htmlFor="bkName">Full name</label>
                  <input id="bkName" value={form.name} onChange={set("name")} autoComplete="name" placeholder="Asha Rao" /></div>
                <div className="field"><label htmlFor="bkPhone">Phone</label>
                  <input id="bkPhone" type="tel" value={form.phone} onChange={set("phone")} autoComplete="tel" placeholder="+91 …" /></div>
              </div>
              <div className="field"><label htmlFor="bkEmail">Email</label>
                <input id="bkEmail" type="email" value={form.email} onChange={set("email")} autoComplete="email" placeholder="you@example.com" /></div>
              <div className="field"><label htmlFor="bkNotes">Anything we should know?</label>
                <textarea id="bkNotes" rows={3} value={form.notes} onChange={set("notes")} placeholder="Location, mood board, accessibility needs…" /></div>
            </div>
          )}

          {step === 5 && (
            <div className="bk-view active" style={{ textAlign: "center" }}>
              <div className="confirm-check" aria-hidden="true">✓</div>
              <h2 className="bk-h">You’re booked in.</h2>
              <p className="bk-sub">Reference <b>{ref}</b> — we’ll call you shortly to confirm.</p>
              <div className="summary" style={{ textAlign: "left" }}>
                {[["Service", svc?.name], ["Package", pkg?.name], ["Date", bk.date], ["Time", bk.slot],
                  ["Name", form.name], ["Contact", `${form.phone} · ${form.email}`], ["Estimated", pkg?.price]]
                  .map(([k, v]) => <div className="summary-row" key={k}><span className="k">{k}</span><span>{v}</span></div>)}
              </div>
              <button className="btn btn-ghost" onClick={() => { setBk({ serviceSlug: null, pkg: null, date: null, slot: null }); setStep(0); }}>
                Make another booking
              </button>
            </div>
          )}

          {error && <p className="bk-error" role="alert">{error}</p>}

          {step < 5 && (
            <div className="bk-nav">
              <button className="btn btn-ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
                ← Back
              </button>
              <button className="btn btn-primary" onClick={next} disabled={!canNext || busy}>
                {step === 4 ? (busy ? "Saving…" : "Confirm booking →") : "Continue →"}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
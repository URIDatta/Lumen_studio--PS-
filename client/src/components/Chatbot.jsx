import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const FALLBACK_REPLIES = [
  "I can help with services, pricing, the portfolio, or booking a session. (The assistant API is offline right now.)",
];

const SUGGESTIONS = ["Show me your services", "How much is a wedding package?", "Book a portrait session"];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([
    { from: "bot", text: "Hi, I'm Lumi ✦ the studio assistant. Ask me anything — packages, portfolio, or booking." },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [msgs, open]);

  const send = async (text) => {
    const message = text.trim();
    if (!message || busy) return;
    setMsgs((m) => [...m, { from: "user", text: message }]);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          history: msgs.slice(-8).map((m) => ({ role: m.from === "user" ? "user" : "assistant", content: m.text })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      setMsgs((m) => [...m, { from: "bot", text: data.reply || FALLBACK_REPLIES[0], link: data.link || null }]);
    } catch {
      setMsgs((m) => [...m, { from: "bot", text: FALLBACK_REPLIES[0] }]);
    } finally {
      setBusy(false);
    }
  };

  const panel = (
    <motion.div
      className="chat-panel"
      role="dialog"
      aria-label="Studio assistant chat"
      initial={reduce ? false : { opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduce ? undefined : { opacity: 0, y: 24, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
    >
      <header className="chat-head">
        <div className="chat-ava" aria-hidden="true">✦</div>
        <div>
          <b>Lumi — Studio Assistant</b>
          <small>Typically replies instantly</small>
        </div>
        <button className="chat-x" aria-label="Close chat" onClick={() => setOpen(false)}>✕</button>
      </header>

      <div className="chat-body" ref={scrollRef} aria-live="polite">
        {msgs.map((m, i) => (
          <div key={i} className={`chat-msg ${m.from}`}>
            <div className="chat-bubble">
              {m.text}
              {m.link && (
                <Link className="chat-link" to={m.link.to} onClick={() => setOpen(false)}>
                  {m.link.label} →
                </Link>
              )}
            </div>
          </div>
        ))}
        {busy && <div className="chat-msg bot"><div className="chat-bubble chat-typing">Lumi is typing…</div></div>}
        {msgs.length <= 1 && (
          <div className="chat-sugs">
            {SUGGESTIONS.map((s) => (
              <button key={s} className="chat-sug" onClick={() => send(s)}>{s}</button>
            ))}
          </div>
        )}
      </div>

      <form
        className="chat-form"
        onSubmit={(e) => { e.preventDefault(); send(input); }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about packages, booking…"
          aria-label="Message the assistant"
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
            if (e.key === "Enter") { e.preventDefault(); send(input); }
          }}
        />
        <button className="chat-send" aria-label="Send message" disabled={busy}>➤</button>
      </form>
    </motion.div>
  );

  return (
    <>
      <AnimatePresence>{open && panel}</AnimatePresence>
      {!open && (
        <motion.button
          className="chat-fab"
          aria-label="Open studio assistant chat"
          onClick={() => setOpen(true)}
          whileHover={reduce ? undefined : { scale: 1.06, y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12Z" strokeLinejoin="round" />
            <circle cx="9" cy="12" r="0.6" fill="currentColor" />
            <circle cx="13" cy="12" r="0.6" fill="currentColor" />
            <circle cx="17" cy="12" r="0.6" fill="currentColor" />
          </svg>
          <span className="chat-fab-dot" />
        </motion.button>
      )}
    </>
  );
}
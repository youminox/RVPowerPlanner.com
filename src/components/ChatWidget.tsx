"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

type Msg = { id: string; role: "user" | "assistant"; content: string };

const K_MSG = "rvpp_chat_messages";
const K_SESS = "rvpp_chat_session";
const K_TEASER = "rvpp_teaser";
const QUICK = [
  "How many nights on 200Ah LiFePO4?",
  "Battery vs. 200W solar panel?",
  "Can I run Starlink & a 12V fridge?",
  "Best 30A RV power station?",
];

let idSeq = 0;
const makeId = (p: string) => `${p}${Date.now().toString(36)}${(idSeq++).toString(36)}`;

function getVisitorId(): string {
  try {
    let id = localStorage.getItem("rvpp_vid");
    if (!id) {
      id = `v_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
      localStorage.setItem("rvpp_vid", id);
    }
    return id;
  } catch {
    return "anon";
  }
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [welcome, setWelcome] = useState(
    "Hi! I'm your RVPowerPlanner AI assistant. Ask me how many off-grid nights your battery bank can handle, or whether adding a battery or solar panel gives you better ROI."
  );
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);

  useEffect(() => {
    const restore = requestAnimationFrame(() => {
      try {
        const m = localStorage.getItem(K_MSG);
        const s = localStorage.getItem(K_SESS);
        if (m) setMsgs(JSON.parse(m));
        if (s) setSessionId(s);
      } catch {
        // noop
      }
    });

    let t: ReturnType<typeof setTimeout> | undefined;
    let t2: ReturnType<typeof setTimeout> | undefined;
    try {
      if (!sessionStorage.getItem(K_TEASER)) {
        t = setTimeout(() => {
          setTeaser(true);
          sessionStorage.setItem(K_TEASER, "1");
          t2 = setTimeout(() => setTeaser(false), 8000);
        }, 12000);
      }
    } catch {
      // noop
    }

    const openEv = (ev: Event) => {
      setOpen(true);
      const detail = (ev as CustomEvent<{ prompt?: string }>).detail;
      if (detail?.prompt) setInput(detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, openEv);
    return () => {
      cancelAnimationFrame(restore);
      if (t) clearTimeout(t);
      if (t2) clearTimeout(t2);
      window.removeEventListener(OPEN_CHAT_EVENT, openEv);
    };
  }, []);

  useEffect(() => {
    if (!open || loaded.current) return;
    loaded.current = true;
    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((c) => {
        if (c.is_enabled === false) setEnabled(false);
        if (c.welcome_message) setWelcome(c.welcome_message);
      })
      .catch(() => {});
  }, [open]);

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, loading, open]);

  async function send(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;
    const userMsg: Msg = { id: makeId("u_"), role: "user", content: clean };
    const next = [...msgs, userMsg];
    setMsgs(next);
    setInput("");
    setLoading(true);
    try {
      localStorage.setItem(K_MSG, JSON.stringify(next.slice(-30)));
    } catch {
      // noop
    }

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "chat",
          session_id: sessionId,
          visitor_id: getVisitorId(),
          page_url: window.location.href,
          messages: next.slice(-12).map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      if (data.session_id && !sessionId) {
        setSessionId(data.session_id);
        try {
          localStorage.setItem(K_SESS, data.session_id);
        } catch {
          // noop
        }
      }
      const reply = data.reply || "Sorry, I could not generate a response right now. Please try again.";
      const updated = [...next, { id: makeId("a_"), role: "assistant" as const, content: reply }];
      setMsgs(updated);
      try {
        localStorage.setItem(K_MSG, JSON.stringify(updated.slice(-30)));
      } catch {
        // noop
      }
    } catch {
      setMsgs((prev) => [
        ...prev,
        { id: makeId("e_"), role: "assistant", content: "Connection error. Please try again in a moment." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send(input);
  }

  if (!enabled) return null;

  return (
    <div className="fixed bottom-20 right-4 z-50 md:bottom-5 md:right-5">
      {teaser && !open && (
        <div className="mb-3 max-w-[260px] rounded-2xl border border-[var(--line)] bg-white p-3.5 text-xs text-rvink shadow-xl">
          <p className="font-bold">Planning a boondocking trip?</p>
          <p className="mt-1 text-[var(--muted)]">Ask our AI to size your RV battery bank and solar panels.</p>
        </div>
      )}

      {open && (
        <div
          className="mb-3 flex h-[480px] w-[min(92vw,370px)] flex-col overflow-hidden rounded-3xl border border-[var(--line)] bg-white shadow-2xl"
          role="dialog"
          aria-label="RVPowerPlanner AI Assistant"
        >
          <div className="flex items-center justify-between bg-[#08131A] px-4 py-3.5 text-white">
            <div>
              <p className="font-display text-sm font-extrabold">RVPowerPlanner AI</p>
              <p className="text-[0.7rem] text-rvlime">Off-Grid Power & Solar Advisor</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-full p-1.5 text-white/70 hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-rvsky/40 p-4 text-sm" data-lenis-prevent>
            <div className="rounded-2xl rounded-tl-sm bg-white p-3.5 text-rvink shadow-sm">{welcome}</div>

            {msgs.length === 0 && (
              <div className="flex flex-wrap gap-1.5">
                {QUICK.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => send(q)}
                    className="rounded-full border border-rvteal/30 bg-white px-3 py-1.5 text-xs font-semibold text-rvtealdeep hover:bg-rvsky"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {msgs.map((m) => (
              <div
                key={m.id}
                className={`max-w-[85%] rounded-2xl p-3 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto rounded-tr-sm bg-rvteal text-white"
                    : "rounded-tl-sm bg-white text-rvink shadow-sm"
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && <div className="text-xs text-[var(--muted)]">Calculating...</div>}
            <div ref={end} />
          </div>

          <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-[var(--line)] bg-white p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about batteries, solar, or watts..."
              className="flex-1 rounded-xl border border-[var(--line)] px-3 py-2 text-sm text-rvink focus:outline-none focus:ring-2 focus:ring-rvteal"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-rvteal px-4 py-2 font-display text-xs font-bold text-white disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          setTeaser(false);
        }}
        aria-label={open ? "Close RV Power AI Chat" : "Open RV Power AI Chat"}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-rvteal text-white shadow-xl transition hover:scale-105 hover:bg-rvtealdeep"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </button>
    </div>
  );
}

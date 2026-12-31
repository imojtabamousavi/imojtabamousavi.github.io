import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { Fan, Phone, h3, pill, src } from "./YekzanSections";

const ease = [0.22, 1, 0.36, 1];
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Tabs({ items, active, onPick, label, className = "" }) {
  return <div role="group" aria-label={label} className={`flex flex-wrap gap-2 ${className}`}>{items.map((x, i) => <button key={x.name} type="button" aria-pressed={i === active} onClick={() => onPick(i)} className={`${pill} ${i === active ? "border-transparent bg-foreground text-background" : "border-foreground/20 hover:border-foreground/60"}`}>{x.name}</button>)}</div>;
}

/* A value from 0 to 1 that follows scrolling until the visitor takes over. */
function useScrollValue(still = 1) {
  const box = useRef(null), taken = useRef(false);
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (calm()) { setValue(still); return; }
    let frame = 0;
    const read = () => {
      frame = 0;
      if (taken.current || !box.current) return;
      const vh = window.innerHeight;
      setValue(Math.max(0, Math.min(1, (vh * 0.72 - box.current.getBoundingClientRect().top) / (vh * 0.62))));
    };
    const onScroll = () => { frame = frame || requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, [still]);
  return [box, value, (v) => { taken.current = true; setValue(v); }];
}

/* Two versions of the same screen with a line you can drag. */
function WipeStage({ before, after, labels, name, className = "", start = 50 }) {
  const [at, setAt] = useState(start);
  const box = useRef(null), on = useRef(false);
  const read = (e) => { const r = box.current.getBoundingClientRect(); setAt(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100))); };
  const stop = () => { on.current = false; };
  return <div ref={box} className={`ci-wipe ${className}`} style={{ "--at": `${at}%` }} onPointerDown={(e) => { if (e.button) return; on.current = true; if (e.pointerType === "mouse") { e.currentTarget.setPointerCapture(e.pointerId); read(e); } }} onPointerMove={(e) => { if (on.current) read(e); }} onPointerUp={stop} onPointerCancel={stop}>
    <img src={src(after)} alt={`${name}, ${labels[1].toLowerCase()}`} draggable={false} />
    <div className="ci-wipe-top"><img src={src(before)} alt={`${name}, ${labels[0].toLowerCase()}`} draggable={false} /></div>
    <span className="ci-tag" style={{ left: 14, opacity: at > 22 ? 1 : 0 }}>{labels[0]}</span>
    <span className="ci-tag" style={{ right: 14, opacity: at < 78 ? 1 : 0 }}>{labels[1]}</span>
    <input type="range" min="0" max="100" value={Math.round(at)} onChange={(e) => setAt(Number(e.target.value))} aria-label={`${name}: slide between ${labels[0].toLowerCase()} and ${labels[1].toLowerCase()}`} />
    <i className="ci-grip" aria-hidden="true"><ArrowLeft className="h-4 w-4" /><ArrowRight className="h-4 w-4" /></i>
  </div>;
}

export function Wipe({ section }) {
  const [active, setActive] = useState(0);
  const item = section.items[active];
  const phone = section.frame === "phone";
  const stage = <WipeStage key={item.before} name={item.name} before={item.before} after={item.after} labels={section.labels} start={section.start} className={phone ? "" : section.frame === "wide" ? "is-wide" : "is-window"} />;
  const words = <div aria-live="polite">{item.title && <h3 className={h3}>{item.title}</h3>}{item.body && <p className="mt-4 max-w-xl text-base md:text-[17px] leading-relaxed text-foreground/80">{item.body}</p>}</div>;
  return <>
    <p className="case-prose mb-10">{section.intro}</p>
    {phone ? <div className="ci-panel ci-split rounded-xl border border-border" style={{ "--tint": section.tint }}>
      <Phone plain>{stage}</Phone>
      <div className="self-center">{section.items.length > 1 && <Tabs items={section.items} active={active} onPick={setActive} label="Screen" className="mb-9" />}{words}</div>
    </div> : <>
      {section.items.length > 1 && <Tabs items={section.items} active={active} onPick={setActive} label="Screen" className="mb-6" />}
      {section.frame === "wide" ? stage : <div className="ci-panel rounded-xl" style={{ background: section.tint }}>{stage}</div>}
      {item.body && <div className="mt-8">{words}</div>}
    </>}
  </>;
}

/* ---------- Lumenswap ---------- */
const HOPS = [["XLM", "#5ccb5f"], ["LSP", "#f0b429"], ["USDC", "#e8663d"], ["AQUA", "#a56bd6"]];

export function SwapRoutes({ section }) {
  const [v, setV] = useState(36);
  const amount = 0.1 * Math.pow(100, v / 100);
  const shown = amount < 1 ? amount.toFixed(2) : amount.toFixed(1);
  const smart = amount >= 1;
  const routes = !smart ? 0 : amount < 2 ? 2 : amount < 5 ? 3 : 4;
  const y = (i) => 210 + (i - (routes - 1) / 2) * 92;
  return <>
    <p className="case-prose mb-10">{section.intro}</p>
    <div className="ls-swap rounded-xl">
      <div className="ls-card">
        <div className="ls-field"><span>From</span><div><strong>{shown}</strong><b><i style={{ background: "#f7931a" }}>₿</i>BTC</b></div></div>
        <ArrowDown className="mx-auto my-2 h-5 w-5 text-[#1e40ec]" aria-hidden="true" />
        <div className="ls-field"><span>To (estimated)</span><div><strong>{(Number(shown) * 12).toFixed(1)}</strong><b><i style={{ background: "#627eea" }}>Ξ</i>ETH</b></div></div>
        <p className="mt-2 text-right text-sm text-[#656872]">1 BTC = 12 ETH</p>
        <div className={`ls-go ${smart ? "is-smart" : ""}`}><span>Swap</span></div>
        <div className="ls-line"><span>Smart routing</span>{smart ? <em>Best rate</em> : <span>Not needed</span>}</div>
      </div>
      <div className="ls-map">
        <svg viewBox="0 0 560 420" role="img" aria-label={smart ? `The trade splits across ${routes} routes` : "The trade takes one direct route"}>
          <path d="M70 210 H490" className={`ls-direct ${smart ? "is-off" : ""}`} />
          {HOPS.map(([name, color], i) => { const on = i < routes, py = on ? y(i) : 210; const d = `M70 210 C150 210 170 ${py} 280 ${py} S410 210 490 210`; return <g key={name} style={{ opacity: on ? 1 : 0 }} className="ls-route"><path d={d} stroke={color} className="ls-pipe" style={{ d: `path("${d}")` }} /><path d={d} className="ls-flow" style={{ d: `path("${d}")` }} /><g style={{ transform: `translate(280px, ${py}px)` }} className="ls-hop"><circle r="27" fill="#0b1f6b" stroke={color} strokeWidth="3" /><text>{name}</text></g></g>; })}
          <g className="ls-end"><circle cx="70" cy="210" r="42" fill="#f7931a" /><text x="70" y="210">BTC</text><circle cx="490" cy="210" r="42" fill="#627eea" /><text x="490" y="210">ETH</text></g>
        </svg>
        <label htmlFor="ls-amount" className="ls-label">Drag to trade more</label>
        <input id="ls-amount" type="range" min="0" max="100" value={v} onChange={(e) => setV(Number(e.target.value))} aria-valuetext={`${shown} BTC`} />
        <p aria-live="polite" className="ls-say">{smart ? `Big enough to move the price, so it splits across ${routes} routes. The button lights up to tell you.` : "Small trades go straight through."}</p>
      </div>
    </div>
    <p className="mt-4 text-sm text-muted-foreground">{section.note}</p>
  </>;
}

/* Board behind, detail in front, the dialog on top. The stack leans towards the cursor. */
export function ProductDeck({ section }) {
  const [active, setActive] = useState(0);
  const [lean, setLean] = useState([0, 0]);
  const reduced = useReducedMotion();
  const p = section.products[active];
  const layer = (depth) => ({ transform: `translate(${lean[0] * depth}px, ${lean[1] * depth}px)` });
  return <>
    <p className="case-prose mb-10">{section.intro}</p>
    {section.products.length > 1 && <Tabs items={section.products} active={active} onPick={setActive} label="Product" className="mb-6" />}
    <div className={`ls-deck rounded-xl ${section.flip ? "is-flip" : ""} ${section.blue ? "is-blue" : ""}`} onPointerMove={(e) => { if (reduced || e.pointerType === "touch") return; const r = e.currentTarget.getBoundingClientRect(); setLean([((e.clientX - r.left) / r.width - 0.5) * 2, ((e.clientY - r.top) / r.height - 0.5) * 2]); }} onPointerLeave={() => setLean([0, 0])}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div key={p.name} className="ls-stack" exit={reduced ? undefined : { opacity: 0, transition: { duration: 0.18 } }}>
          {[["ls-back", p.board, -10, 0], ["ls-front", p.detail, 8, 0.08], ["ls-dialog", p.dialog, 24, 0.18]].map(([cls, image, depth, delay]) => <div key={cls} className={cls} style={layer(depth)}><motion.img src={src(image)} alt={cls === "ls-front" ? p.alt : ""} initial={reduced ? false : { opacity: 0, y: 46 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay, ease }} /></div>)}
        </motion.div>
      </AnimatePresence>
    </div>
    <div aria-live="polite" className="mt-8"><h3 className={h3}>{p.title}</h3><p className="mt-3 max-w-2xl text-base md:text-[17px] leading-relaxed text-foreground/80">{p.body}</p></div>
  </>;
}

export function LusiFan({ section }) {
  return <>
    <p className="case-prose mb-10">{section.intro}</p>
    <div className="yz-talk ls-lusi rounded-xl border border-border">
      <Fan items={section.items} label={section.title} step={88} className="ls-lusi-fan" render={(s) => <img src={src(s.image)} alt={s.alt} draggable={false} className="block w-full rounded-2xl" />} />
    </div>
  </>;
}

/* ---------- Emonshi ---------- */
/* The same product seen by two people. Choosing a need lights up the part that answers it. */
export function RoleSwitch({ section }) {
  const [role, setRole] = useState(0);
  const [need, setNeed] = useState(0);
  const reduced = useReducedMotion();
  const r = section.roles[role], n = r.needs[need];
  return <>
    <p className="case-prose mb-10">{section.intro}</p>
    <div className="em-roles rounded-xl border border-border">
      <Tabs items={section.roles} active={role} onPick={(i) => { setRole(i); setNeed(0); }} label="Role" />
      <div className="em-role-grid">
        <div className="em-flip" style={{ perspective: 1800 }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={r.name} className="em-shot" initial={reduced ? false : { rotateY: 80, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }} exit={reduced ? undefined : { rotateY: -80, opacity: 0 }} transition={{ duration: 0.32, ease: "easeOut" }}>
              <img src={src(r.image)} alt={r.alt} />
              <i className="em-light" aria-hidden="true" style={{ left: `${n.x}%`, top: `${n.y}%`, width: `${n.w}%`, height: `${n.h}%` }} />
            </motion.div>
          </AnimatePresence>
        </div>
        <div>
          <h3 className={h3}>{r.person}</h3><p className="mt-1 text-sm text-muted-foreground">{r.job}</p>
          <div className="em-needs">{r.needs.map((x, i) => <button key={x.title} type="button" aria-pressed={i === need} onClick={() => setNeed(i)} onPointerEnter={(e) => { if (e.pointerType === "mouse") setNeed(i); }}><strong>{x.title}</strong><span>{x.body}</span></button>)}</div>
        </div>
      </div>
    </div>
  </>;
}

export function DayTimeline({ section }) {
  const [box, v, take] = useScrollValue(1);
  const p = v * 100;
  const day = Math.max(1, Math.round(p < 30.7 ? (p / 30.7) * 10 : p < 76.9 ? 10 + ((p - 30.7) / 46.2) * 10 : 20 + ((p - 76.9) / 23.1) * 20));
  const busy = section.tasks.filter((t) => p >= t.from - 0.5 && p <= t.to + 0.5);
  return <>
    <p className="case-prose mb-10">{section.intro}</p>
    <div ref={box} className="em-time rounded-xl border border-border">
      <div className="em-time-head"><p className="em-dayno">Day {day}</p><p className="text-lg text-muted-foreground">{busy.map((t) => t.name).join(", ") || "Handing over"}</p></div>
      <div className="em-lanes">
        {section.tasks.map((t) => <div key={t.name} className="em-lane"><div className="em-task" style={{ left: `${t.from}%`, width: `${t.to - t.from}%`, "--c": t.color, "--f": `${Math.max(0, Math.min(100, ((p - t.from) / (t.to - t.from)) * 100))}%` }}><span className={t.from > 60 ? "is-end" : ""}>{t.name}</span></div></div>)}
        <i className="em-now" style={{ left: `${p}%` }} aria-hidden="true" />
      </div>
      <label htmlFor="em-day" className="sr-only">Day of the project</label>
      <input id="em-day" type="range" min="0" max="100" value={Math.round(p)} aria-valuetext={`Day ${day}`} onChange={(e) => take(e.target.value / 100)} />
    </div>
  </>;
}

/* ---------- My Cowork Cafe ---------- */
export function BookTable({ section }) {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const reduced = useReducedMotion();
  const last = section.steps.length - 1;
  const s = section.steps[step];
  const go = (to) => { setDir(to > step ? 1 : -1); setStep(Math.max(0, Math.min(last, to))); };
  const lines = section.steps.slice(0, step + 1).filter((x) => x.line);
  return <>
    <p className="case-prose mb-10">{section.intro}</p>
    <div className="cw-book rounded-xl">
      <div className="cw-phone"><Phone plain>
        <AnimatePresence initial={false} custom={dir}>
          <motion.div key={s.image} custom={dir} style={{ position: "absolute", inset: 0 }} variants={{ in: (d) => ({ x: `${d * 100}%` }), on: { x: 0 }, out: (d) => ({ x: `${d * -30}%`, opacity: 0.4 }) }} initial={reduced ? false : "in"} animate="on" exit={reduced ? undefined : "out"} transition={{ duration: 0.42, ease }}><img src={src(s.image)} alt={s.title} /></motion.div>
        </AnimatePresence>
      </Phone></div>
      <div className="cw-words">
        <div className="cw-steps" role="group" aria-label="Booking steps">{section.steps.map((x, i) => <button key={x.image} type="button" aria-label={x.title} aria-current={i === step ? "step" : undefined} onClick={() => go(i)} className={i <= step ? "is-done" : ""} />)}</div>
        <div aria-live="polite" className="cw-copy"><h3 className={h3}>{s.title}</h3><p className="mt-4 text-base md:text-[17px] leading-relaxed">{s.body}</p></div>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous step" disabled={!step} onClick={() => go(step - 1)} className="yz-arrow"><ArrowLeft className="h-5 w-5" /></button>
          <button type="button" onClick={() => go(step === last ? 0 : step + 1)} className="cw-next">{step === last ? "Book again" : s.next}</button>
        </div>
      </div>
      <div className="cw-paper" aria-hidden="true">
        <div className="cw-slot" />
        <div className="cw-receipt">
          <p className="cw-shop">My Cowork Cafe</p>
          <AnimatePresence initial={false}>{lines.map((x) => <motion.div key={x.image} className="cw-line" initial={reduced ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reduced ? undefined : { height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }}><div><span>{x.line[0]}</span><b>{x.line[1]}</b></div></motion.div>)}</AnimatePresence>
          {step === last && <motion.p className="cw-stamp" initial={reduced ? false : { scale: 2.2, opacity: 0, rotate: -24 }} animate={{ scale: 1, opacity: 1, rotate: -9 }} transition={{ delay: 0.45, duration: 0.28, ease: "easeIn" }}>Reserved</motion.p>}
        </div>
      </div>
    </div>
  </>;
}

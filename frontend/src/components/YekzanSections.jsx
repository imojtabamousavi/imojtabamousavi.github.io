import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const src = (name) => `img/${/^(cw|ls|em)-/.test(name) ? name : `yz-${name}`}.webp`;
export const h3 = "font-heading text-2xl md:text-3xl font-medium tracking-tight";
export const pill = "inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

export function Phone({ children, className = "", plain = false }) {
  return <div className={`yz-phone ${plain ? "is-plain" : ""} ${className}`}><div className="yz-screen">{children}</div></div>;
}

/* One phone, three life stages. The ring repeats the app's own cycle ring, split by what research showed. */
export function LifeModes({ section }) {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const mode = section.modes[active];
  let start = 0;
  const arcs = section.modes.map((m) => { const arc = { ...m, start }; start += m.share; return arc; });
  return <>
    <p className="case-prose mb-10">{section.intro}</p>
    <div className="yz-modes rounded-xl border border-border" style={{ "--mode": mode.color }}>
      <div className="yz-stage">
        <svg viewBox="0 0 520 520" className="yz-ring" aria-hidden="true">
          {arcs.map((a, i) => <circle key={a.name} cx="260" cy="260" r="238" pathLength="100" stroke={a.color} strokeDasharray={`${a.share - 2.4} 100`} strokeDashoffset={-a.start - 1.2} className={i === active ? "is-on" : ""} onClick={() => setActive(i)} />)}
        </svg>
        <Phone>
          <AnimatePresence initial={false}>
            <motion.div key={mode.name} className={mode.long ? "yz-pan" : ""} style={{ position: "absolute", inset: 0 }} initial={reduced ? false : { opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={reduced ? undefined : { opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
              <img src={src(mode.image)} alt={mode.alt} />
            </motion.div>
          </AnimatePresence>
        </Phone>
      </div>
      <div className="yz-side">
        <div role="group" aria-label="Life stage" className="flex flex-wrap gap-2">
          {section.modes.map((m, i) => <button key={m.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className={`${pill} ${i === active ? "border-transparent bg-foreground text-background" : "border-foreground/20 hover:border-foreground/60"}`}><span className="h-2.5 w-2.5 rounded-full" style={{ background: m.color }} />{m.name}</button>)}
        </div>
        <motion.div key={mode.name} aria-live="polite" initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <p className="mt-9 font-heading text-5xl md:text-6xl font-medium tracking-[-0.05em]">{mode.share}%</p>
          <p className="mt-2 text-muted-foreground">{section.shareLabel}</p>
          <h3 className={`${h3} mt-8`}>{mode.persona}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{mode.role}</p>
          <p className="mt-4 leading-relaxed text-foreground/80">{mode.need}</p>
          <p className="mt-6 border-t border-foreground/15 pt-5 leading-relaxed text-foreground/80">{mode.design}</p>
        </motion.div>
      </div>
    </div>
  </>;
}

/* A row of real screens that slides sideways. Long screens pan on hover. */
export function Filmstrip({ section }) {
  const row = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = () => { const r = row.current; if (r) setEdge({ start: r.scrollLeft < 8, end: r.scrollLeft + r.clientWidth > r.scrollWidth - 8 }); };
  useEffect(() => { update(); window.addEventListener("resize", update); return () => window.removeEventListener("resize", update); }, []);
  const move = (dir) => row.current.scrollBy({ left: dir * Math.max(280, row.current.clientWidth * 0.7), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  return <>
    <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
      <p className="case-prose">{section.intro}</p>
      <div className="flex gap-2">
        <button type="button" aria-label="Previous screens" disabled={edge.start} onClick={() => move(-1)} className="yz-arrow"><ArrowLeft className="h-5 w-5" /></button>
        <button type="button" aria-label="Next screens" disabled={edge.end} onClick={() => move(1)} className="yz-arrow"><ArrowRight className="h-5 w-5" /></button>
      </div>
    </div>
    <ol ref={row} onScroll={update} className="yz-strip" tabIndex={0} aria-label={section.title}>
      {section.screens.map((s, i) => <li key={s.image}>
        <Phone plain={section.plain}><div className={s.long ? "yz-pan" : ""}><img src={src(s.image)} alt={s.alt} loading="lazy" /></div></Phone>
        <p className="mt-5 font-heading text-lg font-medium">{section.numbered && <span className="mr-2 text-muted-foreground">{i + 1}</span>}{s.title}</p>
        {s.body && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.body}</p>}
      </li>)}
    </ol>
  </>;
}

/* Cards you can drag sideways. The fan loops, so there is always a card on both sides. */
export function Fan({ items, label, render, className = "", step = 82, children }) {
  const count = items.length;
  const [pos, setPos] = useState(0);
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ on: false, moved: false, x: 0, from: 0 });
  const current = items[((Math.round(pos) % count) + count) % count];
  const move = (by) => setPos((p) => Math.round(p) + by);
  const onMove = (e) => {
    const d = drag.current;
    if (!d.on) return;
    if (!e.buttons) { d.on = false; return; }
    const dx = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(dx) < 6) return;
      d.moved = true; e.currentTarget.setPointerCapture(e.pointerId); setDragging(true);
    }
    setPos(d.from - dx / (e.currentTarget.firstElementChild.offsetWidth * 0.82));
  };
  const onUp = (e) => {
    const d = drag.current;
    if (!d.on) return;
    d.on = false;
    if (!d.moved) return;
    const dx = e.clientX - d.x;
    let to = Math.round(pos);
    if (to === d.from && Math.abs(dx) > 40) to -= Math.sign(dx);
    setDragging(false); setPos(to);
  };
  return <>
    {children?.(current)}
    <div role="group" aria-label={label} className={`yz-fan ${dragging ? "is-drag" : ""} ${className}`} onPointerDown={(e) => { if (!e.button) drag.current = { on: true, moved: false, x: e.clientX, from: Math.round(pos) }; }} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
      {items.map((item, i) => {
        const lap = Math.floor((i - pos + count / 2) / count), off = i - pos - lap * count, far = Math.abs(off), hidden = far > 2.5;
        return <button key={`${item.image}${lap}`} type="button" aria-label={item.title} aria-current={far < 0.5 ? "true" : undefined} aria-hidden={hidden || undefined} tabIndex={hidden ? -1 : 0} className="yz-card" style={{ zIndex: 10 - Math.round(far), opacity: hidden ? 0 : 1, pointerEvents: hidden ? "none" : undefined, transform: `translate(${off * step - 50}%, ${off * off * 3.2}%) rotate(${off * 6}deg) scale(${1 - far * 0.09})` }} onClick={(e) => { if (!(e.detail && drag.current.moved)) move(Math.round(off)); }}>{render(item)}</button>;
      })}
    </div>
    <div className="yz-told">
      <button type="button" aria-label="Previous" onClick={() => move(-1)} className="yz-arrow border-foreground/20"><ArrowLeft className="h-5 w-5" /></button>
      <div aria-live="polite" className="yz-told-text"><h3 className={h3}>{current.title}</h3>{current.body && <p className="mt-3 leading-relaxed text-foreground/80">{current.body}</p>}</div>
      <button type="button" aria-label="Next" onClick={() => move(1)} className="yz-arrow border-foreground/20"><ArrowRight className="h-5 w-5" /></button>
    </div>
  </>;
}

/* The specialist conversation, told through the real screens. */
export function TapThrough({ section }) {
  const reduced = useReducedMotion();
  return <>
    <p className="case-prose mb-10">{section.intro}</p>
    <div className="yz-talk rounded-xl border border-border">
      <Fan items={section.order.map((id) => section.screens[id])} label={section.title} render={(s) => <Phone><img src={src(s.image)} alt={s.alt} draggable={false} /></Phone>}>
        {(s) => <motion.p key={s.image} className="yz-say font-heading text-xl md:text-[26px] font-medium tracking-tight" initial={reduced ? false : { opacity: 0, y: 14, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>{s.say}</motion.p>}
      </Fan>
    </div>
  </>;
}

/* Afternoon turns to 3 a.m. Scrolling moves the clock until the visitor takes over. */
export function NightShift({ section }) {
  const box = useRef(null);
  const taken = useRef(false);
  const [night, setNight] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setNight(1); return; }
    let frame = 0;
    const read = () => {
      frame = 0;
      if (taken.current || !box.current) return;
      const r = box.current.getBoundingClientRect(), vh = window.innerHeight;
      setNight(Math.max(0, Math.min(1, (vh * 0.62 - r.top) / (vh * 0.75))));
    };
    const onScroll = () => { frame = frame || requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, []);
  const minutes = 15 * 60 + Math.round((night * 720) / 10) * 10;
  const hour = Math.floor(minutes / 60) % 24;
  const label = `${hour % 12 || 12}:${String(minutes % 60).padStart(2, "0")} ${hour < 12 ? "am" : "pm"}`;
  const light = Math.max(0, Math.min(1, (night - 0.3) / 0.35));
  return <div ref={box} className={`yz-night rounded-xl ${light > 0.45 ? "is-dark" : ""}`} style={{ "--n": night, "--l": light }}>
    <div className="yz-sky" aria-hidden="true"><i className="yz-dusk" /><i className="yz-deep" /><i className="yz-stars" /><i className="yz-sun" /><i className="yz-moon" /></div>
    <div className="yz-night-text">
      <p className="yz-clock" aria-hidden="true">{label}</p>
      <p className="mt-6 max-w-md text-base md:text-[17px] leading-relaxed">{section.intro}</p>
      <label htmlFor="yz-time" className="mt-10 block text-sm font-medium">Drag the time of day</label>
      <input id="yz-time" type="range" min="0" max="100" value={Math.round(night * 100)} aria-valuetext={label} onChange={(e) => { taken.current = true; setNight(e.target.value / 100); }} />
    </div>
    <Phone>
      <img src={src("day")} alt="YekZan home screen in light mode" />
      <img src={src("night")} alt="The same home screen in dark mode" style={{ position: "absolute", inset: 0, opacity: light }} />
    </Phone>
  </div>;
}

export function Results({ section }) {
  return <>
    <dl className="grid gap-10 md:grid-cols-3">{section.items.map((x) => <div key={x.label} className="border-t border-foreground/25 pt-6">
      <dt className="sr-only">{x.label}</dt>
      <dd><strong className="block font-heading text-4xl lg:text-5xl font-medium tracking-[-0.045em]">{x.value}</strong><span className="mt-4 block max-w-xs leading-relaxed text-muted-foreground">{x.label}</span></dd>
    </div>)}</dl>
  </>;
}

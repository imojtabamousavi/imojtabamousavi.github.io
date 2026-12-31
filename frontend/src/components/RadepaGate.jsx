import { motion } from "framer-motion";
import LockForm from "./LockForm";
import MoreCaseStudies from "./MoreCaseStudies";
import { useLock } from "@/lib/useLock";

const crew = ["#173d2a", "#f3c63b", "#fbf8ee", "#2f9e5b", "#101014"];
// Radepa's characters guard the page. They close their eyes while you type, and jump when the password is right.
export default function RadepaGate() {
  const { Case, gone, state, open, form, shake, reduced } = useLock("radepa", 1700);
  const shy = !open && state !== "wrong" && form.field.value.length > 0;
  return <main className="fg-main">
    {Case && <><Case /><MoreCaseStudies current="radepa" /></>}
    {!gone && <motion.section className="rg" aria-label="Radepa, private case study" data-open={open || undefined} initial={false} animate={{ opacity: open ? 0 : 1 }} transition={{ duration: reduced ? 0 : 0.5, delay: open && !reduced ? 1.1 : 0 }}>
      <motion.form className="fg-label rg-card" onSubmit={form.onSubmit} animate={shake} inert={open}><LockForm title="Radepa" state={state} field={form.field} /></motion.form>
      <div className="rg-crew" aria-hidden="true">{crew.map((c, i) => <motion.svg key={c} viewBox="0 0 100 100" initial={false} animate={{ y: open && !reduced ? [0, -90, 0, -46, 0] : 0 }} transition={{ duration: 1, delay: i * 0.06, ease: "easeInOut" }}>
        <polygon points="4,6 95,3 98,98 2,98" fill={c} />{[30, 70].map(x => <g key={x}><circle cx={x} cy="46" r="20" fill="#fff" /><circle cx={x + (2 - i) * 2.4} cy="38" r="9.5" fill="#141414" /></g>)}
        <g className="rg-lids" data-shut={shy || undefined}><rect x="8" y="25" width="84" height="42" fill={c} /><path d="M14 50q16 11 32 0M54 50q16 11 32 0" fill="none" stroke={c === "#101014" || c === "#173d2a" ? "#fff" : "#101014"} strokeWidth="4" strokeLinecap="round" /></g></motion.svg>)}</div>
    </motion.section>}
  </main>;
}

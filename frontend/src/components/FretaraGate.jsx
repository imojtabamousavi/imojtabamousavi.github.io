import { motion } from "framer-motion";
import LockForm from "./LockForm";
import MoreCaseStudies from "./MoreCaseStudies";
import { useLock } from "@/lib/useLock";

export default function FretaraGate() {
  const { Case, gone, state, open, form, shake, reduced } = useLock("fretara");
  const Door = side => <motion.div className={`fg-door fg-${side}`} aria-hidden="true" initial={false} animate={{ rotateY: open ? (side === "l" ? -112 : 112) : 0 }} transition={{ duration: reduced ? 0 : 1.35, delay: reduced ? 0 : 0.45, ease: [0.6, 0, 0.2, 1] }}>
    {[0, 1].map(i => <span key={i} className="fg-rod"><motion.i animate={{ rotate: open ? (side === "l" ? 80 : -80) : 0 }} transition={{ duration: reduced ? 0 : 0.4 }} /></span>)}
  </motion.div>;
  return <main className="fg-main">
    {Case && <><Case /><MoreCaseStudies current="fretara" /></>}
    {!gone && <motion.section className="fg" aria-label="Fretara, private case study" data-open={open || undefined} animate={shake}>
      {Door("l")}{Door("r")}
      <motion.form className="fg-label" onSubmit={form.onSubmit} animate={{ opacity: open ? 0 : 1, y: open ? 30 : 0 }} transition={{ duration: 0.3 }} inert={open}>
        <LockForm title="Fretara" state={state} field={form.field} />
      </motion.form>
    </motion.section>}
  </main>;
}

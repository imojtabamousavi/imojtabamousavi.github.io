import { motion } from "framer-motion";
import LockForm from "./LockForm";
import MoreCaseStudies from "./MoreCaseStudies";
import { useLock } from "@/lib/useLock";

// A building-site entrance: the barrier lifts when the password is right.
export default function VeGate() {
  const { Case, gone, state, open, form, shake, reduced } = useLock("ve", 2100);
  return <main className="fg-main">
    {Case && <><Case /><MoreCaseStudies current="ve-group" /></>}
    {!gone && <motion.section className="vg" aria-label="VE Group, private case study" data-open={open || undefined} initial={false} animate={{ opacity: open ? 0 : 1 }} transition={{ duration: reduced ? 0 : 0.6, delay: open && !reduced ? 1.45 : 0 }}>
      <div className="vg-hills" aria-hidden="true" /><div className="vg-fence" aria-hidden="true" /><div className="vg-ground" aria-hidden="true" />
      <motion.form className="fg-label vg-sign" onSubmit={form.onSubmit} animate={shake} inert={open}><LockForm title="VE Group" state={state} field={form.field} /></motion.form>
      <div className="vg-post" aria-hidden="true"><motion.i initial={false} animate={{ rotate: open ? -82 : 0 }} transition={{ duration: reduced ? 0 : 1.3, delay: reduced ? 0 : 0.25, ease: [0.5, 0, 0.2, 1] }} /><b data-on={open || undefined} /></div>
    </motion.section>}
  </main>;
}

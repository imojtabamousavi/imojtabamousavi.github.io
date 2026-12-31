import { ArrowUpRight, LockKeyhole } from "lucide-react";
import { useEffect, useRef } from "react";
import { tiltProjectCards } from "@/lib/tiltProjectCards";
import { caseStudies } from "@/data/caseStudies";

export function CaseStudyThumbnail({ study }) {
  if (!study.thumbnail) return <div className="aspect-[16/10] flex flex-col items-center justify-center gap-3 text-white" style={{ backgroundColor: study.thumbnailBackground }}><span className="font-heading text-3xl md:text-4xl font-semibold">{study.title}</span><span className="text-sm text-white/60">{study.intro}</span></div>;
  if (study.coverLayers) return <div role="img" aria-label={study.thumbnailAlt} className="relative aspect-[16/10] overflow-hidden" style={{ backgroundColor: study.coverBackground }}>
    {study.coverLayers.map((src, i) => <img key={src} src={src} alt="" loading="lazy" className="tilt-layer absolute inset-0 block w-full h-full object-contain" style={{ "--depth": study.coverLayers.length === 1 ? 2 : i + 1 }} />)}
  </div>;
  if (study.thumbnailStyle === "artwork") return <div className="aspect-[16/10] overflow-hidden" style={{ backgroundColor: study.thumbnailBackground }}><img src={study.thumbnail} alt={study.thumbnailAlt} loading="lazy" className="block w-full h-full object-contain" /></div>;
  return <div className="relative aspect-[16/10] overflow-hidden" style={{ backgroundColor: study.thumbnailBackground }}>
    <div className="absolute left-[9%] right-[9%] top-[18%] rounded-t-[clamp(12px,2vw,28px)] bg-white border-[3px] md:border-[5px] border-white shadow-2xl overflow-hidden tilt-window">
      <div className="h-5 md:h-7 flex items-center gap-1 px-3 bg-[#f8f8f8] border-b border-[#ededed]" aria-hidden="true"><span className="w-1.5 h-1.5 rounded-full bg-[#f56b61]"/><span className="w-1.5 h-1.5 rounded-full bg-[#f9c94e]"/><span className="w-1.5 h-1.5 rounded-full bg-[#60c86a]"/></div>
      <div className="overflow-hidden"><img src={study.thumbnail} alt={study.thumbnailAlt} loading="lazy" className="tilt-screen block w-full h-auto" /></div>
    </div>
  </div>;
}

const faces = ["#173d2a", "#f3c63b", "#fbf8ee", "#2f9e5b", "#101014"];
export const PrivateCover = ({ slug, wide }) => slug === "radepa"
  ? <div className={`rd-cover ${wide ? "aspect-[16/10] md:aspect-[16/6]" : "aspect-[16/10]"}`} aria-hidden="true"><b><LockKeyhole className="w-6 h-6" /> Radepa</b><div>{faces.map((c, i) => <svg key={c} viewBox="0 0 100 100"><polygon points="4,6 95,3 98,98 2,98" fill={c} />{[30, 70].map(x => <g key={x}><circle cx={x} cy="46" r="20" fill="#fff" /><circle cx={x + (2 - i) * 2.4} cy="40" r="9.5" fill="#141414" /></g>)}</svg>)}</div></div>
  : slug === "fretara"
  ? <div className="fg-cover aspect-[16/10]" aria-hidden="true">{[24, 45, 55, 76].map(x => <span key={x} style={{ left: `${x}%` }} />)}<b><LockKeyhole className="w-6 h-6" /> Fretara</b></div>
  : <div className="vg-cover aspect-[16/10]" aria-hidden="true"><i /><b><LockKeyhole className="w-6 h-6" /> VE Group</b></div>;

export default function CaseStudies() {
  const grid = useRef(null);
  useEffect(() => tiltProjectCards(grid.current), []);
  return <section id="case-studies" className="border-t border-border py-24 md:py-32 scroll-mt-16">
    <div className="max-w-[1400px] mx-auto px-6 md:px-10">
      <p className="label-mono text-muted-foreground mb-4">— Selected projects</p>
      <h2 className="font-heading font-medium tracking-[-0.03em] leading-[0.95] text-5xl sm:text-6xl mb-12 md:mb-16">Work, <span className="font-serif-display italic font-normal">in context.</span></h2>
      <div ref={grid} className="grid gap-6 md:grid-cols-2">
        <a href="#project-radepa" aria-label="Radepa case study, password needed" className="tilt-card md:col-span-2 group block rounded-xl border border-border overflow-hidden bg-card transition-colors hover:bg-accent/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">
          <PrivateCover slug="radepa" wide />
          <div className="p-6 md:p-8"><p className="label-mono text-muted-foreground mb-4">Private case study · 2026</p><div className="flex items-center justify-between gap-4"><h3 className="font-heading text-3xl md:text-4xl font-medium tracking-tight">Radepa</h3><ArrowUpRight aria-hidden="true" className="w-6 h-6" /></div><p className="text-muted-foreground leading-relaxed mt-3 max-w-lg">Password needed.</p></div>
        </a>
        <a href="#project-fretara" aria-label="Fretara case study, password needed" className="tilt-card group block rounded-xl border border-border overflow-hidden bg-card transition-colors hover:bg-accent/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">
          <PrivateCover slug="fretara" />
          <div className="p-6 md:p-8"><p className="label-mono text-muted-foreground mb-4">Private case study · 2026</p><div className="flex items-center justify-between gap-4"><h3 className="font-heading text-3xl md:text-4xl font-medium tracking-tight">Fretara</h3><ArrowUpRight aria-hidden="true" className="w-6 h-6" /></div><p className="text-muted-foreground leading-relaxed mt-3 max-w-lg">Password needed.</p></div>
        </a>
        <a href="#project-ve-group" aria-label="VE Group case study, password needed" className="tilt-card group block rounded-xl border border-border overflow-hidden bg-card transition-colors hover:bg-accent/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">
          <PrivateCover slug="ve-group" />
          <div className="p-6 md:p-8"><p className="label-mono text-muted-foreground mb-4">Private case study · 2026</p><div className="flex items-center justify-between gap-4"><h3 className="font-heading text-3xl md:text-4xl font-medium tracking-tight">VE Group</h3><ArrowUpRight aria-hidden="true" className="w-6 h-6" /></div><p className="text-muted-foreground leading-relaxed mt-3 max-w-lg">Password needed.</p></div>
        </a>
        {caseStudies.map(study => <a key={study.slug} href={`#project-${study.slug}`} aria-label={`${study.title} case study`} className="tilt-card group block rounded-xl border border-border overflow-hidden bg-card transition-colors hover:bg-accent/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">
          <CaseStudyThumbnail study={study} />
          <div className="p-6 md:p-8"><p className="label-mono text-muted-foreground mb-4">{study.eyebrow}</p><div className="flex items-center justify-between gap-4"><h3 className="font-heading text-3xl md:text-4xl font-medium tracking-tight">{study.title}</h3><ArrowUpRight aria-hidden="true" className="w-6 h-6" /></div><p className="text-muted-foreground leading-relaxed mt-3 max-w-lg">{study.description}</p></div>
        </a>)}
      </div>
    </div>
  </section>;
}

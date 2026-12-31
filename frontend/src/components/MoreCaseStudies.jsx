import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { caseStudies } from "@/data/caseStudies";
import { tiltProjectCards } from "@/lib/tiltProjectCards";
import { CaseStudyThumbnail, PrivateCover } from "./CaseStudies";

const all = [{ slug: "radepa", title: "Radepa", locked: true }, { slug: "fretara", title: "Fretara", locked: true }, { slug: "ve-group", title: "VE Group", locked: true }, ...caseStudies];

// The same ending on every case study: the next two projects, and a way back to all of them.
export default function MoreCaseStudies({ current }) {
  const grid = useRef(null), at = all.findIndex(x => x.slug === current), next = [1, 2].map(i => all[(at + i) % all.length]);
  useEffect(() => tiltProjectCards(grid.current), [current]);
  return <nav aria-label="More case studies" className="border-t border-border bg-background py-14 md:py-[68px]">
    <div className="max-w-[1200px] mx-auto px-6 md:px-10">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 mb-6 md:mb-8">
        <h2 className="font-heading font-medium tracking-[-0.03em] text-2xl md:text-[32px]">More case studies</h2>
        <a href="#case-studies" className="group inline-flex items-center gap-2 min-h-[44px] font-medium underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">See all <ArrowRight aria-hidden="true" className="w-4 h-4 transition-transform group-hover:translate-x-1" /></a>
      </div>
      <div ref={grid} className="grid gap-6 sm:grid-cols-2">
        {next.map(x => <a key={x.slug} href={`#project-${x.slug}`} aria-label={`${x.title} case study${x.locked ? ", password needed" : ""}`} className="tilt-card group block rounded-xl border border-border overflow-hidden bg-card transition-colors hover:bg-accent/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">
          {x.locked ? <PrivateCover slug={x.slug} /> : <CaseStudyThumbnail study={x} />}
          <div className="flex items-center justify-between gap-4 p-5 md:p-6"><div><h3 className="font-heading text-xl md:text-2xl font-medium tracking-tight">{x.title}</h3><p className="text-muted-foreground mt-1.5">{x.locked ? "Password needed." : x.description}</p></div><ArrowRight aria-hidden="true" className="w-6 h-6 flex-none transition-transform group-hover:translate-x-1" /></div>
        </a>)}
      </div>
    </div>
  </nav>;
}

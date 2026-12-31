import "@/App.css";
import { ThemeProvider } from "./components/ThemeProvider";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Values from "./components/Values";
import Work from "./components/Work";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CaseStudies from "./components/CaseStudies";
import CaseStudyPage from "./components/CaseStudyPage";
import FretaraGate from "./components/FretaraGate";
import VeGate from "./components/VeGate";
import RadepaGate from "./components/RadepaGate";
import { caseStudies } from "./data/caseStudies";
import { MotionConfig } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

function App() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onHashChange = () => { setHash(window.location.hash); };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);
  // The second pattern keeps links to the old addresses working.
  const slug = hash.match(/^#(?:project-|\/case-studies\/)(.+)$/)?.[1] ?? null;
  const lastSlug = useRef(null);
  // Changing page: open a case study at its top, or land on the homepage section that was asked for.
  useLayoutEffect(() => {
    if (lastSlug.current === slug) return;
    lastSlug.current = slug;
    const target = !slug && hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug, hash]);
  const study = slug ? caseStudies.find(item => item.slug === slug) : null;
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-foreground antialiased grain font-body" data-testid="app-root">
        <Navigation detailPage={Boolean(slug)} />
        {slug === "fretara" ? <FretaraGate /> : slug === "ve-group" ? <VeGate /> : slug === "radepa" ? <RadepaGate /> : slug ? <CaseStudyPage study={study} /> : <main>
          <Hero />
          <CaseStudies />
          <Work />
          <Values />
          <Testimonials />
          <Contact />
        </main>}
        <Footer />
      </div>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;

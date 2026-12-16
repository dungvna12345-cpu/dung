import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { CustomCursor } from './components/CustomCursor';
import { ShockwaveCanvas } from './components/ShockwaveCanvas';
import { Navbar } from './components/Navbar';
import { ScrollProgressRail } from './components/ScrollProgressRail';
import { StoryTimelineDock } from './components/StoryTimelineDock';
import { CurtainRevealStage } from './components/CurtainRevealStage';
import { HeroSection } from './components/HeroSection';
import { ObjectiveSection } from './components/ObjectiveSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { EducationSection } from './components/EducationSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { QuickCvModal } from './components/QuickCvModal';

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleJump = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleJumpTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FAF6F0] text-[#160E0E]">
      <ShockwaveCanvas />
      <CustomCursor />
      <Navbar onJump={handleJump} />
      <ScrollProgressRail onJump={handleJump} />
      <StoryTimelineDock onJump={handleJump} />

      <main className="relative">
        <div className="relative z-10">
          <HeroSection
            onJump={handleJump}
            onOpenCv={() => setCvModalOpen(true)}
          />
        </div>

        <CurtainRevealStage zIndex={20} className="-mt-16 overflow-hidden bg-[#FAF6F0]">
          <ObjectiveSection />
        </CurtainRevealStage>

        <CurtainRevealStage zIndex={30} allowSticky className="bg-[#A81622]">
          <SkillsSection />
        </CurtainRevealStage>

        <CurtainRevealStage zIndex={40} className="overflow-hidden bg-[#FAF6F0]">
          <ExperienceSection />
        </CurtainRevealStage>

        <CurtainRevealStage zIndex={50} allowSticky className="bg-[#FAF6F0]">
          <ProjectsSection />
        </CurtainRevealStage>

        <CurtainRevealStage zIndex={60} className="overflow-hidden bg-[#A81622]">
          <EducationSection />
        </CurtainRevealStage>
      </main>

      <CurtainRevealStage zIndex={70} className="overflow-hidden bg-[#660A12]">
        <ContactFooterSection
          onJumpTop={handleJumpTop}
          onOpenCv={() => setCvModalOpen(true)}
        />
      </CurtainRevealStage>

      <QuickCvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}

export default App;

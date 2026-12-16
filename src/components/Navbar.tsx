import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/cvData';

const NAV_LINKS = [
  { id: 'objective', label: 'Mục tiêu' },
  { id: 'skills', label: 'Kỹ năng' },
  { id: 'experience', label: 'Kinh nghiệm' },
  { id: 'projects', label: 'Dự án' },
  { id: 'education', label: 'Học vấn' },
];

export function Navbar({ onJump }: { onJump: (id: string) => void }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 no-print">
      <nav className="relative border-b border-[#B81D28]/15 bg-[#F8F4EC]/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-3.5 sm:px-10 lg:px-14">
          <button
            type="button"
            onClick={() => onJump('hero')}
            data-cursor="ĐẦU"
            className="group flex items-center gap-3 text-left focus:outline-none"
          >
            <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full ring-2 ring-[#A81622] transition-transform duration-300 group-hover:scale-105">
              <img
                src={PROFILE.heroCrimson}
                alt={PROFILE.fullName}
                className="h-full w-full scale-[1.45] translate-y-[8%] object-cover object-top transition-opacity duration-300 group-hover:opacity-0"
              />
              <img
                src={PROFILE.heroCream}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full scale-[1.45] translate-y-[8%] object-cover object-top opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
            </span>
            <span className="text-xs font-extrabold tracking-[0.14em] text-[#160E0E] uppercase transition-colors group-hover:text-[#A81622]">
              Lò Văn Dũng
            </span>
          </button>

          {/* Desktop Links — Always 100% legible over frosted Milky Cream */}
          <div className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onJump(item.id)}
                data-cursor="XEM"
                className="group relative py-1 text-xs font-bold tracking-[0.1em] text-[#171010] uppercase transition-colors hover:text-[#B81D28]"
              >
                <span>{item.label}</span>
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#B81D28] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full" />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onJump('contact')}
              data-cursor="LIÊN HỆ"
              className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-[#B81D28] bg-[#B81D28] px-5 py-2 text-[11px] font-bold tracking-[0.12em] text-[#F8F4EC] uppercase transition-colors duration-300 hover:text-[#B81D28]"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Liên hệ
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
              <span className="absolute inset-0 translate-y-full bg-[#F8F4EC] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label="Mở menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#B81D28]/30 bg-[#F8F4EC] text-[#B81D28] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Continuous Crimson Scroll Progress Hairline */}
        <motion.div
          style={{ scaleX, originX: 0 }}
          className="absolute right-0 bottom-0 left-0 h-[2.5px] bg-gradient-to-r from-[#B81D28] via-[#E12D39] to-[#720D15]"
        />
      </nav>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-b border-[#B81D28]/20 bg-[#F8F4EC]/95 px-6 py-5 backdrop-blur-xl lg:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onJump(item.id);
                  setMobileOpen(false);
                }}
                className="border-b border-[#B81D28]/10 pb-2 text-left text-sm font-bold tracking-wider text-[#171010] uppercase"
              >
                {item.label}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </header>
  );
}

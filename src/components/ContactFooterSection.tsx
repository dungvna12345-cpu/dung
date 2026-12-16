import { useRef, useState, type ReactNode } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy, FileText } from 'lucide-react';
import { PROFILE } from '../data/cvData';
import { useIsTouchOrMobile } from '../hooks/useTouchDevice';

function MagneticButton({
  children,
  onClick,
  className = '',
  cursorLabel,
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  cursorLabel?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 260, damping: 18 });
  const sy = useSpring(my, { stiffness: 260, damping: 18 });

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        mx.set((e.clientX - (rect.left + rect.width / 2)) * 0.25);
        my.set((e.clientY - (rect.top + rect.height / 2)) * 0.25);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      onClick={onClick}
      data-cursor={cursorLabel}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const CONTACT_ROWS = [
  {
    label: '01 / ĐIỆN THOẠI',
    value: PROFILE.phone,
    copyText: PROFILE.phone,
    href: PROFILE.phoneHref,
  },
  {
    label: '02 / EMAIL',
    value: PROFILE.email,
    copyText: PROFILE.email,
    href: PROFILE.emailHref,
  },
  {
    label: '03 / GITHUB',
    value: PROFILE.githubDisplay,
    copyText: PROFILE.githubUrl,
    href: PROFILE.githubUrl,
    external: true,
  },
  {
    label: '04 / ĐỊA CHỈ',
    value: PROFILE.location,
    copyText: PROFILE.location,
  },
];

function ContactRow({
  row,
  isCopied,
  isTouch,
  onCopy,
}: {
  row: (typeof CONTACT_ROWS)[number];
  isCopied: boolean;
  isTouch: boolean;
  onCopy: (label: string, text: string) => void;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const inCenter = useInView(rowRef, { margin: '-28% 0px -28% 0px' });
  const activeMobile = isTouch && inCenter;

  return (
    <div
      ref={rowRef}
      className={`group/row relative flex flex-col justify-between gap-4 overflow-hidden px-3 py-6 transition-colors duration-[400ms] hover:text-[#160E0E] sm:flex-row sm:items-center sm:px-6 ${
        activeMobile ? 'text-[#160E0E]' : ''
      }`}
    >
      <div
        className={`absolute inset-0 bg-[#FAF6F0] transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/row:translate-x-0 ${
          activeMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      />

      <div className="relative z-10">
        <div
          className={`font-mono text-[10px] font-bold tracking-[0.2em] opacity-75 group-hover/row:text-[#A81622] group-hover/row:opacity-100 ${
            activeMobile ? 'text-[#A81622] opacity-100' : ''
          }`}
        >
          {row.label}
        </div>
        <div className="text-roll-wrapper mt-1 text-xl font-extrabold sm:text-2xl">
          <span className="text-roll-primary">{row.value}</span>
          <span
            aria-hidden="true"
            className="text-roll-secondary text-[#A81622]"
          >
            {row.value}
          </span>
        </div>
      </div>

      <div className="relative z-10 flex items-center gap-3">
        <MagneticButton cursorLabel="COPY">
          <button
            type="button"
            onClick={() => onCopy(row.label, row.copyText)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 font-mono text-xs font-bold transition-colors duration-200 group-hover/row:border-[#A81622]/30 group-hover/row:text-[#160E0E] hover:!bg-[#A81622] hover:!text-[#FAF6F0] ${
              activeMobile
                ? 'border-[#A81622]/30 text-[#160E0E]'
                : 'border-[#FAF6F0]/40'
            }`}
          >
            {isCopied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Đã chép
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy
              </>
            )}
          </button>
        </MagneticButton>

        {row.href && (
          <MagneticButton cursorLabel="MỞ">
            <a
              href={row.href}
              target={row.external ? '_blank' : undefined}
              rel={row.external ? 'noopener noreferrer' : undefined}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs font-extrabold transition-colors duration-200 group-hover/row:bg-[#A81622] group-hover/row:text-[#FAF6F0] ${
                activeMobile
                  ? 'bg-[#A81622] text-[#FAF6F0]'
                  : 'bg-[#FAF6F0] text-[#660A12]'
              }`}
            >
              Mở ngay
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </MagneticButton>
        )}
      </div>
    </div>
  );
}

export function ContactFooterSection({
  onJumpTop,
  onOpenCv,
}: {
  onJumpTop: () => void;
  onOpenCv: () => void;
}) {
  const isTouch = useIsTouchOrMobile();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback handled cleanly
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <footer
      id="contact"
      data-polarity="red"
      className="relative overflow-hidden bg-[#660A12] pt-24 pb-12 text-[#FAF6F0] sm:pt-32"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#FAF6F0]/20 pb-8">
          <span className="text-xs font-extrabold tracking-[0.18em] text-[#FAF6F0]/80 uppercase">
            07 // SẴN SÀNG KẾT NỐI
          </span>

          <MagneticButton cursorLabel="XEM CV">
            <button
              type="button"
              onClick={onOpenCv}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#FAF6F0]/50 px-6 py-3 font-mono text-xs font-bold tracking-wider text-[#FAF6F0] uppercase transition-colors duration-300 hover:text-[#660A12]"
            >
              <span className="relative z-10 flex items-center gap-2">
                <FileText className="h-3.5 w-3.5" />
                Xem / In CV (PDF)
              </span>
              <span className="absolute inset-0 -translate-x-full bg-[#FAF6F0] transition-transform duration-300 ease-out group-hover:translate-x-0" />
            </button>
          </MagneticButton>
        </div>

        {/* Interactive Letter-Flip Monumental Signature */}
        <div className="py-12">
          <h2 className="flex flex-wrap text-[clamp(2.5rem,7vw,6.5rem)] font-black leading-[0.95] tracking-[-0.04em]">
            {Array.from('LÒ VĂN DŨNG').map((ch, idx) =>
              ch === ' ' ? (
                <span key={idx} className="w-[0.3em]" />
              ) : (
                <motion.span
                  key={idx}
                  whileHover={{
                    y: -16,
                    scale: 1.12,
                    rotate: idx % 2 === 0 ? -6 : 6,
                    color: '#F3ECE1',
                  }}
                  transition={{ type: 'spring', stiffness: 450, damping: 14 }}
                  className="inline-block cursor-default"
                >
                  {ch}
                </motion.span>
              ),
            )}
          </h2>
          <p className="mt-4 max-w-xl font-serif text-xl italic text-[#F3ECE1] sm:text-2xl">
            Cùng xây dựng sản phẩm phần mềm ổn định & hiệu năng cao.
          </p>
        </div>

        {/* Interactive Contact Strips */}
        <div className="divide-y divide-[#FAF6F0]/20 border-y border-[#FAF6F0]/20">
          {CONTACT_ROWS.map((row) => (
            <ContactRow
              key={row.label}
              row={row}
              isCopied={copiedKey === row.label}
              isTouch={isTouch}
              onCopy={handleCopy}
            />
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 font-mono text-[11px] text-[#FAF6F0]/75 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {PROFILE.fullName} — {PROFILE.title}
          </span>
          <MagneticButton cursorLabel="ĐẦU TRANG">
            <button
              type="button"
              onClick={onJumpTop}
              className="group inline-flex items-center gap-2 rounded-full border border-[#FAF6F0]/40 px-5 py-2 font-bold text-[#FAF6F0] transition-colors hover:bg-[#FAF6F0] hover:text-[#660A12]"
            >
              Lên đầu trang
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}

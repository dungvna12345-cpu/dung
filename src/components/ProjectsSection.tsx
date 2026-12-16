import { useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  Lock,
  Sparkles,
  Unlock,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/cvData';
import { GitHubIcon } from './Icons';
import { useIsTouchOrMobile } from '../hooks/useTouchDevice';

/* --------------------------------------------------------------------------
 * SIMULATOR 1: X-Ray Cursor & Scroll/Tap Lens revealing Tech Stack
 * -------------------------------------------------------------------------- */
function AcbtXrayLens() {
  const boxRef = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouchOrMobile();
  const inCenter = useInView(boxRef, { margin: '-28% 0px -28% 0px' });
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const [hovered, setHovered] = useState(false);
  const [tapped, setTapped] = useState<boolean | null>(null);

  const lensActive =
    tapped !== null ? tapped : isTouch ? inCenter : hovered;

  const clipCircle = useMotionTemplate`circle(${lensActive ? '145px' : '0px'} at ${mx}% ${my}%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = boxRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(((e.clientX - rect.left) / rect.width) * 100);
    my.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <div
      ref={boxRef}
      onMouseEnter={() => !isTouch && setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={() => !isTouch && setHovered(false)}
      onClick={() => setTapped(!lensActive)}
      data-cursor="X-RAY LENS"
      className="relative h-[370px] cursor-pointer overflow-hidden border-y-2 border-[#FAF6F0]/50 bg-[#FAF6F0] p-7 text-[#160E0E] select-none sm:p-8"
    >
      {/* BASE LAYER: Brand Surface (Trắng Sữa) */}
      <div className="flex h-full flex-col justify-between">
        <div className="flex items-center justify-between font-mono text-[11px] font-bold text-[#A81622]">
          <span>ACBT.VN • BRAND EXPERIENCE</span>
          <span className="rounded-full bg-[#A81622] px-3 py-0.5 text-[#FAF6F0]">
            {isTouch ? 'CHẠM SOI X-RAY' : 'RÊ CHUỘT SOI X-RAY'}
          </span>
        </div>

        <div>
          <div className="font-serif text-4xl font-bold italic text-[#A81622]">
            Ăn Cùng Bà Tuyết
          </div>
          <p className="mt-2 text-sm text-[#3B2F2E]">
            Danh mục sản phẩm chủ lực • Câu chuyện thương hiệu • Tin tức báo chí • Minh bạch chất lượng sản xuất.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 font-mono text-[11px] font-bold">
          {['ATVSTP', 'ISO 22000', 'BẢO HIỂM PVI'].map((b) => (
            <div
              key={b}
              className="rounded-xl border border-[#A81622]/25 bg-[#F3ECE1] py-3 text-center text-[#160E0E]"
            >
              {b}
            </div>
          ))}
        </div>
      </div>

      {/* X-RAY LAYER: Deep Technical Stack Revealed Inside Lens */}
      <motion.div
        style={{ clipPath: clipCircle }}
        className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-[#660A12] p-7 text-[#FAF6F0] sm:p-8"
      >
        <div className="flex items-center justify-between font-mono text-[11px] font-bold">
          <span>X-RAY ARCHITECTURE // NEXT.JS + POSTGRESQL</span>
          <span>SSR / SEO 100</span>
        </div>

        <div className="space-y-2.5 font-mono text-xs">
          <div className="rounded-xl border border-[#FAF6F0]/30 bg-[#A81622]/50 p-3">
            &gt; NEXT.JS APP ROUTER — SSR + Core Web Vitals Optimization
          </div>
          <div className="rounded-xl border border-[#FAF6F0]/30 bg-[#A81622]/50 p-3">
            &gt; POSTGRESQL — Bảng đối tác Đại lý / Nhà phân phối / Truyền thông
          </div>
          <div className="rounded-xl border border-[#FAF6F0]/30 bg-[#A81622]/50 p-3">
            &gt; TAILWIND CSS — Responsive Multi-Device UI/UX
          </div>
        </div>

        <div className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-80">
          LIVE AT HTTPS://ACBT.VN/
        </div>
      </motion.div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * SIMULATOR 2: Interactive 3D Concert E-Ticket & Payment Selector
 * -------------------------------------------------------------------------- */
function MusicTicketInteractive() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tier, setTier] = useState<'CHILL' | 'VIP' | 'BACKSTAGE'>('VIP');
  const [gateway, setGateway] = useState<'VNPay' | 'ZaloPay' | 'MoMo'>('VNPay');
  const [aiBoost, setAiBoost] = useState(true);

  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });

  const prices = { CHILL: '250.000đ', VIP: '450.000đ', BACKSTAGE: '790.000đ' };

  return (
    <motion.div
      ref={cardRef}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      onMouseMove={(e) => {
        const rect = cardRef.current?.getBoundingClientRect();
        if (!rect) return;
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        rx.set(-py * 14);
        ry.set(px * 16);
      }}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      data-cursor="TƯƠNG TÁC"
      className="border-y-2 border-[#B81D28] bg-[#B81D28] p-6 text-[#F8F4EC] shadow-[0_28px_60px_rgba(184,29,40,0.25)] sm:p-7"
    >
      <div className="flex items-center justify-between font-mono text-[11px] font-bold">
        <span>INTERACTIVE E-TICKET SIMULATOR</span>
        <span className="rounded-full bg-[#F8F4EC] px-2.5 py-0.5 text-[#B81D28]">
          REDIS + DOCKER
        </span>
      </div>

      <div className="mt-4 flex items-baseline justify-between">
        <div>
          <div className="font-serif text-2xl font-bold italic sm:text-3xl">
            Đồi Chill Tea House
          </div>
          <div className="mt-1 font-mono text-xs text-[#F8F4EC]/80">
            Hạng vé đang chọn: {tier} — {prices[tier]}
          </div>
        </div>
        <span className="rounded-xl border border-[#F8F4EC]/40 px-3 py-1.5 font-mono text-xs font-black">
          QR READY
        </span>
      </div>

      {/* Interactive Tier Buttons */}
      <div className="mt-5 grid grid-cols-3 gap-2">
        {(['CHILL', 'VIP', 'BACKSTAGE'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTier(t)}
            className={`rounded-xl py-2 font-mono text-xs font-extrabold transition-all ${
              tier === t
                ? 'bg-[#F8F4EC] text-[#B81D28] shadow-md'
                : 'border border-[#F8F4EC]/35 bg-[#720D15]/40 text-[#F8F4EC] hover:bg-[#F8F4EC]/20'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Interactive Payment Gateways */}
      <div className="mt-4 border-t border-dashed border-[#F8F4EC]/40 pt-4">
        <div className="mb-2 font-mono text-[10px] tracking-widest uppercase opacity-80">
          Cổng thanh toán tích hợp:
        </div>
        <div className="flex flex-wrap gap-2">
          {(['VNPay', 'ZaloPay', 'MoMo'] as const).map((gw) => (
            <button
              key={gw}
              type="button"
              onClick={() => setGateway(gw)}
              className={`rounded-full px-3.5 py-1 font-mono text-xs font-bold transition-all ${
                gateway === gw
                  ? 'bg-[#F8F4EC] text-[#B81D28]'
                  : 'border border-[#F8F4EC]/35 text-[#F8F4EC] hover:bg-[#F8F4EC]/15'
              }`}
            >
              {gw} {gateway === gw ? '✓' : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Toggle Gemini AI Recommendation */}
      <button
        type="button"
        onClick={() => setAiBoost((p) => !p)}
        className="mt-4 flex w-full items-center justify-between rounded-2xl border border-[#F8F4EC]/35 bg-[#F8F4EC] px-4 py-3 text-left text-[#171010] transition-transform active:scale-[0.98]"
      >
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-4 w-4 text-[#B81D28]" />
          <div>
            <div className="text-xs font-extrabold">
              Gemini AI + Collaborative Filtering
            </div>
            <div className="font-mono text-[10px] text-[#635553]">
              {aiBoost
                ? `Đề xuất đêm nhạc Acoustic hợp gu (${gateway})`
                : 'Bấm để bật lại gợi ý AI cá nhân hóa'}
            </div>
          </div>
        </div>
        <span className="rounded-full bg-[#B81D28] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#F8F4EC]">
          {aiBoost ? 'ON' : 'OFF'}
        </span>
      </button>
    </motion.div>
  );
}

/* --------------------------------------------------------------------------
 * SIMULATOR 3: Live JWT Role-Based Access Simulator
 * -------------------------------------------------------------------------- */
function HrJwtSimulator() {
  const [role, setRole] = useState<'ADMIN' | 'USER'>('ADMIN');
  const [selectedIdx, setSelectedIdx] = useState(0);

  const endpoints = [
    { method: 'POST', path: '/api/auth/login', allowUser: true, desc: 'Cấp JWT Token xác thực' },
    { method: 'GET', path: '/api/employees', allowUser: true, desc: 'Xem danh sách nhân sự' },
    { method: 'POST', path: '/api/employees', allowUser: false, desc: 'Tạo hồ sơ nhân viên mới' },
    { method: 'DELETE', path: '/api/employees/{id}', allowUser: false, desc: 'Xóa hồ sơ (Admin Only)' },
  ];

  const activeEp = endpoints[selectedIdx];
  const allowed = role === 'ADMIN' || activeEp.allowUser;

  return (
    <div
      data-cursor="TEST RBAC"
      className="border-y border-[#F8F4EC]/30 bg-[#4A060C] p-6 text-[#F8F4EC] sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F8F4EC]/20 pb-4">
        <span className="font-mono text-[11px] font-bold">
          JWT RBAC LIVE SIMULATOR
        </span>
        <div className="flex rounded-full border border-[#F8F4EC]/30 p-0.5 font-mono text-[10px] font-extrabold">
          {(['ADMIN', 'USER'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`rounded-full px-3 py-1 transition-colors ${
                role === r
                  ? 'bg-[#F8F4EC] text-[#720D15]'
                  : 'text-[#F8F4EC]/75 hover:text-[#F8F4EC]'
              }`}
            >
              ROLE_{r}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        {endpoints.map((ep, idx) => {
          const ok = role === 'ADMIN' || ep.allowUser;
          const isSel = selectedIdx === idx;
          return (
            <button
              key={`${ep.method}-${ep.path}`}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left font-mono text-xs transition-all ${
                isSel
                  ? 'border-[#F8F4EC] bg-[#F8F4EC] text-[#720D15]'
                  : 'border-[#F8F4EC]/20 bg-[#720D15]/45 text-[#F8F4EC] hover:border-[#F8F4EC]/60'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`rounded px-2 py-0.5 text-[10px] font-extrabold ${
                    isSel
                      ? 'bg-[#B81D28] text-[#F8F4EC]'
                      : 'bg-[#F8F4EC] text-[#720D15]'
                  }`}
                >
                  {ep.method}
                </span>
                <span className="font-bold">{ep.path}</span>
              </div>
              <span className="flex items-center gap-1 text-[10px] font-bold">
                {ok ? (
                  <>
                    <Unlock className="h-3 w-3" /> 200 OK
                  </>
                ) : (
                  <>
                    <Lock className="h-3 w-3" /> 403
                  </>
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl border border-[#F8F4EC]/25 bg-[#F8F4EC]/10 px-4 py-3 font-mono text-xs">
        <span>{activeEp.desc}</span>
        <span
          className={`flex items-center gap-1 font-extrabold ${
            allowed ? 'text-[#F8F4EC]' : 'text-[#F8F4EC]/75'
          }`}
        >
          <Check className="h-3.5 w-3.5" />
          {allowed ? 'ACCESS GRANTED' : 'BLOCKED BY JWT'}
        </span>
      </div>
    </div>
  );
}

function ProjectSlideContent({ project }: { project: ProjectItem }) {
  const isCream = project.theme === 'cream';
  const bg =
    project.theme === 'crimson'
      ? 'bg-[#A81622] text-[#FAF6F0]'
      : project.theme === 'cream'
        ? 'bg-[#FAF6F0] text-[#160E0E]'
        : 'bg-[#660A12] text-[#FAF6F0]';

  return (
    <div
      data-polarity={isCream ? 'cream' : 'red'}
      className={`relative flex h-full w-full items-center py-20 lg:py-0 ${bg}`}
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col gap-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs font-bold">
              <span
                className={`rounded-full px-3.5 py-1 tracking-[0.16em] uppercase ${
                  isCream
                    ? 'bg-[#B81D28] text-[#F8F4EC]'
                    : 'bg-[#F8F4EC] text-[#B81D28]'
                }`}
              >
                05 // DỰ ÁN {project.index}
              </span>
              <span className={isCream ? 'text-[#635553]' : 'text-[#F8F4EC]/80'}>
                {project.period} • {project.role}
              </span>
            </div>

            <div>
              <h3 className="text-3xl font-black tracking-tight sm:text-5xl">
                {project.title}
              </h3>
              <p
                className={`mt-1.5 font-serif text-xl italic ${
                  isCream ? 'text-[#B81D28]' : 'text-[#EFE9DD]'
                }`}
              >
                {project.subtitle}
              </p>
              <p
                className={`mt-3 text-sm leading-relaxed sm:text-base ${
                  isCream ? 'text-[#3B2F2E]' : 'text-[#F8F4EC]/90'
                }`}
              >
                {project.summary}
              </p>
            </div>

            <div
              className={`border-t ${
                isCream ? 'border-[#B81D28]/20' : 'border-[#F8F4EC]/25'
              }`}
            >
              {project.features.map((feat) => (
                <div
                  key={feat}
                  className={`border-b px-1 py-3 text-xs leading-relaxed transition-all duration-200 sm:text-sm ${
                    isCream
                      ? 'border-[#B81D28]/20 hover:bg-[#B81D28] hover:px-4 hover:text-[#F8F4EC]'
                      : 'border-[#F8F4EC]/25 hover:bg-[#F8F4EC] hover:px-4 hover:text-[#171010]'
                  }`}
                >
                  {feat}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className={`rounded-full border px-3 py-1 font-mono text-[11px] font-bold transition-colors ${
                    isCream
                      ? 'border-[#B81D28]/30 text-[#B81D28] hover:bg-[#B81D28] hover:text-[#F8F4EC]'
                      : 'border-[#F8F4EC]/35 text-[#F8F4EC] hover:bg-[#F8F4EC] hover:text-[#B81D28]'
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>

            {project.link && (
              <div className="pt-1">
                <a
                  href={project.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor={project.link.type === 'live' ? 'XEM LIVE' : 'GITHUB'}
                  className={`group/btn relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border px-6 py-3 text-xs font-extrabold tracking-wider uppercase transition-colors duration-300 ${
                    isCream
                      ? 'border-[#B81D28] bg-[#B81D28] text-[#F8F4EC] hover:text-[#B81D28]'
                      : 'border-[#F8F4EC] bg-[#F8F4EC] text-[#B81D28] hover:text-[#F8F4EC]'
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {project.link.type === 'github' ? (
                      <GitHubIcon className="h-4 w-4" />
                    ) : (
                      <ExternalLink className="h-4 w-4" />
                    )}
                    {project.link.label}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </span>
                  <span
                    className={`absolute inset-0 -translate-x-full transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0 ${
                      isCream ? 'bg-[#F8F4EC]' : 'bg-[#720D15]'
                    }`}
                  />
                </a>
              </div>
            )}
          </div>

          {/* RIGHT INTERACTIVE SIMULATOR STAGE */}
          <div className="lg:col-span-6">
            {project.mockupType === 'acbt' && <AcbtXrayLens />}
            {project.mockupType === 'musicticket' && <MusicTicketInteractive />}
            {project.mockupType === 'hr' && <HrJwtSimulator />}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectStageSlide({
  project,
  index,
  scrollYProgress,
}: {
  project: ProjectItem;
  index: number;
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const step = index / 2;
  const slideScale = useTransform(
    scrollYProgress,
    [Math.max(0, step - 0.5), step, Math.min(1, step + 0.5)],
    [0.74, 1, 0.74],
  );
  const slideRotateY = useTransform(
    scrollYProgress,
    [Math.max(0, step - 0.5), step, Math.min(1, step + 0.5)],
    [22, 0, -22],
  );
  const slideRotateX = useTransform(
    scrollYProgress,
    [Math.max(0, step - 0.5), step, Math.min(1, step + 0.5)],
    [8, 0, -8],
  );

  return (
    <motion.div
      style={{
        scale: slideScale,
        rotateY: slideRotateY,
        rotateX: slideRotateX,
        transformPerspective: 1300,
      }}
      className="h-screen w-screen shrink-0"
    >
      <ProjectSlideContent project={project} />
    </motion.div>
  );
}

export function ProjectsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0vw', '-200vw']);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setActiveSlide(Math.min(2, Math.max(0, Math.round(v * 2))));
  });

  const onCreamSlide = activeSlide === 1;

  return (
    <section id="projects" className="relative bg-[#F8F4EC]">
      {/* DESKTOP: PINNED HORIZONTAL CINEMA */}
      <div ref={trackRef} className="relative hidden h-[280vh] lg:block">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <motion.div
            style={{ x }}
            className="flex h-full w-[300vw] will-change-transform"
          >
            {PROJECTS.map((project, idx) => (
              <ProjectStageSlide
                key={project.id}
                project={project}
                index={idx}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </motion.div>

          <div
            className={`pointer-events-none absolute right-0 bottom-5 left-0 z-30 mx-auto flex max-w-[1440px] items-center justify-between px-14 text-xs font-bold ${
              onCreamSlide ? 'text-[#B81D28]' : 'text-[#F8F4EC]'
            }`}
          >
            <span>Cuộn để chuyển cảnh dự án → Thử tương tác trực tiếp bên phải</span>
            <div className="flex items-center gap-4">
              {PROJECTS.map((p, idx) => (
                <span
                  key={p.id}
                  className={
                    activeSlide === idx
                      ? 'opacity-100 underline underline-offset-4'
                      : 'opacity-40'
                  }
                >
                  {p.index}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET: 3D SCROLL ENTRANCE STACK */}
      <div className="flex flex-col lg:hidden">
        {PROJECTS.map((project) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0.25, y: 60, scale: 0.86, rotateX: 16 }}
            whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 1100 }}
          >
            <ProjectSlideContent project={project} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

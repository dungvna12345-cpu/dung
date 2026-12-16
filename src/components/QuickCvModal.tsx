import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import {
  EDUCATION_DATA,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/cvData';

export function QuickCvModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#171010]/75 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#B81D28]/30 bg-[#F8F4EC] p-6 text-[#171010] shadow-2xl sm:p-10"
          >
            <div className="mb-6 flex items-center justify-between border-b border-[#B81D28]/20 pb-4 no-print">
              <div className="font-mono text-xs font-bold tracking-wider text-[#B81D28] uppercase">
                CV Tóm tắt • {PROFILE.fullName}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#B81D28] px-4 py-2 font-mono text-xs font-bold text-[#F8F4EC] hover:bg-[#720D15]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  In / Lưu PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Đóng"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#B81D28]/25 text-[#B81D28] hover:bg-[#B81D28] hover:text-[#F8F4EC]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex flex-col justify-between gap-4 border-b border-[#B81D28]/20 pb-5 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-3xl font-black text-[#171010]">
                    {PROFILE.fullName}
                  </h2>
                  <p className="font-mono text-sm font-bold text-[#B81D28]">
                    {PROFILE.title}
                  </p>
                  <p className="mt-2 font-mono text-xs text-[#635553]">
                    {PROFILE.phone} • {PROFILE.email} • {PROFILE.githubDisplay} •{' '}
                    {PROFILE.location}
                  </p>
                </div>
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.fullName}
                  className="h-24 w-20 border border-[#B81D28]/25 bg-[#F8F4EC] object-cover object-top mix-blend-multiply"
                />
              </div>

              <div>
                <h3 className="font-mono text-xs font-extrabold tracking-widest text-[#B81D28] uppercase">
                  Mục tiêu nghề nghiệp
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#3B2F2E]">
                  {PROFILE.objective}
                </p>
              </div>

              <div>
                <h3 className="font-mono text-xs font-extrabold tracking-widest text-[#B81D28] uppercase">
                  Kỹ năng chuyên môn
                </h3>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {SKILL_GROUPS.map((g) => (
                    <div
                      key={g.id}
                      className="border border-[#B81D28]/15 bg-[#FDFBF7] p-3"
                    >
                      <div className="text-xs font-bold text-[#B81D28]">
                        {g.title}
                      </div>
                      <div className="mt-1 text-xs text-[#171010]">
                        {g.items.join(', ')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs font-extrabold tracking-widest text-[#B81D28] uppercase">
                  Kinh nghiệm làm việc
                </h3>
                <div className="mt-2 flex flex-col gap-3">
                  {EXPERIENCES.map((e) => (
                    <div
                      key={e.id}
                      className="border border-[#B81D28]/15 bg-[#FDFBF7] p-4"
                    >
                      <div className="flex flex-wrap justify-between gap-2">
                        <strong className="text-sm text-[#171010]">
                          {e.role} — {e.company}
                        </strong>
                        <span className="font-mono text-xs font-bold text-[#B81D28]">
                          {e.period}
                        </span>
                      </div>
                      <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[#3B2F2E]">
                        {e.highlights.map((h) => (
                          <li key={h.label}>
                            <strong>{h.label}:</strong> {h.detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs font-extrabold tracking-widest text-[#B81D28] uppercase">
                  Dự án tiêu biểu
                </h3>
                <div className="mt-2 flex flex-col gap-3">
                  {PROJECTS.map((p) => (
                    <div
                      key={p.id}
                      className="border border-[#B81D28]/15 bg-[#FDFBF7] p-4"
                    >
                      <div className="flex flex-wrap justify-between gap-2">
                        <strong className="text-sm text-[#171010]">
                          {p.title}
                        </strong>
                        <span className="font-mono text-xs font-bold text-[#B81D28]">
                          {p.period}
                        </span>
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-[#635553]">
                        {p.role} • {p.techStack.join(', ')}
                      </div>
                      <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[#3B2F2E]">
                        {p.features.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 border-t border-[#B81D28]/20 pt-4 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-xs font-extrabold tracking-widest text-[#B81D28] uppercase">
                    Học vấn & Chứng chỉ
                  </h3>
                  <p className="mt-1 text-xs font-bold">
                    {EDUCATION_DATA.degree} — {EDUCATION_DATA.school} (
                    {EDUCATION_DATA.period}) | GPA: {EDUCATION_DATA.gpa}/
                    {EDUCATION_DATA.gpaScale}
                  </p>
                  <p className="mt-1 text-xs text-[#3B2F2E]">
                    {EDUCATION_DATA.certificate.name} (
                    {EDUCATION_DATA.certificate.year}) —{' '}
                    {EDUCATION_DATA.certificate.desc}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-xs font-extrabold tracking-widest text-[#B81D28] uppercase">
                    Hoạt động & Bổ trợ
                  </h3>
                  {EDUCATION_DATA.activities.map((a) => (
                    <p key={a.title} className="mt-1 text-xs text-[#3B2F2E]">
                      <strong>{a.title}:</strong> {a.desc}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

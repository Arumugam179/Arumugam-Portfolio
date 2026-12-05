import { Download, FileText } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function ResumeSection() {
  const prefersReducedMotion = useReducedMotion();
  const [showSetupNote, setShowSetupNote] = useState(false);
  const { resume, education, identity } = PORTFOLIO_DATA;

  const isResumeConfigured = Boolean(resume.pdfPath);

  return (
    <section
      id="resume"
      className="border-b border-[#2C211A] bg-[#0A0908] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="border border-[#2C211A] bg-[radial-gradient(circle_at_90%_20%,#2A160C_0%,#120F0D_55%,#0E0C0A_100%)] p-8 sm:p-12 lg:p-14"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-script text-2xl text-[#EA8C3A]">
                curriculum vitae
              </p>
              <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-[#F4EDE4] sm:text-4xl">
                Resume
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#C2B6A8]">
                {resume.note}
              </p>

              {/* Clean unboxed summary metadata */}
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#A89A8C]">
                <span className="text-[#F4EDE4]">{identity.displayName}</span>
                <span aria-hidden="true">·</span>
                <span>{education.institution}</span>
                <span aria-hidden="true">·</span>
                <span>B.Tech CSE (AIML)</span>
              </div>
            </div>

            <div className="flex flex-col items-start lg:col-span-5 lg:items-end">
              {isResumeConfigured ? (
                <a
                  href={resume.pdfPath}
                  download={resume.fileName}
                  className="inline-flex min-h-[48px] items-center gap-3 whitespace-nowrap shrink-0 bg-[#E66A2C] px-7 py-3.5 text-sm font-semibold text-[#0A0908] transition-colors duration-200 hover:bg-[#EA8C3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA8C3A]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSetupNote((prev) => !prev)}
                  className="inline-flex min-h-[48px] items-center gap-3 whitespace-nowrap shrink-0 bg-[#E66A2C] px-7 py-3.5 text-sm font-semibold text-[#0A0908] transition-colors duration-200 hover:bg-[#EA8C3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA8C3A]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              )}

              <p className="mt-3 flex items-center gap-2 text-xs text-[#A89A8C]">
                <FileText className="h-3.5 w-3.5 text-[#EA8C3A]" aria-hidden="true" />
                <span>PDF Format · Configurable Path</span>
              </p>

              {showSetupNote && !isResumeConfigured && (
                <div className="mt-4 w-full border border-[#2C211A] bg-[#0A0908]/90 p-4 text-left text-xs leading-relaxed text-[#C2B6A8] lg:max-w-sm">
                  Resume PDF is not attached yet. Place your file inside{' '}
                  <code className="font-mono text-[#EA8C3A]">public/resume/</code>{' '}
                  and update{' '}
                  <code className="font-mono text-[#EA8C3A]">resume.pdfPath</code>{' '}
                  in{' '}
                  <code className="font-mono text-[#EA8C3A]">
                    src/data/portfolioData.ts
                  </code>
                  .
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

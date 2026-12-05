import { Camera } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function AboutEducationSection() {
  const prefersReducedMotion = useReducedMotion();
  const [portraitFailed, setPortraitFailed] = useState(false);
  const { about, education } = PORTFOLIO_DATA;

  const hasCustomPortrait = Boolean(about.portraitImage) && !portraitFailed;

  return (
    <section
      id="about"
      className="border-b border-[#2C211A] bg-[#0A0908] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Story & Education Timeline */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-script text-2xl text-[#EA8C3A]">
              {about.handwrittenNote}
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-[#F4EDE4] sm:text-4xl">
              About Me
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-[#C2B6A8] sm:text-[17px]">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Clean Editorial Education Timeline */}
            <div className="mt-14 border-t border-[#2C211A] pt-10">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-semibold tracking-tight text-[#F4EDE4]">
                  Education
                </h3>
                <span className="font-script text-xl text-[#EA8C3A]">
                  academic reel
                </span>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-12">
                <div className="sm:col-span-4">
                  <p className="font-mono text-xs tabular-nums tracking-wider text-[#EA8C3A]">
                    01 · CURRENT
                  </p>
                  <p className="mt-1.5 text-sm text-[#A89A8C]">
                    {education.location}
                  </p>
                </div>

                <div className="border-t border-[#2C211A]/80 pt-4 sm:col-span-8 sm:border-t-0 sm:pt-0">
                  <h4 className="text-lg font-semibold text-[#F4EDE4]">
                    {education.institution}
                  </h4>
                  <p className="mt-1.5 text-base leading-relaxed text-[#D8CEC2]">
                    {education.degree}
                  </p>
                  <p className="mt-2 text-sm text-[#EA8C3A]">
                    {education.status}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial 35mm Portrait Slot */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <figure className="border border-[#2C211A] bg-[#13110F] p-4 sm:p-5">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[radial-gradient(ellipse_74%_68%_at_50%_36%,#F5E2CC_0%,#D27132_42%,#4D1F0B_74%,#0D0A08_100%)]">
                {hasCustomPortrait ? (
                  <>
                    <img
                      src={about.portraitImage}
                      alt="Portrait of P Arumugam"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitFailed(true)}
                      className="h-full w-full object-cover object-[50%_15%] mix-blend-multiply contrast-[1.05] saturate-[0.94]"
                    />
                    {/* Subtle tungsten edge vignette & darkroom framing */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_48%,rgba(10,9,8,0.52)_85%,rgba(10,9,8,0.88)_100%)]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 top-4 h-4 w-4 border-l border-t border-[#EA8C3A]/60"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 top-4 h-4 w-4 border-r border-t border-[#EA8C3A]/60"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-4 left-4 h-4 w-4 border-b border-l border-[#EA8C3A]/60"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 border-b border-r border-[#EA8C3A]/60"
                    />
                  </>
                ) : (
                  <div className="relative flex h-full w-full flex-col justify-between bg-[radial-gradient(circle_at_68%_28%,#47210E_0%,#1A130E_48%,#0B0A09_100%)] p-6">
                    {/* 35mm Viewfinder Corner Crop Marks */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 top-4 h-5 w-5 border-l border-t border-[#EA8C3A]/55"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 top-4 h-5 w-5 border-r border-t border-[#EA8C3A]/55"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-4 left-4 h-5 w-5 border-b border-l border-[#EA8C3A]/55"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-4 right-4 h-5 w-5 border-b border-r border-[#EA8C3A]/55"
                    />

                    {/* Top Film Frame Marker */}
                    <div className="flex items-center justify-between text-xs text-[#A89A8C]">
                      <span className="font-mono tabular-nums tracking-wider text-[#EA8C3A]">
                        35MM · PORTRAIT
                      </span>
                      <Camera className="h-4 w-4 text-[#A89A8C]" aria-hidden="true" />
                    </div>

                    {/* Center Editorial Frame Message */}
                    <div className="my-auto text-center">
                      <p className="font-script text-3xl text-[#F4EDE4]">
                        P Arumugam
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#C2B6A8]">
                        Personal photograph frame
                      </p>
                      <p className="mt-1 text-xs text-[#8C7F72]">
                        Add your photo path in{' '}
                        <code className="font-mono text-[#EA8C3A]">
                          portfolioData.ts
                        </code>
                      </p>
                    </div>

                    {/* Bottom Film Edge Notes */}
                    <div className="flex items-center justify-between border-t border-[#2C211A] pt-3 font-mono text-[11px] tabular-nums text-[#8C7F72]">
                      <span>FRAME 02A</span>
                      <span>TUNGSTEN 3200K</span>
                    </div>
                  </div>
                )}
              </div>

              <figcaption className="mt-4 flex items-center justify-between gap-4 text-xs text-[#A89A8C]">
                <span>{about.portraitCaption}</span>
                <span className="font-script text-lg text-[#EA8C3A]">
                  frame 02
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

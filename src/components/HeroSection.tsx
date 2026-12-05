import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [backdropFailed, setBackdropFailed] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const { identity, about } = PORTFOLIO_DATA;

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-61px)] items-end overflow-hidden border-b border-[#2C211A]"
    >
      {/* Cinematic Backdrop */}
      <div className="absolute inset-0 z-0 bg-[#120E0B]">
        {!backdropFailed ? (
          <img
            src={identity.heroBackdropImage}
            alt="Warm tungsten lamp illuminating a dark studio desk with a camera lens and notebook"
            referrerPolicy="no-referrer"
            onError={() => setBackdropFailed(true)}
            className="h-full w-full object-cover object-center opacity-65"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(circle_at_30%_30%,#4A2210_0%,#140E0A_55%,#0A0908_100%)]" />
        )}

        {/* Measured directional scrim for guaranteed >= 4.5:1 text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0908] via-[#0A0908]/78 to-[#0A0908]/50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A0908]/92 via-[#0A0908]/65 to-[#0A0908]/35"
        />
      </div>

      {/* Main Opening Frame Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-12 pt-20 md:px-10 md:pb-16 md:pt-24">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Opening Title & Introduction */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            {/* Distinctive handwritten cursive film-journal note */}
            <p className="font-script text-2xl tracking-wide text-[#EA8C3A] md:text-3xl">
              {identity.handwrittenIntro}
            </p>

            {/* Opening Display Title */}
            <h1 className="mt-3 text-balance text-5xl font-bold tracking-tight text-[#F4EDE4] sm:text-6xl lg:text-7xl">
              {identity.displayName}
            </h1>

            {/* Unboxed Role Metadata with typographic separators */}
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-medium tracking-wide text-[#EA8C3A]/95 sm:text-base">
              {identity.roles.map((role, index) => (
                <span key={role} className="inline-flex items-center gap-3">
                  <span>{role}</span>
                  {index < identity.roles.length - 1 && (
                    <span aria-hidden="true" className="text-[#8C7F72]">
                      |
                    </span>
                  )}
                </span>
              ))}
            </div>

            {/* Editorial Lead Introduction */}
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#D8CEC2] sm:text-lg sm:leading-relaxed">
              {identity.introduction}
            </p>

            {/* Primary Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2.5 whitespace-nowrap shrink-0 bg-[#E66A2C] px-6 py-3 text-sm font-semibold text-[#0A0908] transition-colors duration-200 hover:bg-[#EA8C3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA8C3A]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2.5 whitespace-nowrap shrink-0 border border-[#C2B6A8]/40 bg-[#0A0908]/60 px-6 py-3 text-sm font-medium text-[#F4EDE4] backdrop-blur-xs transition-colors duration-200 hover:border-[#EA8C3A] hover:text-[#EA8C3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA8C3A]"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Tight Editorial Cameo Frame of Personal Portrait */}
          {about.portraitImage && !portraitFailed && (
            <motion.figure
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="hidden max-w-[270px] justify-self-end border border-[#2C211A] bg-[#0F0C0A]/90 p-3 backdrop-blur-xs lg:col-span-4 lg:block"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[radial-gradient(ellipse_70%_70%_at_50%_38%,#F2DEC7_0%,#C86428_45%,#461D0B_76%,#0D0A08_100%)]">
                <img
                  src={about.portraitImage}
                  alt="P Arumugam portrait"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="h-full w-full scale-[1.12] object-cover object-[50%_18%] mix-blend-multiply contrast-[1.06] saturate-[0.92]"
                />
                {/* Warm tungsten perimeter vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_44%,rgba(10,9,8,0.58)_84%,rgba(10,9,8,0.9)_100%)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 border-l border-t border-[#EA8C3A]/60"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 top-2.5 h-3.5 w-3.5 border-r border-t border-[#EA8C3A]/60"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between gap-2 text-[11px] text-[#A89A8C]">
                <span className="font-mono tabular-nums tracking-wider text-[#EA8C3A]">
                  35MM · REEL 01
                </span>
                <span className="font-script text-base text-[#D8CEC2]">
                  {identity.brandName}
                </span>
              </figcaption>
            </motion.figure>
          )}
        </div>

        {/* Quiet 35mm Reel Strip Detail along bottom of opening frame */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#2C211A]/80 pt-5 text-xs text-[#A89A8C]">
          <div className="flex items-center gap-3">
            <span className="font-mono tabular-nums text-[#EA8C3A]">00</span>
            <span aria-hidden="true">·</span>
            <span>REVA University · Bengaluru</span>
          </div>
          <div className="flex items-center gap-3">
            <span>Selected Works</span>
            <span aria-hidden="true">·</span>
            <span>AI &amp; Machine Learning</span>
            <span aria-hidden="true">·</span>
            <span>Full-Stack Development</span>
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const categories = PORTFOLIO_DATA.skillCategories;
  const visibleCategories =
    activeCategory === 'all'
      ? categories
      : categories.filter((c) => c.id === activeCategory);

  const matchingProjects = selectedSkill
    ? PORTFOLIO_DATA.projects.filter((project) =>
        project.technologies.some(
          (tech) => tech.toLowerCase() === selectedSkill.toLowerCase()
        )
      )
    : [];

  return (
    <section
      id="skills"
      className="border-b border-[#2C211A] bg-[#0F0D0B] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Section Header & Interactive Category Tabs */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-script text-2xl text-[#EA8C3A]">
              tools of the craft
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-[#F4EDE4] sm:text-4xl">
              Technical Skills
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 border border-[#2C211A] bg-[#0A0908] p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`min-h-[36px] whitespace-nowrap shrink-0 px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#EA8C3A] ${
                activeCategory === 'all'
                  ? 'bg-[#D95D24] text-[#0A0908]'
                  : 'text-[#C2B6A8] hover:text-[#F4EDE4]'
              }`}
            >
              All
            </button>

            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`min-h-[36px] whitespace-nowrap shrink-0 px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#EA8C3A] ${
                  activeCategory === category.id
                    ? 'bg-[#D95D24] text-[#0A0908]'
                    : 'text-[#C2B6A8] hover:text-[#F4EDE4]'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Rows */}
        <div className="mt-12 divide-y divide-[#2C211A] border-y border-[#2C211A]">
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="grid grid-cols-1 gap-6 py-8 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs tabular-nums text-[#EA8C3A]">
                    0{idx + 1}
                  </span>
                  <h3 className="text-lg font-semibold text-[#F4EDE4]">
                    {category.label}
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 md:col-span-8">
                {category.skills.map((skill) => {
                  const isSelected = selectedSkill === skill;
                  return (
                    <button
                      key={skill}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() =>
                        setSelectedSkill((prev) =>
                          prev === skill ? null : skill
                        )
                      }
                      className={`min-h-[40px] whitespace-nowrap shrink-0 border px-4 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA8C3A] ${
                        isSelected
                          ? 'border-[#EA8C3A] bg-[#D95D24]/20 text-[#F4EDE4]'
                          : 'border-[#2C211A] bg-[#14110F] text-[#D8CEC2] hover:border-[#D95D24]/70 hover:text-[#F4EDE4]'
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Skill Cross-Reference Strip */}
        <div className="mt-6 flex min-h-[40px] flex-wrap items-center justify-between gap-4 text-sm text-[#A89A8C]">
          {selectedSkill ? (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="text-[#F4EDE4]">
                Selected:{' '}
                <strong className="font-semibold text-[#EA8C3A]">
                  {selectedSkill}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              {matchingProjects.length > 0 ? (
                <span className="inline-flex flex-wrap items-center gap-2">
                  <span>Used in:</span>
                  {matchingProjects.map((proj, i) => (
                    <span key={proj.id} className="inline-flex items-center gap-2">
                      <a
                        href={`#project-${proj.id}`}
                        className="inline-flex items-center gap-1 text-[#F4EDE4] underline decoration-[#D95D24] underline-offset-4 hover:text-[#EA8C3A]"
                      >
                        <span>{proj.title}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      {i < matchingProjects.length - 1 && (
                        <span aria-hidden="true">·</span>
                      )}
                    </span>
                  ))}
                </span>
              ) : (
                <span>Core part of my engineering &amp; AIML toolkit.</span>
              )}
            </div>
          ) : (
            <p>Select any skill above to highlight related work.</p>
          )}

          {selectedSkill && (
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="whitespace-nowrap shrink-0 text-xs font-medium text-[#C2B6A8] underline underline-offset-4 hover:text-[#F4EDE4]"
            >
              Clear selection
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

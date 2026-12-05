import { motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function CredentialsSection() {
  const prefersReducedMotion = useReducedMotion();
  const { certifications, achievements } = PORTFOLIO_DATA;

  return (
    <section
      id="credentials"
      className="border-b border-[#2C211A] bg-[#0F0D0B] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="max-w-2xl">
          <p className="font-script text-2xl text-[#EA8C3A]">
            milestones &amp; community
          </p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-[#F4EDE4] sm:text-4xl">
            Certifications &amp; Achievements
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Certifications Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-baseline justify-between border-b border-[#2C211A] pb-4">
              <h3 className="text-lg font-semibold tracking-tight text-[#F4EDE4]">
                Certifications
              </h3>
              <span className="font-mono text-xs tabular-nums text-[#8C7F72]">
                03 RECORDS
              </span>
            </div>

            <ol className="divide-y divide-[#2C211A]">
              {certifications.map((item) => (
                <li
                  key={item.title}
                  className="grid grid-cols-[2.5rem_1fr] items-baseline gap-4 py-6"
                >
                  <span className="font-mono text-xs tabular-nums text-[#EA8C3A]">
                    {item.index}
                  </span>
                  <div>
                    <h4 className="text-base font-semibold text-[#F4EDE4] sm:text-lg">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm text-[#A89A8C]">{item.issuer}</p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>

          {/* Achievements & Activities Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.45,
              delay: 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <div className="flex items-baseline justify-between border-b border-[#2C211A] pb-4">
              <h3 className="text-lg font-semibold tracking-tight text-[#F4EDE4]">
                Achievements and Activities
              </h3>
              <span className="font-mono text-xs tabular-nums text-[#8C7F72]">
                03 RECORDS
              </span>
            </div>

            <ol className="divide-y divide-[#2C211A]">
              {achievements.map((item) => (
                <li
                  key={item.title}
                  className="grid grid-cols-[2.5rem_1fr] items-baseline gap-4 py-6"
                >
                  <span className="font-mono text-xs tabular-nums text-[#EA8C3A]">
                    {item.index}
                  </span>
                  <div>
                    <h4 className="text-base font-semibold text-[#F4EDE4] sm:text-lg">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm text-[#A89A8C]">{item.issuer}</p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

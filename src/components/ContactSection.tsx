import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [showEmailHint, setShowEmailHint] = useState(false);
  const { contact, identity } = PORTFOLIO_DATA;

  const hasEmail = Boolean(contact.email);
  const displayEmail = hasEmail ? contact.email : contact.emailPlaceholder;

  const handleCopyOrHint = async () => {
    if (!hasEmail) {
      setShowEmailHint((prev) => !prev);
      return;
    }
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="bg-[#0A0908] pb-12 pt-20 md:pt-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-12 border-b border-[#2C211A] pb-16 lg:grid-cols-12"
        >
          {/* Left Editorial Invitation */}
          <div className="lg:col-span-6">
            <p className="font-script text-2xl text-[#EA8C3A]">
              end credit &amp; open channels
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-[#F4EDE4] sm:text-4xl">
              Get in Touch
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#C2B6A8]">
              Open to conversations around software engineering, AI &amp; Machine
              Learning collaborations, hackathons, and creative visual projects.
            </p>
          </div>

          {/* Right Contact Links */}
          <div className="divide-y divide-[#2C211A] border-t border-[#2C211A] lg:col-span-6 lg:border-t-0">
            {/* GitHub */}
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[72px] items-center justify-between gap-4 py-5 transition-colors hover:text-[#EA8C3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA8C3A]"
            >
              <div>
                <p className="text-xs font-medium tracking-wide text-[#8C7F72]">
                  GitHub
                </p>
                <p className="mt-1 text-base font-semibold text-[#F4EDE4] transition-colors group-hover:text-[#EA8C3A]">
                  {contact.githubHandle}
                </p>
              </div>
              <ArrowUpRight
                className="h-5 w-5 shrink-0 text-[#A89A8C] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#EA8C3A]"
                aria-hidden="true"
              />
            </a>

            {/* LinkedIn */}
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[72px] items-center justify-between gap-4 py-5 transition-colors hover:text-[#EA8C3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA8C3A]"
            >
              <div>
                <p className="text-xs font-medium tracking-wide text-[#8C7F72]">
                  LinkedIn
                </p>
                <p className="mt-1 text-base font-semibold text-[#F4EDE4] transition-colors group-hover:text-[#EA8C3A]">
                  {contact.linkedinLabel}
                </p>
              </div>
              <ArrowUpRight
                className="h-5 w-5 shrink-0 text-[#A89A8C] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#EA8C3A]"
                aria-hidden="true"
              />
            </a>

            {/* Email (Configurable Placeholder until provided) */}
            <div className="py-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium tracking-wide text-[#8C7F72]">
                    Email {hasEmail ? '' : '(Editable Placeholder)'}
                  </p>
                  {hasEmail ? (
                    <a
                      href={`mailto:${contact.email}`}
                      className="mt-1 inline-flex items-center gap-2 text-base font-semibold text-[#F4EDE4] transition-colors hover:text-[#EA8C3A]"
                    >
                      <span>{displayEmail}</span>
                    </a>
                  ) : (
                    <p className="mt-1 text-base font-semibold text-[#C2B6A8]">
                      {displayEmail}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleCopyOrHint}
                  className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap shrink-0 border border-[#2C211A] bg-[#14110F] px-3.5 py-2 text-xs font-medium text-[#F4EDE4] transition-colors hover:border-[#EA8C3A] hover:text-[#EA8C3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA8C3A]"
                >
                  {hasEmail ? (
                    copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#EA8C3A]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )
                  ) : (
                    <>
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Configure Email</span>
                    </>
                  )}
                </button>
              </div>

              {showEmailHint && !hasEmail && (
                <p className="mt-3 border border-[#2C211A] bg-[#14110F] px-3.5 py-2.5 text-xs leading-relaxed text-[#A89A8C]">
                  Update <code className="font-mono text-[#EA8C3A]">contact.email</code>{' '}
                  inside{' '}
                  <code className="font-mono text-[#EA8C3A]">
                    src/data/portfolioData.ts
                  </code>{' '}
                  to activate your direct mailto link.
                </p>
              )}
            </div>
          </div>
        </motion.div>

        {/* Quiet Editorial Footer */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#8C7F72]">
          <p>
            &copy; {new Date().getFullYear()} {identity.brandName}. Built with
            curiosity and craft.
          </p>
          <a
            href="#top"
            className="whitespace-nowrap shrink-0 text-[#C2B6A8] underline decoration-[#2C211A] underline-offset-4 transition-colors hover:text-[#EA8C3A] hover:decoration-[#EA8C3A]"
          >
            Back to opening frame
          </a>
        </div>
      </div>
    </footer>
  );
}

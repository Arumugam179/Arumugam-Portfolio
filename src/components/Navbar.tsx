import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume', href: '#resume' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#2C211A]/80 bg-[#0A0908]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-3.5 md:px-10">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="whitespace-nowrap shrink-0 text-base font-semibold tracking-tight text-[#F4EDE4] transition-colors duration-200 hover:text-[#EA8C3A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA8C3A]"
        >
          {PORTFOLIO_DATA.identity.brandName}
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[#C2B6A8] underline-offset-8 transition-colors duration-200 hover:text-[#F4EDE4] hover:underline hover:decoration-[#D95D24] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA8C3A]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden whitespace-nowrap shrink-0 border border-[#D95D24]/60 bg-[#D95D24]/15 px-4 py-2 text-xs font-semibold tracking-wide text-[#F4EDE4] transition-colors duration-200 hover:border-[#EA8C3A] hover:bg-[#D95D24] hover:text-[#0A0908] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA8C3A] md:inline-flex"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#2C211A] text-[#F4EDE4] transition-colors duration-200 hover:border-[#D95D24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA8C3A] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="border-t border-[#2C211A] bg-[#0A0908] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center border-b border-[#2C211A]/50 text-sm font-medium text-[#C2B6A8] transition-colors hover:text-[#EA8C3A]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="mt-3 flex min-h-[44px] items-center justify-center bg-[#E66A2C] px-4 py-2.5 text-sm font-semibold text-[#0A0908] transition-colors hover:bg-[#EA8C3A]"
            >
              Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AboutEducationSection } from './components/AboutEducationSection';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0A0908] text-[#F4EDE4]">
      {/* Subtle 35mm analog film grain overlay */}
      <div aria-hidden="true" className="film-grain fixed inset-0 z-50" />

      <Navbar />

      <main>
        <HeroSection />
        <AboutEducationSection />
        <SkillsSection />
        <ProjectsSection />
        <CredentialsSection />
        <ResumeSection />
      </main>

      <ContactSection />
    </div>
  );
}

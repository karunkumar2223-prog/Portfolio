import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MetricsBar } from './components/MetricsBar';
import { ProjectsGallery } from './components/ProjectsGallery';
import { InteractiveSecurityLabs } from './components/InteractiveSecurityLabs';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { SkillsMatrix } from './components/SkillsMatrix';
import { CertificationsSection } from './components/CertificationsSection';
import { OWASPGuideSection } from './components/OWASPGuideSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedLabId, setSelectedLabId] = useState<string | undefined>(undefined);
  const [activeSection, setActiveSection] = useState('overview');

  // Active section observer
  useEffect(() => {
    const sectionIds = ['overview', 'experience', 'projects', 'labs', 'skills', 'certifications', 'owasp', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenLab = (labId: string) => {
    setSelectedLabId(labId);
    const labsSection = document.getElementById('labs');
    if (labsSection) {
      labsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 selection:bg-zinc-100 selection:text-zinc-950">
      
      {/* Navbar */}
      <Navbar
        onOpenResume={() => setResumeOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          onOpenResume={() => setResumeOpen(true)}
          onExploreProjects={handleExploreProjects}
          onOpenContact={handleOpenContact}
        />

        {/* Metrics Impact Bar */}
        <MetricsBar />

        {/* Experience & Career Timeline */}
        <ExperienceTimeline />

        {/* Projects Gallery */}
        <ProjectsGallery onOpenLab={handleOpenLab} />

        {/* Interactive Security Labs */}
        <InteractiveSecurityLabs initialLabId={selectedLabId} />

        {/* Skills & Tools Matrix */}
        <SkillsMatrix />

        {/* Certifications & Badges */}
        <CertificationsSection />

        {/* OWASP & Methodology Guide */}
        <OWASPGuideSection />

        {/* Contact Form Integration */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Printable / Printable View Resume Modal */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

    </div>
  );
}

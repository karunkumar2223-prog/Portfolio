import React, { useState, useEffect } from 'react';
import { Shield, FileText, Menu, X, Mail, Github, Linkedin, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../data/resumeData';

interface NavbarProps {
  onOpenResume: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'overview', label: 'Overview' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Project Gallery' },
    { id: 'labs', label: 'Interactive Labs' },
    { id: 'skills', label: 'Skills & Tools' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'owasp', label: 'OWASP Guide' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-zinc-800/90 py-3 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('overview');
            }}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-sm bg-zinc-100 text-[#0a0a0a] flex items-center justify-center font-bold text-xs transition-all group-hover:scale-105">
              KS
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono font-medium text-[15px] text-zinc-100 tracking-tight">
                  KARUN KUMAR
                </span>
                <span className="px-1.5 py-0.5 text-[9px] font-mono uppercase bg-zinc-900 border border-zinc-800 text-zinc-400 rounded-sm tracking-widest">
                  APPSEC
                </span>
              </div>
              <p className="text-[11px] text-zinc-500 font-mono tracking-wide">Cybersecurity Engineer @ TCS</p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1 border border-zinc-800/60 bg-zinc-900/40 p-1 rounded-md backdrop-blur-sm">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-all uppercase tracking-wider ${
                    isActive
                      ? 'text-zinc-100 bg-zinc-800 border border-zinc-700/60 shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/40'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Actions & Resume trigger */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenResume}
              className="flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-[#0a0a0a] bg-zinc-100 hover:bg-white rounded-sm transition-all shadow-sm"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 border border-transparent hover:border-zinc-800 rounded-md transition-all"
              title="Send Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 border border-transparent hover:border-zinc-800 rounded-md transition-all"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 border border-transparent hover:border-zinc-800 rounded-md transition-all"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenResume}
              className="px-2.5 py-1 text-xs font-bold uppercase tracking-widest text-[#0a0a0a] bg-zinc-100 rounded-sm"
            >
              Resume
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-300 hover:text-zinc-100 bg-zinc-900 border border-zinc-800 rounded-md"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0c0c0e] border-b border-zinc-800 px-4 pt-3 pb-5 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`block w-full text-left px-3 py-2 text-xs font-medium uppercase tracking-wider rounded-md ${
                activeSection === link.id
                  ? 'text-zinc-100 bg-zinc-800 border border-zinc-700'
                  : 'text-zinc-400 hover:bg-zinc-900'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-3 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-500">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Open for AppSec Roles
            </span>
            <div className="flex items-center gap-3">
              <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-200">
                GitHub
              </a>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-200">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

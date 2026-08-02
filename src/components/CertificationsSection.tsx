import React from 'react';
import { Award, ShieldCheck, Terminal, Lock, Code, Cpu, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/resumeData';

export const CertificationsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck': return ShieldCheck;
      case 'Terminal': return Terminal;
      case 'Lock': return Lock;
      case 'Code': return Code;
      default: return Cpu;
    }
  };

  return (
    <section id="certifications" className="py-20 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-400 font-mono text-xs font-semibold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5 text-emerald-400" />
            <span>Credentials & Verifications</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-light text-zinc-100 font-sans tracking-tight">
            Certifications & Hands-on Labs
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl font-sans">
            Industry-recognized credentials and offensive lab accreditations demonstrating theoretical and practical mastery of cybersecurity principles.
          </p>
        </div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert) => {
            const IconComponent = getIcon(cert.iconName);
            return (
              <div
                key={cert.id}
                className="cyber-card rounded-lg p-6 border border-zinc-800 hover:border-zinc-700 transition-all flex flex-col justify-between group bg-[#121215]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-sm bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="px-2 py-0.5 rounded-sm bg-zinc-900 border border-zinc-800 text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                      {cert.badgeType}
                    </span>
                  </div>

                  <h3 className="text-base font-normal text-zinc-100 font-sans group-hover:text-white transition-colors mb-1 tracking-tight">
                    {cert.name}
                  </h3>
                  <div className="text-xs font-medium text-emerald-400 font-mono mb-3">
                    Issued by: {cert.issuer}
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-emerald-400">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Active & Verified
                  </span>
                  <span className="text-zinc-500 text-[10px]">Credly Verified</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

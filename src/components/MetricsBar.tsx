import React from 'react';
import { Shield, Award, Terminal, CheckSquare, Layers } from 'lucide-react';

export const MetricsBar: React.FC = () => {
  const metrics = [
    {
      icon: Shield,
      value: "2 Years",
      label: "Professional Experience",
      subtext: "Cybersecurity Eng @ TCS"
    },
    {
      icon: Terminal,
      value: "50+",
      label: "Vulnerabilities Validated",
      subtext: "OWASP Top 10 & Business Logic"
    },
    {
      icon: Layers,
      value: "4 Major",
      label: "Technical Security Projects",
      subtext: "AI AppSec, API Lab, SOC, Scripts"
    },
    {
      icon: Award,
      value: "5 Certs",
      label: "Professional Credentials",
      subtext: "Google, CEH, CompTIA, PortSwigger"
    },
    {
      icon: CheckSquare,
      value: "100%",
      label: "OWASP & SDLC Standard",
      subtext: "CVSS v3.1 PoC & Remediation"
    }
  ];

  return (
    <section className="py-8 bg-[#0c0c0e] border-y border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {metrics.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="p-4 rounded-md bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700 transition-all flex items-start gap-3.5 group"
              >
                <div className="w-9 h-9 rounded-sm bg-zinc-800 border border-zinc-700/60 flex items-center justify-center text-zinc-100 group-hover:scale-105 transition-transform flex-shrink-0">
                  <Icon className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-light tracking-tight text-zinc-100 font-sans">
                    {item.value}
                  </div>
                  <div className="text-xs font-medium text-zinc-300 font-sans">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-zinc-500 font-mono mt-0.5">
                    {item.subtext}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle, GraduationCap, Award, Shield, ChevronDown, ChevronUp } from 'lucide-react';
import { EXPERIENCE, EDUCATION } from '../data/resumeData';

export const ExperienceTimeline: React.FC = () => {
  const [expandedRole, setExpandedRole] = useState<boolean>(true);

  return (
    <section id="experience" className="py-20 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-400 font-mono text-xs font-semibold uppercase tracking-wider mb-3">
            <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
            <span>Career History</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-light text-zinc-100 font-sans tracking-tight">
            Work Experience & Education
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl font-sans">
            Two years of hands-on security engineering at Tata Consultancy Services (TCS) delivering full-scope Web, API, and Mobile security testing alongside formal academic degrees in Computer Applications.
          </p>
        </div>

        {/* Experience Timeline Item */}
        <div className="space-y-12">
          {EXPERIENCE.map((exp) => (
            <div
              key={exp.id}
              className="cyber-card rounded-lg p-6 sm:p-8 border border-zinc-800 relative overflow-hidden bg-[#121215]"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-800/80 pb-6 mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="px-2.5 py-0.5 rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-300 font-mono text-xs font-bold uppercase tracking-wider">
                      {exp.duration}
                    </span>
                    <span className="text-xs font-mono text-zinc-500 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                      {exp.period}
                    </span>
                  </div>
                  <h3 className="text-2xl font-light text-zinc-100 font-sans tracking-tight">
                    {exp.role}
                  </h3>
                  <div className="text-sm font-medium text-emerald-400 font-mono mt-0.5">
                    {exp.company}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setExpandedRole(!expandedRole)}
                    className="px-4 py-2 rounded-sm bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 text-xs font-mono uppercase tracking-wider flex items-center gap-2 transition-all"
                  >
                    <span>{expandedRole ? 'Collapse Details' : 'Expand All 12 Duties'}</span>
                    {expandedRole ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Role Summary */}
              <p className="text-sm text-zinc-300 leading-relaxed mb-6 bg-zinc-900/60 p-4 rounded-md border border-zinc-800/80">
                {exp.summary}
              </p>

              {/* Responsibilities Grid */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-mono uppercase text-zinc-500 tracking-widest font-bold">
                  Key Professional Responsibilities & Deliverables:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-zinc-300">
                  {(expandedRole ? exp.responsibilities : exp.responsibilities.slice(0, 6)).map((resp, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-md bg-zinc-900/40 border border-zinc-800/60 flex items-start gap-3 hover:border-zinc-700 transition-all"
                    >
                      <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm leading-relaxed text-zinc-300">{resp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tools Used Pills */}
              <div className="mt-6 pt-6 border-t border-zinc-800/80">
                <h4 className="text-[10px] font-mono uppercase text-zinc-500 tracking-widest font-bold mb-3">
                  Security Tools & Methodologies Executed in Role:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {exp.toolsUsed.map((tool, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-sm bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 flex items-center gap-1.5"
                    >
                      <Shield className="w-3 h-3 text-emerald-400" />
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Education Section */}
        <div className="mt-16">
          <div className="flex items-center gap-2 mb-6">
            <GraduationCap className="w-5 h-5 text-emerald-400" />
            <h3 className="text-xl font-light text-zinc-100 font-sans tracking-tight">Academic Background</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EDUCATION.map((edu, idx) => (
              <div
                key={idx}
                className="cyber-card rounded-lg p-6 border border-zinc-800 hover:border-zinc-700 transition-all bg-[#121215]"
              >
                <div className="flex items-center justify-between text-xs font-mono text-emerald-400 mb-2">
                  <span>{edu.period}</span>
                  <span className="px-2 py-0.5 rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-400 uppercase text-[10px] tracking-wider">Degree</span>
                </div>
                <h4 className="text-lg font-normal text-zinc-100 font-sans">{edu.degree}</h4>
                <p className="text-xs font-mono text-zinc-400 mt-1">{edu.institution}</p>
                <p className="text-xs text-zinc-500 mt-2 leading-relaxed">{edu.details}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

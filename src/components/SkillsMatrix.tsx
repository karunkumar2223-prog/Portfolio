import React, { useState } from 'react';
import { Cpu, Shield, Terminal, Code, Check, Wrench, CheckCircle2 } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/resumeData';

export const SkillsMatrix: React.FC = () => {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState<number>(0);

  return (
    <section id="skills" className="py-20 bg-[#0a0a0a] border-t border-zinc-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-zinc-800/80 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-400 font-mono text-xs font-semibold uppercase tracking-wider mb-3">
              <Cpu className="w-3.5 h-3.5 text-emerald-400" />
              <span>Technical Competencies</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-light text-zinc-100 font-sans tracking-tight">
              Skills & Tool Matrix
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl font-sans">
              Categorized proficiency across Application Security, Offensive Tools, Threat Hunting, and Scripting Languages.
            </p>
          </div>

          {/* Category Selector Tabs */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
            {SKILL_CATEGORIES.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveCategoryIndex(idx)}
                className={`px-3.5 py-1.5 rounded-sm text-xs font-mono uppercase tracking-wider transition-all ${
                  activeCategoryIndex === idx
                    ? 'bg-zinc-100 text-[#0a0a0a] font-bold shadow-md'
                    : 'bg-zinc-900 text-zinc-400 hover:text-zinc-100 border border-zinc-800 hover:border-zinc-700'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Category Skill Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between bg-zinc-900/60 p-4 rounded-md border border-zinc-800">
            <h3 className="text-base font-normal text-zinc-100 font-sans flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              {SKILL_CATEGORIES[activeCategoryIndex].title}
            </h3>
            <span className="text-xs font-mono text-zinc-400">
              {SKILL_CATEGORIES[activeCategoryIndex].skills.length} Specialties
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_CATEGORIES[activeCategoryIndex].skills.map((skill, idx) => (
              <div
                key={idx}
                className="cyber-card rounded-lg p-5 border border-zinc-800 hover:border-zinc-700 transition-all flex flex-col justify-between group bg-[#121215]"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-base font-normal text-zinc-100 font-sans group-hover:text-white transition-colors">
                      {skill.name}
                    </h4>
                    <span className={`px-2 py-0.5 rounded-sm text-[10px] font-mono font-bold uppercase ${
                      skill.level === 'Expert' ? 'bg-zinc-800 text-emerald-400 border border-zinc-700' :
                      skill.level === 'Advanced' ? 'bg-zinc-800 text-cyan-400 border border-zinc-700' :
                      'bg-zinc-900 text-zinc-400 border border-zinc-800'
                    }`}>
                      {skill.level}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    {skill.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Verified in Role
                  </span>
                  <span className="text-zinc-500">{skill.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Operating Systems & Environment Callout Bar */}
        <div className="mt-12 p-6 rounded-lg bg-[#121215] border border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="text-sm font-normal text-zinc-100 font-sans flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-400" />
              Primary Security Environments & Operating Systems
            </h4>
            <p className="text-xs text-zinc-400 font-sans">
              Offensive Kali Linux desktop, Linux Server administration, Dockerized container targets, VirtualBox labs, and Windows.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-mono">
            <span className="px-3 py-1.5 rounded-sm bg-zinc-900 border border-zinc-800 text-emerald-400 font-bold">
              Kali Linux (Offensive)
            </span>
            <span className="px-3 py-1.5 rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-300">
              Linux / Bash
            </span>
            <span className="px-3 py-1.5 rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-300">
              Windows Workstation
            </span>
            <span className="px-3 py-1.5 rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-300">
              Docker / VirtualBox
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};

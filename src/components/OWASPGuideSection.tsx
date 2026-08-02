import React, { useState } from 'react';
import { BookOpen, Shield, Code, Bug, AlertTriangle, CheckCircle, ChevronRight } from 'lucide-react';
import { OWASP_TOP_10_ITEMS, METHODOLOGIES } from '../data/resumeData';

export const OWASPGuideSection: React.FC = () => {
  const [selectedOwaspIndex, setSelectedOwaspIndex] = useState<number>(0);

  const activeItem = OWASP_TOP_10_ITEMS[selectedOwaspIndex];

  return (
    <section id="owasp" className="py-20 bg-[#0a0a0a] border-t border-zinc-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-400 font-mono text-xs font-semibold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
            <span>Standards & Methodologies Knowledge Hub</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-light text-zinc-100 font-sans tracking-tight">
            OWASP & Secure SDLC Methodology Reference
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl font-sans">
            Practical penetration testing strategy and developer remediation reference applied during security engagements at TCS.
          </p>
        </div>

        {/* Methodologies List Pill Row */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-10">
          {METHODOLOGIES.map((m, idx) => (
            <div
              key={idx}
              className="p-3 rounded-md bg-[#121215] border border-zinc-800 text-center space-y-1 hover:border-zinc-700 transition-all"
            >
              <div className="text-xs font-bold font-mono text-emerald-400">{m.name}</div>
              <div className="text-[10px] text-zinc-400 line-clamp-2 font-sans">{m.description}</div>
            </div>
          ))}
        </div>

        {/* OWASP Top 10 Interactive Selector & Detail Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: OWASP Category Menu */}
          <div className="lg:col-span-5 space-y-2">
            <label className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block mb-2 font-bold">
              Select OWASP Category:
            </label>
            {OWASP_TOP_10_ITEMS.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedOwaspIndex(idx)}
                className={`w-full p-3.5 rounded-md text-left font-mono transition-all border flex items-center justify-between ${
                  selectedOwaspIndex === idx
                    ? 'bg-zinc-800 border-zinc-700 text-zinc-100'
                    : 'bg-[#121215] border-zinc-800/80 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900'
                }`}
              >
                <div>
                  <span className="text-xs font-bold text-emerald-400 mr-2">{item.code}</span>
                  <span className="text-xs sm:text-sm font-medium font-sans">{item.title}</span>
                </div>
                <ChevronRight className={`w-4 h-4 text-emerald-400 transition-transform ${
                  selectedOwaspIndex === idx ? 'translate-x-1' : 'opacity-40'
                }`} />
              </button>
            ))}
          </div>

          {/* Right Column: Detailed Strategy & Remediation */}
          <div className="lg:col-span-7 bg-[#121215] p-6 sm:p-8 rounded-lg border border-zinc-800 space-y-6">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div>
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                  {activeItem.code} Standard
                </span>
                <h3 className="text-xl font-normal text-zinc-100 font-sans mt-0.5 tracking-tight">
                  {activeItem.title}
                </h3>
              </div>
              <span className="px-2.5 py-1 rounded-sm bg-rose-950/60 text-rose-300 border border-rose-800/80 text-[10px] font-mono uppercase font-bold">
                Impact: {activeItem.impact}
              </span>
            </div>

            {/* Overview */}
            <div>
              <h4 className="text-[10px] font-mono text-zinc-500 uppercase mb-1 font-bold tracking-widest">Category Summary:</h4>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed bg-zinc-900/60 p-4 rounded-md border border-zinc-800 font-sans">
                {activeItem.summary}
              </p>
            </div>

            {/* Testing Approach */}
            <div>
              <h4 className="text-[10px] font-mono text-amber-400 uppercase mb-1 font-bold tracking-widest flex items-center gap-1.5">
                <Bug className="w-3.5 h-3.5" /> Karun's Testing & Validation Strategy:
              </h4>
              <p className="text-xs text-zinc-300 leading-relaxed bg-zinc-900/60 p-4 rounded-md border border-zinc-800 font-mono">
                {activeItem.testingApproach}
              </p>
            </div>

            {/* Recommended Developer Remediation */}
            <div>
              <h4 className="text-[10px] font-mono text-emerald-400 uppercase mb-1 font-bold tracking-widest flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5" /> Remediation Standard:
              </h4>
              <p className="text-xs text-zinc-300 leading-relaxed bg-emerald-950/30 p-4 rounded-md border border-emerald-900/40 font-mono">
                {activeItem.remediation}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

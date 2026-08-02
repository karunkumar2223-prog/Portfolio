import React, { useState } from 'react';
import { X, ExternalLink, Code2, Copy, Check, Terminal, Shield, Cpu, Play } from 'lucide-react';
import { Project } from '../data/resumeData';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenLab: (labId: string) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onOpenLab
}) => {
  const [copied, setCopied] = useState(false);

  if (!project) return null;

  const handleCopy = () => {
    if (project.codeSnippet) {
      navigator.clipboard.writeText(project.codeSnippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#0c0c0e] border border-zinc-800 rounded-lg shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="bg-[#0a0a0a] px-6 py-4 border-b border-zinc-800 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-sm bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-200 font-mono text-xs font-bold">
              {project.category.substring(0, 3).toUpperCase()}
            </div>
            <div>
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
                {project.category} Project
              </span>
              <h3 className="text-base font-normal text-zinc-100 font-sans leading-tight">
                {project.title}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-zinc-100 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-sm transition-all"
            aria-label="Close Modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-zinc-300">
          
          {/* Subtitle & High-Level Summary */}
          <div className="p-4 bg-zinc-900/60 rounded-md border border-zinc-800/80">
            <h4 className="text-xs font-mono font-semibold text-emerald-400 mb-1">
              {project.subtitle}
            </h4>
            <p className="text-sm text-zinc-300 leading-relaxed font-sans">
              {project.description}
            </p>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-4">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="p-3 bg-zinc-900/40 rounded-sm border border-zinc-800 text-center">
                <div className="text-base font-light text-zinc-100 font-sans">{m.value}</div>
                <div className="text-[11px] text-zinc-500">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Tech Stack Chips */}
          <div>
            <h4 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2 font-bold">
              Technology Stack & Security Tools
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-sm bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Detailed Breakdown */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-300 mb-3 flex items-center gap-2 font-bold">
              <Shield className="w-4 h-4 text-emerald-400" />
              Technical Implementation Highlights
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-zinc-300 font-sans">
              {project.detailedDescription.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Code Snippet Box */}
          {project.codeSnippet && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-zinc-400 flex items-center gap-1.5">
                  <Code2 className="w-4 h-4 text-emerald-400" />
                  {project.codeSnippet.filename}
                </span>
                <button
                  onClick={handleCopy}
                  className="text-xs font-mono text-zinc-400 hover:text-zinc-100 flex items-center gap-1 px-2 py-1 rounded-sm bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition-all"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Code'}</span>
                </button>
              </div>
              <div className="bg-[#08080a] p-4 rounded-md border border-zinc-800 font-mono text-xs overflow-x-auto text-emerald-300/90 leading-relaxed max-h-60">
                <pre>{project.codeSnippet.code}</pre>
              </div>
            </div>
          )}

          {/* Sample Vulnerabilities Table */}
          {project.sampleVulnerabilities && project.sampleVulnerabilities.length > 0 && (
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-300 mb-3 flex items-center gap-2 font-bold">
                <Terminal className="w-4 h-4 text-amber-400" />
                Vulnerability Findings & Remediation Reference
              </h4>
              <div className="space-y-3">
                {project.sampleVulnerabilities.map((v, idx) => (
                  <div key={idx} className="p-3.5 bg-zinc-900/60 rounded-md border border-zinc-800 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-zinc-100 font-mono">{v.type}</span>
                      <span className={`px-2 py-0.5 rounded-sm font-mono text-[10px] uppercase ${
                        v.severity === 'Critical' ? 'bg-rose-950/60 text-rose-300 border border-rose-800/80' :
                        v.severity === 'High' ? 'bg-amber-950/60 text-amber-300 border border-amber-800/80' :
                        'bg-zinc-800 text-zinc-300 border border-zinc-700'
                      }`}>
                        {v.severity} • CVSS {v.cvss}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 font-sans">{v.description}</p>
                    <div className="text-[11px] font-mono text-emerald-400 bg-emerald-950/30 p-2 rounded-sm border border-emerald-900/40">
                      <strong>Remediation:</strong> {v.remediation}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="bg-[#0a0a0a] px-6 py-4 border-t border-zinc-800 flex items-center justify-between">
          <button
            onClick={() => {
              onClose();
              onOpenLab(project.id);
            }}
            className="px-4 py-2 rounded-sm bg-zinc-100 hover:bg-white text-[#0a0a0a] font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-sm"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Launch Simulator</span>
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-sm bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-semibold border border-zinc-800 uppercase tracking-wider"
          >
            Close Details
          </button>
        </div>

      </div>
    </div>
  );
};

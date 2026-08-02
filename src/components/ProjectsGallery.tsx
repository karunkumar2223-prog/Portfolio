import React, { useState } from 'react';
import { Shield, ExternalLink, ArrowRight, Code, Terminal, Cpu, Play, CheckCircle } from 'lucide-react';
import { PROJECTS, Project } from '../data/resumeData';
import { ProjectDetailModal } from './ProjectDetailModal';

interface ProjectsGalleryProps {
  onOpenLab: (labId: string) => void;
}

export const ProjectsGallery: React.FC<ProjectsGalleryProps> = ({ onOpenLab }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProjectModal, setActiveProjectModal] = useState<Project | null>(null);

  const categories = ['All', 'AppSec & AI', 'API Security', 'Threat Hunting', 'Automation'];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-zinc-800/80 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-400 font-mono text-xs font-semibold uppercase tracking-wider mb-3">
              <Shield className="w-3.5 h-3.5 text-emerald-400" />
              <span>Engineering Artifacts</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-light text-zinc-100 font-sans tracking-tight">
              Technical Project Gallery
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl font-sans">
              Practical security engineering projects built by Karun Kumar Sangadi covering AI-assisted vulnerability management, REST API security, threat detection labs, and Python automation tools.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-sm text-xs font-mono uppercase tracking-wider transition-all ${
                  selectedCategory === cat
                    ? 'bg-zinc-100 text-[#0a0a0a] font-bold shadow-md'
                    : 'bg-zinc-900 text-zinc-400 hover:text-zinc-100 border border-zinc-800 hover:border-zinc-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="cyber-card rounded-lg p-6 border border-zinc-800 hover:border-zinc-700 flex flex-col justify-between group transition-all bg-[#121215]"
            >
              <div>
                {/* Header row */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-300 text-[10px] uppercase font-mono tracking-widest font-bold">
                    {project.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-500">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> Verified PoC
                  </div>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-xl font-normal text-zinc-100 font-sans group-hover:text-white transition-colors mb-2 leading-snug tracking-tight">
                  {project.title}
                </h3>
                <p className="text-xs font-mono text-emerald-400/90 mb-3">
                  {project.subtitle}
                </p>
                <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3 mb-5">
                  {project.description}
                </p>

                {/* Key Metrics row */}
                <div className="grid grid-cols-3 gap-2 py-3 px-3 rounded-md bg-zinc-900/60 border border-zinc-800/80 mb-5">
                  {project.metrics.map((m, idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-sm font-bold text-zinc-100 font-mono">{m.value}</div>
                      <div className="text-[10px] text-zinc-500 truncate">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.techStack.slice(0, 5).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-sm bg-zinc-900 border border-zinc-800/80 text-[11px] font-mono text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 5 && (
                    <span className="px-2 py-0.5 rounded-sm bg-zinc-900 text-[11px] font-mono text-zinc-600">
                      +{project.techStack.length - 5}
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-4 border-t border-zinc-800/80">
                <button
                  onClick={() => setActiveProjectModal(project)}
                  className="flex-1 px-4 py-2.5 rounded-sm bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 text-xs font-bold font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  <span>Deep Dive</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onOpenLab(project.id)}
                  className="px-4 py-2.5 rounded-sm bg-zinc-100 hover:bg-white text-[#0a0a0a] text-xs font-bold font-mono uppercase tracking-wider flex items-center gap-2 transition-all shadow-sm"
                  title="Launch Interactive Lab Simulator"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Demo Lab</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Detail Modal */}
      <ProjectDetailModal
        project={activeProjectModal}
        onClose={() => setActiveProjectModal(null)}
        onOpenLab={(labId) => {
          setActiveProjectModal(null);
          onOpenLab(labId);
        }}
      />
    </section>
  );
};

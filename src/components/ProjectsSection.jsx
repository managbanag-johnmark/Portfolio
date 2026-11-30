import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  ArrowUpRight,
  CheckCircle2,
  Layers
} from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function ProjectsSection() {
  const [expandedId, setExpandedId] = useState('puptas');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [activeStageMap, setActiveStageMap] = useState({
    puptas: 0,
    'movie-reco': 0,
    'disk-man': 0
  });

  const filters = [
    { id: 'all', label: 'All Work (03)' },
    { id: 'puptas', label: 'Backend & Laravel' },
    { id: 'movie-reco', label: 'Python QA' },
    { id: 'disk-man', label: 'PowerShell QA' }
  ];

  const filteredProjects =
    selectedFilter === 'all'
      ? resumeData.projects
      : resumeData.projects.filter((p) => p.id === selectedFilter);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="projects"
      className="py-16 md:py-28 border-t border-zinc-200/80 dark:border-zinc-800/80"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Minimal Section Heading & Mobile-Scrollable Filter Bar */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <div className="space-y-2">
              <div className="font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                01 / Selected Work
              </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
                  Projects &amp; Technical Experience
                </h2>
            </div>

            {/* Horizontal Scrollable Filter Pills for Mobile & Desktop */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
              {filters.map((f) => (
                <button
                  key={f.id}
                  onClick={() => {
                    setSelectedFilter(f.id);
                    if (f.id !== 'all') setExpandedId(f.id);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono font-medium whitespace-nowrap transition-all active:scale-95 ${selectedFilter === f.id
                      ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 shadow-sm'
                      : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700'
                    }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Minimal Editorial Project List */}
          <div className="space-y-6">
              {
                filteredProjects.map((project) => {
                  const isExpanded = expandedId === project.id;
                  const activeStageIdx = activeStageMap[project.id] || 0;

                  return (
                    <article
                      key={project.id}
                      onMouseMove={handleMouseMove}
                      className="spotlight-card group rounded-2xl bg-white dark:bg-zinc-900/50 border border-zinc-200/90 dark:border-zinc-800/90 hover:border-zinc-400/80 dark:hover:border-zinc-700 transition-all duration-300"
                    >
                        <div className="relative z-10 p-5 sm:p-8 space-y-5 sm:space-y-6">
                          {/* Top Row: Index, Role & Live Link */}
                                <div className="flex flex-wrap items-center justify-between gap-2.5">
                                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                                    <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">
                                      {project.number}
                                    </span>
                                      <span className="font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-300 font-semibold">
                                        {project.role}
                                      </span>
                                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                          {project.status}
                                        </span>
                                      </div>

                                      {project.liveUrl ? (
                                        <a
                                          href={project.liveUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:opacity-90 active:scale-95 transition-all"
                                        >
                                          <span className="truncate max-w-[190px] sm:max-w-none">
                                            {project.liveLabel}
                                          </span>
                                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                                        </a>
                                      ) : (
                                        <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                                          {project.liveLabel}
                                        </span>
                                      )}
                                  </div>

                                  {/* Title & Subtitle */}
                                      <div className="space-y-1">
                                        <h3 className="text-xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                                          {project.title}
                                        </h3>
                                          <p className="text-xs sm:text-sm font-medium text-zinc-500 dark:text-zinc-400">
                                            {project.subtitle}
                                          </p>
                                      </div>

                                      {/* Bullet Points */}
                                      <ul className="space-y-2.5 pt-1">
                                        {project.highlights.map((bullet, idx) => (
                                          <li
                                            key={idx}
                                            className="flex items-start gap-3 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed"
                                          >
                                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-zinc-400 dark:bg-zinc-500 shrink-0" />
                                            <span>{bullet}</span>
                                          </li>
                                        ))}
                                      </ul>

                                        {/* Bottom Bar: Tech Stack & Interactive Architecture Toggle */}
                                        <div className="pt-4 border-t border-zinc-200/70 dark:border-zinc-800/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                          <div className="flex flex-wrap gap-1.5">
                                            {project.techStack.map((tech) => (
                                              <span
                                                key={tech}
                                                className="px-2.5 py-1 rounded-md text-xs font-mono bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-700/60"
                                              >
                                                {tech}
                                              </span>
                                            ))}
                                          </div>

                                          <button
                                            onClick={() => toggleExpand(project.id)}
                                            className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-mono text-xs font-semibold bg-zinc-100 dark:bg-zinc-800/90 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 active:scale-95 transition-all"
                                          >
                                            <Layers className="w-3.5 h-3.5" />
                                            <span>
                                              {isExpanded ? 'Hide Workflow' : 'Inspect Workflow'}
                                            </span>
                                            {isExpanded ? (
                                              <ChevronUp className="w-3.5 h-3.5" />
                                            ) : (
                                              <ChevronDown className="w-3.5 h-3.5" />
                                            )}
                                          </button>
                                        </div>
                                      </div>

                                      {/* Interactive 4-Stage Architecture / QA Pipeline Drawer */}
                                      {isExpanded && (
                                            <div className="relative z-10 px-5 sm:px-8 py-5 sm:py-6 bg-zinc-50/90 dark:bg-zinc-950/70 border-t border-zinc-200/80 dark:border-zinc-800/80 space-y-4">
                                              <div className="flex items-center justify-between">
                                                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                                  Interactive System &amp; QA Pipeline (Tap a stage)
                                                </span>
                                                <span className="font-mono text-[11px] text-zinc-400">
                                                  Stage {activeStageIdx + 1} of {project.architectureSteps.length}
                                                </span>
                                              </div>

                                                {/* Interactive Stage Cards */}
                                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
                                                  {project.architectureSteps.map((step, sIdx) => {
                                                    const isStageActive = activeStageIdx === sIdx;
                                                    return (
                                                      <button
                                                        key={sIdx}
                                                        type="button"
                                                        onClick={() =>
                                                          setActiveStageMap((prev) => ({
                                                            ...prev,
                                                            [project.id]: sIdx
                                                          }))
                                                        }
                                                        className={`text-left p-4 rounded-xl border transition-all active:scale-[0.98] ${isStageActive
                                                            ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 border-zinc-900 dark:border-zinc-100 shadow-md'
                                                            : 'bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border-zinc-200/80 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700'
                                                          }`}
                                                      >
                                                        <div className="flex items-center justify-between gap-2">
                                                          <span
                                                            className={`font-mono text-xs font-bold ${isStageActive
                                                                ? 'text-white dark:text-zinc-950'
                                                                : 'text-zinc-900 dark:text-zinc-100'
                                                              }`}
                                                          >
                                                            {step.stage}
                                                          </span>
                                                          <CheckCircle2
                                                            className={`w-3.5 h-3.5 shrink-0 ${isStageActive
                                                                ? 'text-emerald-400 dark:text-emerald-600'
                                                                : 'text-zinc-300 dark:text-zinc-700'
                                                              }`}
                                                          />
                                                        </div>
                                                        <p
                                                          className={`text-xs mt-1.5 leading-relaxed ${isStageActive
                                                              ? 'text-zinc-200 dark:text-zinc-700'
                                                              : 'text-zinc-500 dark:text-zinc-400'
                                                            }`}
                                                        >
                                                          {step.detail}
                                                        </p>
                                                      </button>
                                                    );
                                                  })}
                                                </div>
                                              </div>
                )}
                                            </article>
                                            );
          })}
                                          </div>
                                        </div>
    </section>
                                    );
}

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function SkillsSection() {
  const [selectedGroup, setSelectedGroup] = useState('all');
  const [selectedSkill, setSelectedSkill] = useState(null);

  const filterGroups = [
    { id: 'all', label: 'All Domains (09)' },
    { id: 'web-dev', label: 'Backend, Frontend & DevOps', ids: ['backend-dev', 'frontend-dev', 'infra-devops', 'db-data'] },
    { id: 'qa-sec', label: 'QA & Security', ids: ['qa-ops', 'security'] },
    { id: 'sys-net', label: 'Systems, Net & Tools', ids: ['systems-admin', 'networking', 'tools-scripting'] }
  ];

  const activeGroupObj = filterGroups.find((g) => g.id === selectedGroup);
  const displayedCategories =
    selectedGroup === 'all'
      ? resumeData.skillCategories
      : resumeData.skillCategories.filter((c) => activeGroupObj?.ids?.includes(c.id));

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="skills"
      className="py-16 md:py-28 border-t border-zinc-200/80 dark:border-zinc-800/80"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Minimal Section Heading & Filter Pills */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <div className="space-y-2">
              <div className="font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                02 / Capabilities
              </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
                  Technical Skills
                </h2>
            </div>

            {/* Mobile Scrollable Filter Bar */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
              {filterGroups.map((grp) => (
                <button
                  key={grp.id}
                  onClick={() => setSelectedGroup(grp.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono font-medium whitespace-nowrap transition-all active:scale-95 ${selectedGroup === grp.id
                      ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 shadow-sm'
                      : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700'
                    }`}
                >
                  {grp.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Selected Skill Context Banner */}
          {selectedSkill && (
            <div className="mb-6 p-4 rounded-2xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 flex items-center justify-between gap-4 text-xs sm:text-sm animate-fadeIn">
              <div className="flex items-center gap-2.5 min-w-0">
                <Sparkles className="w-4 h-4 shrink-0 text-emerald-400 dark:text-emerald-600" />
                <span className="truncate">
                  <strong className="font-bold">{selectedSkill.skill}</strong> —{' '}
                  <span className="opacity-80">{selectedSkill.category}</span>
                </span>
              </div>
              <button
                onClick={() => setSelectedSkill(null)}
                className="font-mono text-[11px] underline opacity-75 hover:opacity-100 shrink-0"
              >
                Clear
              </button>
            </div>
          )}

          {/* 2x2 Architectural Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {displayedCategories.map((group) => (
                  <div
                    key={group.id}
                    onMouseMove={handleMouseMove}
                    className="spotlight-card p-5 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900/50 border border-zinc-200/90 dark:border-zinc-800/90 hover:border-zinc-400/70 dark:hover:border-zinc-700 transition-all flex flex-col justify-between space-y-5"
                  >
                      <div className="relative z-10 space-y-2">
                        <div className="flex items-center justify-between">
                            <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                              {group.index}
                            </span>
                            <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                              {group.skills.length} skills
                            </span>
                        </div>
                          <h3 className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-white tracking-tight pt-1">
                            {group.category}
                          </h3>
                          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                            {group.description}
                          </p>
                      </div>

                        <div className="relative z-10 flex flex-wrap gap-2 pt-1">
                          {group.skills.map((skill) => {
                            const isActive = selectedSkill?.skill === skill;
                            return (
                              <button
                                key={skill}
                                type="button"
                                onClick={() =>
                                  setSelectedSkill(
                                    isActive
                                      ? null
                                      : { skill, category: group.category }
                                  )
                                }
                                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all active:scale-95 ${isActive
                                    ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 border border-zinc-900 dark:border-zinc-100 shadow-sm'
                                    : 'bg-zinc-100/90 dark:bg-zinc-800/80 text-zinc-800 dark:text-zinc-200 border border-zinc-200/70 dark:border-zinc-700/70 hover:border-zinc-400 dark:hover:border-zinc-500'
                                  }`}
                              >
                                {skill}
                              </button>
                            );
                          })}
                        </div>
                      </div>
          ))}
                    </div>
                  </div>
    </section>
            );
}

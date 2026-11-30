import React from 'react';
import { resumeData } from '../data/resumeData';

export default function EducationSection() {
  return (
    <section
      id="education"
      className="py-20 md:py-28 border-t border-zinc-200/80 dark:border-zinc-800/80"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Minimal Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div className="space-y-2">
            <div className="font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              03 / Academic Foundation
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
              Education
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 max-w-xs">
            Academic training in systems administration, information security, databases, and networking.
          </p>
        </div>

        {/* Clean Editorial Education List */}
        <div className="space-y-6">
          {resumeData.education.map((edu, index) => (
            <div
              key={index}
              className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900/50 border border-zinc-200/90 dark:border-zinc-800/90 flex flex-col md:flex-row md:items-start justify-between gap-6"
            >
              <div className="space-y-3 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  <span>{edu.period}</span>
                  <span>•</span>
                  <span>{edu.location}</span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white tracking-tight">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-sm sm:text-base font-medium text-zinc-600 dark:text-zinc-300">
                    {edu.degree}
                  </p>
                </div>

                {edu.coursework && edu.coursework.length > 0 && (
                  <div className="pt-2 space-y-2">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                      Relevant Coursework
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="px-3 py-1 rounded-lg text-xs bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border border-zinc-200/70 dark:border-zinc-700/70"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="shrink-0">
                <span className="inline-block font-mono text-xs px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
                  {edu.statusBadge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

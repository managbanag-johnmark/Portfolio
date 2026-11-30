import React, { useState, useEffect } from 'react';
import {
  X,
  Download,
  ExternalLink,
  FileText,
  Smartphone,
  Monitor
} from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function ResumeModal({ isOpen, onClose }) {
  // Default to digital mobile-friendly view on narrow screens (<640px)
  const [viewMode, setViewMode] = useState('pdf');

  useEffect(() => {
    if (isOpen && window.innerWidth < 640) {
      setViewMode('digital');
    } else if (isOpen) {
      setViewMode('pdf');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-zinc-950/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[92vh] sm:h-[90vh] rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
              <div className="px-4 sm:px-5 py-3.5 bg-zinc-50 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="p-2 rounded-lg bg-zinc-200/80 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                      <div className="min-w-0">
                        <h3 className="text-xs sm:text-sm font-bold text-zinc-950 dark:text-white truncate">
                          Managbanag_JohnMark_Resume
                        </h3>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                            {resumeData.personal.name}
                          </p>
                      </div>
                  </div>

                    <div className="flex items-center gap-1.5 sm:gap-2">
                      {/* Interactive Mode Switcher (PDF vs Mobile/Digital Reader) */}
                      <div className="inline-flex p-0.5 rounded-lg bg-zinc-200/80 dark:bg-zinc-800 border border-zinc-300/60 dark:border-zinc-700">
                        <button
                          onClick={() => setViewMode('digital')}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${viewMode === 'digital'
                              ? 'bg-white dark:bg-zinc-900 text-zinc-950 dark:text-white shadow-sm'
                              : 'text-zinc-600 dark:text-zinc-400'
                            }`}
                          title="Mobile-Friendly Interactive View"
                        >
                          <Smartphone className="w-3 h-3" />
                          <span>Reader</span>
                        </button>
                        <button
                          onClick={() => setViewMode('pdf')}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${viewMode === 'pdf'
                              ? 'bg-white dark:bg-zinc-900 text-zinc-950 dark:text-white shadow-sm'
                              : 'text-zinc-600 dark:text-zinc-400'
                            }`}
                          title="Original PDF Document"
                        >
                          <Monitor className="w-3 h-3" />
                          <span>PDF</span>
                        </button>
                      </div>

                      <a
                        href={resumeData.personal.resumePdfUrl}
                        download="Managbanag_JohnMark_Resume.pdf"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:opacity-90 transition-opacity"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">PDF</span>
                      </a>

                      <a
                        href={resumeData.personal.resumeDocxUrl}
                        download="Managbanag_JohnMark_Resume.docx"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-zinc-200/80 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>DOCX</span>
                      </a>

                      <a
                        href={resumeData.personal.resumePdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-zinc-200/80 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white"
                        title="Open PDF in new tab"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>

                      <button
                        onClick={onClose}
                        className="p-1.5 rounded-lg bg-zinc-200/80 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-rose-500"
                        title="Close viewer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                    {/* Modal Body */}
                    <div className="flex-1 bg-zinc-100 dark:bg-zinc-950 relative overflow-y-auto">
                      {viewMode === 'pdf' ? (
                        <iframe
                          src={`${resumeData.personal.resumePdfUrl}#view=FitH`}
                          title="John Mark E. Managbanag Resume PDF"
                          className="w-full h-full border-0"
                        />
                      ) : (
                        /* Mobile-Friendly Responsive Digital Resume Sheet */
                        <div className="max-w-3xl mx-auto my-4 sm:my-8 p-6 sm:p-10 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6 text-zinc-900 dark:text-zinc-100">
                          <div className="text-center border-b border-zinc-200 dark:border-zinc-800 pb-5 space-y-1.5">
                            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight uppercase">
                              {resumeData.personal.name}
                            </h2>
                            <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 leading-relaxed">
                              {resumeData.personal.location} • {resumeData.personal.phone} •{' '}
                              {resumeData.personal.email} • {resumeData.personal.githubHandle}
                            </p>
                          </div>

                          {/* Education */}
                          <div className="space-y-2">
                            <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 border-b border-zinc-200 dark:border-zinc-800 pb-1 font-bold">
                              Education
                            </h3>
                            {resumeData.education.map((edu, idx) => (
                              <div key={idx} className="text-xs sm:text-sm space-y-0.5">
                                <div className="font-bold">
                                  {edu.institution}{' '}
                                  <span className="font-normal text-zinc-500">
                                    | {edu.location}
                                  </span>
                                </div>
                                <div className="italic text-zinc-600 dark:text-zinc-300">
                                  {edu.degree} | {edu.period}
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Technical Skills */}
                          <div className="space-y-2">
                            <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 border-b border-zinc-200 dark:border-zinc-800 pb-1 font-bold">
                              Technical Skills
                            </h3>
                            <ul className="space-y-1.5 text-xs sm:text-sm">
                              {resumeData.skillCategories.map((cat) => (
                                <li key={cat.id} className="leading-relaxed">
                                  <span className="font-bold">{cat.category}:</span>{' '}
                                  <span className="text-zinc-600 dark:text-zinc-300">
                                    {cat.skills.join(', ')}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Projects */}
                          <div className="space-y-4">
                            <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 border-b border-zinc-200 dark:border-zinc-800 pb-1 font-bold">
                              Projects &amp; Technical Experience
                            </h3>
                            {resumeData.projects.map((proj) => (
                              <div key={proj.id} className="space-y-1.5 text-xs sm:text-sm">
                                <div className="font-bold">
                                  {proj.title} —{' '}
                                  <span className="italic font-semibold">{proj.role}</span>
                                </div>
                                <div className="italic text-xs text-zinc-500 dark:text-zinc-400">
                                  {proj.subtitle} | {proj.techStack.join(', ')}
                                  {proj.liveUrl ? ` | Live Site: ${proj.liveLabel}` : ''}
                                </div>
                                <ul className="list-disc list-inside space-y-1 text-zinc-600 dark:text-zinc-300 pt-0.5">
                                  {proj.highlights.map((h, i) => (
                                    <li key={i} className="leading-relaxed">
                                      {h}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                );
}

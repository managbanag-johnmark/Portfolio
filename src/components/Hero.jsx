import React, { useState } from 'react';
import {
  MapPin,
  Mail,
  Phone,
  Github,
  Facebook,
  FileText,
  Download,
  ArrowUpRight,
  Copy,
  Check,
  Sparkles,
  RotateCw
} from 'lucide-react';
import { resumeData } from '../data/resumeData';

  export default function Hero({ onOpenResume, onNotify }) {
    const [copiedField, setCopiedField] = useState(null);
    const [showPhotoSpec, setShowPhotoSpec] = useState(false);

    const copyToClipboard = (value, label) => {
      navigator.clipboard.writeText(value);
      setCopiedField(label);
      if (onNotify) {
        onNotify(`Copied ${value} to clipboard`);
      }
      setTimeout(() => setCopiedField(null), 2000);
    };

    const metricTargets = ['#projects', '#skills', 'https://puptas.undraftedbsit2027.com', '#education'];

    return (
        <section id="about" className="pt-28 pb-16 md:pt-40 md:pb-24 relative">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
                {/* Left Column: Minimal Editorial Introduction */}
                  <div className="md:col-span-8 space-y-5 sm:space-y-6 order-2 md:order-1">
                    {/* Subtle Kicker */}
                      <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-300/70 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 font-mono text-[11px] sm:text-xs">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                        </span>
                        <span>{resumeData.personal.academicStatus}</span>
                      </div>

                      {/* Name & Role */}
                          <div className="space-y-2.5">
                            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.1]">
                              John Mark E. Managbanag
                            </h1>
                              <p className="text-base sm:text-xl font-medium text-zinc-600 dark:text-zinc-400">
                                {resumeData.personal.title}
                              </p>
                          </div>

                          {/* Catchy Bio */}
                          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
                            <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                              {resumeData.personal.summaryLead}
                            </span>{' '}
                            {resumeData.personal.summary}
                          </p>

                          {/* Interactive Contact Chips (Mobile Scrollable / Wrap) */}
                          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-mono text-zinc-600 dark:text-zinc-400">
                              <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800/90">
                                <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                                <span className="truncate">Taguig City, Metro Manila</span>
                              </span>

                              <button
                                onClick={() => copyToClipboard(resumeData.personal.email, 'email')}
                                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800/90 hover:border-zinc-400 dark:hover:border-zinc-600 active:scale-95 transition-all"
                                title="Tap to copy email"
                              >
                                <Mail className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                                <span className="truncate">{resumeData.personal.email}</span>
                                {copiedField === 'email' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                                ) : (
                  <Copy className="w-3 h-3 opacity-50 shrink-0" />
                                )}
                              </button>

                              <button
                                onClick={() => copyToClipboard(resumeData.personal.phone, 'phone')}
                                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800/90 hover:border-zinc-400 dark:hover:border-zinc-600 active:scale-95 transition-all"
                                title="Tap to copy phone"
                              >
                                <Phone className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                                <span>{resumeData.personal.phone}</span>
                                {copiedField === 'phone' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                                ) : (
                  <Copy className="w-3 h-3 opacity-50 shrink-0" />
                                )}
                              </button>
                          </div>

                            {/* Mobile-Friendly Action Buttons */}
                            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 pt-2">
                              <a
                                href="#projects"
                                className="col-span-1 inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-white active:scale-[0.98] transition-all"
                              >
                                <span>Selected Work</span>
                                <ArrowUpRight className="w-4 h-4" />
                              </a>

                              <button
                                onClick={onOpenResume}
                                className="col-span-1 inline-flex items-center justify-center gap-2 px-4 py-3 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700 active:scale-[0.98] transition-all"
                              >
                                <FileText className="w-4 h-4 text-zinc-500" />
                                <span>Preview Resume</span>
                              </button>

                              <div className="col-span-2 sm:col-span-1 flex items-center gap-2">
                                <a
                                  href={resumeData.personal.resumePdfUrl}
                                  download="Managbanag_JohnMark_Resume.pdf"
                                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700 active:scale-95 transition-all"
                                  title="Download Resume PDF"
                                >
                                  <Download className="w-4 h-4 text-zinc-500" />
                                  <span>PDF</span>
                                </a>

                                <a
                                  href={resumeData.personal.github}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700 active:scale-95 transition-all"
                                >
                                  <Github className="w-4 h-4 text-zinc-500" />
                                  <span>GitHub</span>
                                </a>

                                <a
                                  href={resumeData.personal.facebook}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700 active:scale-95 transition-all"
                                >
                                  <Facebook className="w-4 h-4 text-zinc-500" />
                                  <span>Facebook</span>
                                </a>
                              </div>
                            </div>
                          </div>

                              {/* Right Column: Interactive Portrait Card (Tap to Flip Spec Card) */}
                              <div className="md:col-span-4 order-1 md:order-2 flex justify-center md:justify-end">
                                <div
                                  onClick={() => setShowPhotoSpec(!showPhotoSpec)}
                                  className="relative group w-44 sm:w-56 md:w-64 cursor-pointer select-none"
                                  title="Click or tap to toggle engineer profile spec"
                                >
                                  {/* Subtle Architectural Offset Frame */}
                                  <div className="absolute -inset-2 rounded-3xl border border-zinc-200/80 dark:border-zinc-800/80 -z-10 transition-transform duration-500 group-hover:scale-[1.03]" />

                                      <div className="overflow-hidden rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl transition-all duration-300">
                                        <div className="relative aspect-[4/5] w-full bg-white flex items-end justify-center overflow-hidden">
                                          <img
                                            src={resumeData.personal.avatarUrl}
                                            alt={resumeData.personal.name}
                                            className={`w-full h-full object-cover object-top transition-all duration-500 ${showPhotoSpec
                                                ? 'scale-105 blur-sm brightness-50'
                                                : 'group-hover:scale-[1.03]'
                                              }`}
                                          />

                                          {/* Interactive Spec Overlay when Tapped/Clicked */}
                                          {showPhotoSpec && (
                                            <div className="absolute inset-0 p-4 bg-zinc-950/85 text-white flex flex-col justify-between font-mono text-xs animate-fadeIn">
                                              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                                                <span className="text-emerald-400 font-semibold">● SYS.PROFILE</span>
                                                <span className="text-[10px] text-zinc-400">PUP-TAGUIG</span>
                                              </div>
                                              <div className="space-y-2 my-auto text-[11px]">
                                                <div>
                                                  <span className="text-zinc-400">STACK:</span>
                                                  <div className="text-zinc-100 font-semibold">
                                                    Laravel • MySQL • Python • PowerShell
                                                  </div>
                                                </div>
                                                <div>
                                                  <span className="text-zinc-400">INFRA:</span>
                                                  <div className="text-zinc-100 font-semibold">
                                                    Railway • Redis • Resend • Git
                                                  </div>
                                                </div>
                                                <div>
                                                  <span className="text-zinc-400">FOCUS:</span>
                                                  <div className="text-zinc-100 font-semibold">
                                                    Backend, QA &amp; Security (RA 10173)
                                                  </div>
                                                </div>
                                              </div>
                                              <div className="text-[10px] text-zinc-400 text-center pt-2 border-t border-zinc-800">
                                                Tap card to return to photo
                                              </div>
                                            </div>
                                          )}
                                        </div>

                                          <div className="px-3.5 py-2.5 bg-zinc-50 dark:bg-zinc-900 border-t border-zinc-200/80 dark:border-zinc-800 flex items-center justify-between font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                                            <span>TAGUIG, PH</span>
                                              <span className="inline-flex items-center gap-1 text-zinc-900 dark:text-zinc-200 font-semibold">
                                                <RotateCw className="w-3 h-3 opacity-70 group-hover:rotate-180 transition-transform duration-500" />
                                                <span>{showPhotoSpec ? 'PHOTO' : 'SPEC'}</span>
                                              </span>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                            {/* Interactive 4-Column Architectural Ledger Bar */}
                                            <div className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-zinc-200/80 dark:border-zinc-800/80 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                                              {resumeData.metrics.map((item, idx) => {
                                                const target = metricTargets[idx];
                                                const isExternal = target.startsWith('http');
                                                return (
              <a
                key={idx}
                href={target}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="group p-3.5 sm:p-4 rounded-2xl bg-white/60 dark:bg-zinc-900/40 hover:bg-white dark:hover:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800/70 hover:border-zinc-400 dark:hover:border-zinc-700 transition-all active:scale-[0.98]"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    {item.value}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-300 font-semibold mt-1">
                  {item.label}
                                        </div>
                                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5 line-clamp-1">
                                          {item.detail}
                                        </p>
                                      </a>
                                    );
          })}
                                  </div>
                                </div>
                              </section>
                              );
}

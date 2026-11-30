import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Facebook,
  Copy,
  Check,
  FileText,
  Download,
  ArrowUpRight
} from 'lucide-react';
import { resumeData } from '../data/resumeData';

  export default function ContactSection({ onOpenResume, onNotify }) {
    const [copiedKey, setCopiedKey] = useState(null);

    const handleCopy = (text, key) => {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      if (onNotify) {
        onNotify(`Copied ${text} to clipboard`);
      }
      setTimeout(() => setCopiedKey(null), 2000);
    };

    return (
      <section
        id="contact"
        className="py-20 md:py-28 border-t border-zinc-200/80 dark:border-zinc-800/80"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Minimal Section Heading */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                04 / Contact
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
                Get in Touch
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 max-w-xs">
              Direct channels for engineering collaborations, project inquiries, and technical discussions.
            </p>
          </div>

          {/* Minimal Contact Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Email */}
            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900/50 border border-zinc-200/90 dark:border-zinc-800/90 flex items-center justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                </div>
                <a
                  href={`mailto:${resumeData.personal.email}`}
                  className="block text-sm sm:text-base font-semibold text-zinc-950 dark:text-white hover:underline truncate"
                >
                  {resumeData.personal.email}
                </a>
              </div>
              <button
                onClick={() => handleCopy(resumeData.personal.email, 'email')}
                className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors shrink-0 inline-flex items-center gap-1.5"
              >
                {copiedKey === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone */}
            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900/50 border border-zinc-200/90 dark:border-zinc-800/90 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Phone</span>
                </div>
                <a
                  href={`tel:${resumeData.personal.phoneRaw}`}
                  className="block text-sm sm:text-base font-semibold text-zinc-950 dark:text-white hover:underline"
                >
                  {resumeData.personal.phone}
                </a>
              </div>
              <button
                onClick={() => handleCopy(resumeData.personal.phone, 'phone')}
                className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors shrink-0 inline-flex items-center gap-1.5"
              >
                {copiedKey === 'phone' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* GitHub */}
            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900/50 border border-zinc-200/90 dark:border-zinc-800/90 flex items-center justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </div>
                <a
                  href={resumeData.personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm sm:text-base font-semibold text-zinc-950 dark:text-white hover:underline truncate"
                >
                  {resumeData.personal.githubHandle}
                </a>
              </div>
              <a
                href={resumeData.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors shrink-0 inline-flex items-center gap-1"
              >
                <span>Open</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Facebook */}
            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900/50 border border-zinc-200/90 dark:border-zinc-800/90 flex items-center justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  <Facebook className="w-3.5 h-3.5" />
                  <span>Facebook</span>
                </div>
                <a
                  href={resumeData.personal.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm sm:text-base font-semibold text-zinc-950 dark:text-white hover:underline truncate"
                >
                  {resumeData.personal.facebookHandle}
                </a>
              </div>
              <a
                href={resumeData.personal.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors shrink-0 inline-flex items-center gap-1"
              >
                <span>Open</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Location (Full Width Bottom Bar) */}
            <div className="sm:col-span-2 p-6 rounded-2xl bg-white dark:bg-zinc-900/50 border border-zinc-200/90 dark:border-zinc-800/90 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Location</span>
                </div>
                <div className="text-sm sm:text-base font-semibold text-zinc-950 dark:text-white">
                  {resumeData.personal.location}
                </div>
              </div>
              <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 hidden sm:inline-block">
                Metro Manila, Philippines
              </span>
            </div>
          </div>

          {/* Minimal Resume Document Strip */}
          <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900 dark:bg-zinc-900/90 text-white border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="font-mono text-xs text-zinc-400">
                Curriculum Vitae / Resume
              </div>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight">
                Managbanag_JohnMark_Resume
              </h3>
              <p className="text-xs text-zinc-400">
                View directly in your browser or download in PDF and Word (.docx) formats.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-white text-zinc-950 hover:bg-zinc-100 transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Preview Resume</span>
              </button>

              <a
                href={resumeData.personal.resumePdfUrl}
                download="Managbanag_JohnMark_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </a>

              <a
                href={resumeData.personal.resumeDocxUrl}
                download="Managbanag_JohnMark_Resume.docx"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>DOCX</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

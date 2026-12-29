"use client";

import React, { useEffect, useState } from "react";
import { X, Download, ExternalLink, FileText, Loader2 } from "lucide-react";

import { trackEvent } from "@/lib/analytics";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeUrl?: string;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  resumeUrl = "./Abhineet_Menon_Resume.pdf",
}) => {
  const [isLoading, setIsLoading] = useState(true);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (isOpen) {
      trackEvent("resume_modal_open", { file: "Abhineet_Menon_Resume.pdf" });
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 md:p-8 animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div
        data-lenis-prevent
        className="relative w-full max-w-5xl h-[92vh] max-h-[950px] bg-[#080a0f] border border-white/[0.14] shadow-2xl flex flex-col overflow-hidden z-10"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.09] bg-[#050608]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-teal-400/10 text-teal-400 border border-teal-400/30">
              <FileText size={20} />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#f4f5f7] font-mono tracking-tight flex items-center gap-2">
                <span>Abhineet_Menon_Resume.pdf</span>
                <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] bg-teal-400/10 text-teal-300 border border-teal-400/30">
                  Official
                </span>
              </h2>
              <p className="text-xs text-[#8b92a1]">Master of Science in Computer Science | UIC (4.0 GPA)</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <a
              href={resumeUrl}
              download="Abhineet_Menon_Resume.pdf"
              onClick={() => trackEvent("resume_download", { file: "Abhineet_Menon_Resume.pdf" })}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#f4f5f7] text-[#050608] text-xs font-mono font-semibold hover:bg-teal-300 transition-colors cursor-pointer"
              title="Download PDF to your computer"
            >
              <Download size={14} />
              <span className="hidden sm:inline">Download</span>
            </a>

            <a
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent("resume_new_tab", { file: "Abhineet_Menon_Resume.pdf" })}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#080a0f] text-[#d6dce6] border border-white/[0.12] text-xs font-mono hover:border-teal-400/60 hover:text-white transition-colors cursor-pointer"
              title="Open in new tab"
            >
              <ExternalLink size={14} />
              <span className="hidden sm:inline">New Tab</span>
            </a>

            <button
              onClick={onClose}
              className="p-2 text-[#8b92a1] hover:text-white hover:bg-white/10 transition-colors cursor-pointer ml-1"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* PDF Frame Viewer */}
        <div className="relative flex-1 w-full bg-[#050608] overflow-hidden flex items-center justify-center">
          {isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#8b92a1] z-10 bg-[#050608]/80">
              <Loader2 className="animate-spin text-teal-400" size={32} />
              <p className="text-xs font-mono">Loading Document...</p>
            </div>
          )}

          <iframe
            src={`${resumeUrl}#view=FitH&toolbar=1`}
            title="Abhineet Menon Resume"
            className="w-full h-full border-0"
            onLoad={() => setIsLoading(false)}
          />
        </div>

        {/* Footer Quick Info Bar */}
        <div className="px-6 py-2.5 bg-[#050608] border-t border-white/[0.08] flex flex-wrap items-center justify-between text-xs font-mono text-[#8b92a1]">
          <span className="text-[11px]">Tip: Press &apos;ESC&apos; to exit viewer anytime</span>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="text-teal-400">AI Systems | Backend &amp; Data | Full-Stack</span>
            <a
              href="mailto:menonabhineet@gmail.com"
              className="text-[#d6dce6] hover:text-teal-300 transition-colors underline decoration-teal-400/40"
            >
              menonabhineet@gmail.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

"use client";

import React, { useEffect, useState, useMemo, useRef, useCallback } from "react";
import {
  Search,
  FileText,
  Copy,
  Check,
  ExternalLink,
  Briefcase,
  FolderGit2,
  GraduationCap,
  Sparkles,
  Mail,
  Linkedin,
  Github,
  ArrowRight,
  X,
  CornerDownLeft,
  Cpu,
} from "lucide-react";
import { resumeData } from "@/data/resume-data";
import { fuzzyMatchItem } from "@/lib/fuzzy";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
  onSelectProject?: (projectTitle: string) => void;
  fxEnabled?: boolean;
  onToggleFx?: () => void;
  onScrollTo?: (id: string) => void;
}

interface CommandItem {
  id: string;
  title: string;
  subtitle?: string;
  category: "Actions" | "Navigation" | "Projects" | "Social";
  icon: React.ElementType;
  action: () => void;
  keywords?: string[];
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenResume,
  onSelectProject,
  fxEnabled = true,
  onToggleFx,
  onScrollTo,
}) => {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const scrollTo = useCallback(
    (id: string) => {
      onClose();
      setTimeout(() => {
        if (onScrollTo) {
          onScrollTo(id);
        } else {
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }
      }, 60);
    },
    [onClose, onScrollTo]
  );

  const copyEmail = useCallback(() => {
    navigator.clipboard.writeText(resumeData.contact.email);
    setCopiedEmail(true);
    setTimeout(() => {
      setCopiedEmail(false);
      onClose();
    }, 1200);
  }, [onClose]);

  const commands: CommandItem[] = useMemo(() => {
    const list: CommandItem[] = [
      {
        id: "view-resume",
        title: "View Official Resume (PDF)",
        subtitle: "In-app preview with download option",
        category: "Actions",
        icon: FileText,
        keywords: ["resume", "cv", "pdf", "experience", "education"],
        action: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: "copy-email",
        title: copiedEmail ? "Email Copied to Clipboard!" : "Copy Email Address",
        subtitle: resumeData.contact.email,
        category: "Actions",
        icon: copiedEmail ? Check : Copy,
        keywords: ["email", "contact", "message", "hire"],
        action: copyEmail,
      },
      ...(onToggleFx
        ? [
            {
              id: "toggle-3d-fx",
              title: fxEnabled
                ? "Switch 3D WebGL Engine to Lite Mode"
                : "Enable 3D WebGL Engine",
              subtitle: fxEnabled
                ? "Disable 3D shaders and binary rain for low power mode"
                : "Activate 3D morphing manifold and plasma binary rain",
              category: "Actions" as const,
              icon: Cpu,
              keywords: ["3d", "webgl", "fx", "lite", "performance", "gpu"],
              action: () => {
                onToggleFx();
                onClose();
              },
            },
          ]
        : []),
      {
        id: "nav-projects",
        title: "Jump to Featured Projects",
        subtitle: `Explore ${resumeData.projects.length} AI, Systems & Full-Stack projects`,
        category: "Navigation",
        icon: FolderGit2,
        keywords: ["projects", "code", "work", "apps"],
        action: () => scrollTo("projects"),
      },
      {
        id: "nav-experience",
        title: "Jump to Work Experience",
        subtitle: "BalanX Bio, Shop SCOUT & LTIMindtree (with case studies)",
        category: "Navigation",
        icon: Briefcase,
        keywords: [
          "experience",
          "jobs",
          "history",
          "balanx",
          "scout",
          "ltimindtree",
          "case studies",
        ],
        action: () => scrollTo("experience"),
      },
      {
        id: "nav-skills",
        title: "Jump to 3D Skills Constellation",
        subtitle: "Interactive 3D skill sphere and evidence inspector",
        category: "Navigation",
        icon: Sparkles,
        keywords: [
          "skills",
          "constellation",
          "globe",
          "languages",
          "python",
          "aws",
          "csharp",
          "dotnet",
          "snowflake",
          "sql",
          "react",
          "nextjs",
          "mcp",
        ],
        action: () => scrollTo("skills"),
      },
      {
        id: "nav-education",
        title: "Jump to Education",
        subtitle: "MS CS @ UIC (4.0 GPA) & BE @ Mumbai University",
        category: "Navigation",
        icon: GraduationCap,
        keywords: ["education", "degree", "uic", "gpa", "university"],
        action: () => scrollTo("education"),
      },
      {
        id: "nav-contact",
        title: "Jump to Contact & Message Form",
        subtitle: "Send a direct inquiry or note",
        category: "Navigation",
        icon: Mail,
        keywords: ["contact", "message", "email", "form", "reach out"],
        action: () => scrollTo("contact"),
      },
      {
        id: "social-linkedin",
        title: "Open LinkedIn Profile",
        subtitle: "linkedin.com/in/menonabhineet",
        category: "Social",
        icon: Linkedin,
        keywords: ["linkedin", "social", "profile"],
        action: () => {
          onClose();
          window.open("https://linkedin.com/in/menonabhineet", "_blank");
        },
      },
      {
        id: "social-github",
        title: "Open GitHub Profile",
        subtitle: "github.com/menonabhineet",
        category: "Social",
        icon: Github,
        keywords: ["github", "code", "repos", "repositories"],
        action: () => {
          onClose();
          window.open("https://github.com/menonabhineet", "_blank");
        },
      },
    ];

    resumeData.projects.forEach((proj) => {
      list.push({
        id: `proj-${proj.title}`,
        title: proj.title,
        subtitle: proj.techStack.slice(0, 4).join(" | "),
        category: "Projects",
        icon: FolderGit2,
        keywords: [
          proj.title.toLowerCase(),
          ...proj.techStack.map((t) => t.toLowerCase()),
          ...(proj.categories || []),
        ],
        action: () => {
          onClose();
          if (onSelectProject) {
            onSelectProject(proj.title);
          } else {
            scrollTo("projects");
          }
        },
      });

      if (proj.liveUrl) {
        const liveHref = proj.liveUrl;
        list.push({
          id: `launch-${proj.title}`,
          title: `Launch ${proj.title} (Live App)`,
          subtitle: liveHref,
          category: "Actions",
          icon: ExternalLink,
          keywords: [
            "launch",
            "open",
            "live",
            "demo",
            "app",
            "frontend",
            proj.title.toLowerCase(),
            ...proj.techStack.map((t) => t.toLowerCase()),
          ],
          action: () => {
            onClose();
            window.open(liveHref, "_blank", "noopener,noreferrer");
          },
        });
      }
    });

    return list;
  }, [
    copiedEmail,
    copyEmail,
    scrollTo,
    onClose,
    onOpenResume,
    onSelectProject,
    fxEnabled,
    onToggleFx,
  ]);

  const filteredCommands = useMemo(() => {
    if (!query.trim()) return commands;
    const scored = commands
      .map((cmd) => {
        const { isMatch, score } = fuzzyMatchItem(query, [
          { text: cmd.title, weight: 3.0 },
          { text: cmd.keywords || [], weight: 2.5 },
          { text: cmd.subtitle || "", weight: 1.5 },
          { text: cmd.category, weight: 1.0 },
        ]);
        return { cmd, isMatch, score };
      })
      .filter((item) => item.isMatch)
      .sort((a, b) => b.score - a.score);

    return scored.map((item) => item.cmd);
  }, [commands, query]);

  const activeSelectedIndex =
    filteredCommands.length > 0
      ? Math.min(selectedIndex, filteredCommands.length - 1)
      : 0;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev < filteredCommands.length - 1 ? prev + 1 : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev > 0 ? prev - 1 : filteredCommands.length - 1
        );
      } else if (e.key === "Enter" && filteredCommands.length > 0) {
        e.preventDefault();
        const selected = filteredCommands[activeSelectedIndex];
        if (selected) {
          selected.action();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filteredCommands, activeSelectedIndex, onClose]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        setQuery("");
        setSelectedIndex(0);
        inputRef.current?.focus();
      }, 20);
      document.body.style.overflow = "hidden";
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = "unset";
      };
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-start justify-center pt-16 sm:pt-24 px-4 pb-6">
      <div
        className="absolute inset-0 bg-black/75"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        data-lenis-prevent
        className="relative w-full max-w-xl bg-[#080a0f] border border-white/[0.14] shadow-2xl overflow-hidden z-10 flex flex-col max-h-[80vh]"
      >
        <div className="flex items-center px-4 py-3.5 border-b border-white/[0.09] bg-[#050608]">
          <Search size={18} className="text-teal-400 mr-3 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, project, or skill (e.g. 'resume', 'AWS', 'RAG', '3d')..."
            className="w-full bg-transparent text-[#f4f5f7] text-sm placeholder-[#8b92a1] focus:outline-none font-sans"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="p-1 text-[#8b92a1] hover:text-white hover:bg-white/10 transition-colors"
            >
              <X size={16} />
            </button>
          )}
          <span className="hidden sm:inline-block ml-2 px-2 py-0.5 text-[10px] font-mono bg-[#080a0f] text-[#8b92a1] border border-white/[0.1]">
            ESC
          </span>
        </div>

        <div
          ref={listRef}
          className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar"
        >
          {filteredCommands.length === 0 ? (
            <div className="py-12 text-center text-[#8b92a1] text-sm font-mono">
              <p>No matching commands or projects found.</p>
              <p className="text-xs text-[#8b92a1]/70 mt-1">
                Try searching &apos;3d&apos;, &apos;resume&apos;, or &apos;rag&apos;
              </p>
            </div>
          ) : (
            filteredCommands.map((cmd, idx) => {
              const isSelected = idx === activeSelectedIndex;
              const Icon = cmd.icon;

              return (
                <button
                  key={cmd.id}
                  type="button"
                  onClick={() => cmd.action()}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full flex items-center justify-between px-3.5 py-3 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-teal-400/10 border border-teal-400/40 text-white"
                      : "text-[#d6dce6] hover:bg-white/[0.04] border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0 pr-2">
                    <div
                      className={`p-2 border flex-shrink-0 ${
                        isSelected
                          ? "bg-teal-400 text-[#050608] border-teal-400"
                          : "bg-[#050608] text-teal-400 border-white/[0.1]"
                      }`}
                    >
                      <Icon size={16} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold truncate">
                          {cmd.title}
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 bg-[#050608] text-[#8b92a1] border border-white/[0.07]">
                          {cmd.category}
                        </span>
                      </div>
                      {cmd.subtitle && (
                        <p className="text-xs text-[#8b92a1] truncate mt-0.5">
                          {cmd.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center text-[#8b92a1] flex-shrink-0">
                    {isSelected ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-teal-300">
                        <span>Select</span>
                        <CornerDownLeft size={12} />
                      </span>
                    ) : (
                      <ArrowRight size={14} className="opacity-40" />
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 bg-[#050608] border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-[#8b92a1]">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-[#080a0f] border border-white/[0.1] text-[10px]">
                ↑↓
              </kbd>{" "}
              navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-[#080a0f] border border-white/[0.1] text-[10px]">
                ↵
              </kbd>{" "}
              choose
            </span>
          </div>
          <span className="text-teal-400 font-semibold">
            {filteredCommands.length} results
          </span>
        </div>
      </div>
    </div>
  );
};

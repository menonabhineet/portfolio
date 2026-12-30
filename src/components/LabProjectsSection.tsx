"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  LayoutGrid,
  List,
  Maximize2,
  Search,
  X,
} from "lucide-react";
import type { ProjectEntry, WorkEntry } from "@/data/resume-data";
import { SectionHeader } from "@/components/LabPrimitives";
import { trackEvent } from "@/lib/analytics";

interface CategoryDef {
  readonly id: string;
  readonly label: string;
}

interface LabProjectsSectionProps {
  allProjects: ProjectEntry[];
  filteredProjects: ProjectEntry[];
  categories: readonly CategoryDef[];
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedSkillFilter: string | null;
  onClearSkillFilter: () => void;
  onSkillClick: (skill: string) => void;
  matchingWorkForSkill: WorkEntry[];
  onJumpToExperience: () => void;
  projectViewMode: "index" | "showcase";
  onChangeViewMode: (mode: "index" | "showcase") => void;
  currentProjectIndex: number;
  onChangeProjectIndex: (idx: number) => void;
  onNextProject: () => void;
  onPrevProject: () => void;
}

const CATEGORY_SHORT: Record<string, string> = {
  ai: "AI & RAG",
  fullstack: "Systems",
  ml: "ML",
  viz: "Data Viz",
};

interface TiltPreviewCardProps {
  project: ProjectEntry;
  index: number;
  total: number;
  selectedSkillFilter: string | null;
  onPrev: () => void;
  onNext: () => void;
  onSkillClick: (skill: string) => void;
  onOpenDrawer: (project: ProjectEntry) => void;
}

const TiltPreviewStage: React.FC<TiltPreviewCardProps> = ({
  project,
  index,
  total,
  selectedSkillFilter,
  onPrev,
  onNext,
  onSkillClick,
  onOpenDrawer,
}) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5.5, -5.5]), {
    stiffness: 220,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6.5, 6.5]), {
    stiffness: 220,
    damping: 26,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const primaryHref = project.liveUrl || project.link.href || "";
  const formattedIdx = String(index + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");

  return (
    <div className="perspective-1200 h-full">
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="bg-[#080a0f] border border-white/[0.12] relative overflow-hidden h-full flex flex-col"
      >
        {/* Top hair-thin electric teal accent edge */}
        <div className="h-[2px] w-full bg-gradient-to-r from-teal-400 via-white/40 to-transparent flex-shrink-0" />

        <div className="p-6 xl:p-7 flex flex-col justify-between flex-1 min-h-0">
          {/* Top Metadata Bar */}
          <div className="flex flex-col flex-1 min-h-0">
            <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-white/[0.08] flex-shrink-0">
              <div className="flex items-center gap-2 font-mono text-[11px]">
                <span className="text-teal-400">{formattedIdx}</span>
                <span className="text-white/25">/</span>
                <span className="text-[#8b92a1]">{formattedTotal}</span>
                <span className="text-white/20 mx-1">|</span>
                <span className="text-[#8b92a1] uppercase tracking-[0.14em]">
                  {project.categories
                    .map((c) => CATEGORY_SHORT[c] || c)
                    .join(" / ")}
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={onPrev}
                  disabled={total <= 1}
                  aria-label="Previous project"
                  className="p-1.5 border border-white/[0.1] text-[#8b92a1] hover:text-white hover:border-teal-400/50 disabled:opacity-30 transition-colors cursor-pointer"
                >
                  <ChevronLeft size={14} />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  disabled={total <= 1}
                  aria-label="Next project"
                  className="p-1.5 border border-white/[0.1] text-[#8b92a1] hover:text-white hover:border-teal-400/50 disabled:opacity-30 transition-colors cursor-pointer"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>

            <div
              data-lenis-prevent
              className="flex-1 min-h-0 overflow-y-auto pr-1 custom-scrollbar"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                >
                  {/* Clickable Project Title */}
                  {primaryHref ? (
                    <a
                      href={primaryHref}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() =>
                        trackEvent("project_title_click", {
                          project: project.title,
                          target: project.liveUrl ? "live" : "github",
                        })
                      }
                      className="group inline-flex items-start gap-2 font-display text-2xl font-bold text-[#f4f5f7] hover:text-teal-300 transition-colors leading-snug mb-4"
                    >
                      <span>{project.title}</span>
                      <ArrowUpRight
                        size={20}
                        className="flex-shrink-0 mt-1 text-teal-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenDrawer(project)}
                      className="group text-left inline-flex items-start gap-2 font-display text-2xl font-bold text-[#f4f5f7] hover:text-teal-300 transition-colors leading-snug mb-4 cursor-pointer"
                    >
                      <span>{project.title}</span>
                      <Maximize2
                        size={16}
                        className="flex-shrink-0 mt-1.5 text-teal-400"
                      />
                    </button>
                  )}

                  {/* Impact Badges */}
                  {project.impactBadges.length > 0 && (
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 pb-4 mb-4 border-b border-white/[0.08] font-mono text-[11px] text-teal-300">
                      {project.impactBadges.map((badge, i) => (
                        <React.Fragment key={badge}>
                          <span>{badge}</span>
                          {i < project.impactBadges.length - 1 && (
                            <span className="text-white/20">/</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  )}

                  {/* Full Verbatim Description */}
                  <p className="text-[14px] text-[#d6dce6] leading-[1.68] mb-5">
                    {project.description}
                  </p>

                  {/* Interactive Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 pb-2">
                    {project.techStack.map((tech) => {
                      const isFiltered =
                        selectedSkillFilter?.toLowerCase() === tech.toLowerCase();
                      return (
                        <button
                          key={tech}
                          type="button"
                          onClick={() => onSkillClick(tech)}
                          className={`px-2 py-0.5 font-mono text-[11px] border transition-colors cursor-pointer ${
                            isFiltered
                              ? "border-teal-400 bg-teal-400/15 text-teal-200"
                              : "border-white/[0.09] text-[#8b92a1] hover:text-white hover:border-white/25"
                          }`}
                        >
                          {tech}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-4 mt-4 border-t border-white/[0.09] flex flex-wrap items-center justify-between gap-2.5 flex-shrink-0">
            <div className="flex flex-wrap items-center gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() =>
                    trackEvent("project_live_click", { project: project.title })
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#f4f5f7] text-[#050608] hover:bg-teal-300 font-mono text-xs font-semibold transition-colors"
                >
                  <span>Live App</span>
                  <ExternalLink size={12} />
                </a>
              )}
              {project.link.href && (
                <a
                  href={project.link.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() =>
                    trackEvent("project_github_click", {
                      project: project.title,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-white/[0.15] text-[#f4f5f7] hover:border-teal-400/60 hover:text-teal-300 font-mono text-xs transition-colors"
                >
                  <Github size={13} />
                  <span>{project.link.label}</span>
                </a>
              )}
              {!project.liveUrl && !project.link.href && (
                <span className="font-mono text-[11px] text-[#8b92a1] px-2.5 py-1.5 border border-white/[0.08]">
                  {project.link.label}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => onOpenDrawer(project)}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#8b92a1] hover:text-teal-300 transition-colors cursor-pointer"
            >
              <Maximize2 size={12} />
              <span>Expand</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const LabProjectsSection: React.FC<LabProjectsSectionProps> = ({
  allProjects,
  filteredProjects,
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  selectedSkillFilter,
  onClearSkillFilter,
  onSkillClick,
  matchingWorkForSkill,
  onJumpToExperience,
  projectViewMode,
  onChangeViewMode,
  currentProjectIndex,
  onChangeProjectIndex,
  onNextProject,
  onPrevProject,
}) => {
  const [drawerProject, setDrawerProject] = useState<ProjectEntry | null>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  const safeIndex =
    filteredProjects.length > 0
      ? Math.min(currentProjectIndex, filteredProjects.length - 1)
      : 0;
  const activeProject = filteredProjects[safeIndex] ?? null;

  const scrollRowIfNeeded = (idx: number) => {
    const el = rowRefs.current[idx];
    if (el) {
      el.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  };

  const handlePrevWithScroll = () => {
    const nextIdx =
      (safeIndex - 1 + filteredProjects.length) %
      Math.max(1, filteredProjects.length);
    onPrevProject();
    scrollRowIfNeeded(nextIdx);
  };

  const handleNextWithScroll = () => {
    const nextIdx = (safeIndex + 1) % Math.max(1, filteredProjects.length);
    onNextProject();
    scrollRowIfNeeded(nextIdx);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && drawerProject) {
        setDrawerProject(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerProject]);

  return (
    <section id="projects" className="py-20 sm:py-28 relative">
      <SectionHeader
        index="03"
        label="SELECTED WORK"
        titlePrefix="Featured"
        titleAccent="Projects"
        rightSlot={
          <div className="inline-flex items-center gap-1 border border-white/[0.09] p-1 bg-[#080a0f]">
            <button
              type="button"
              onClick={() => onChangeViewMode("index")}
              className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                projectViewMode === "index"
                  ? "bg-[#f4f5f7] text-[#050608] font-semibold"
                  : "text-[#8b92a1] hover:text-white"
              }`}
            >
              <List size={12} />
              <span>Editorial Index</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode("showcase")}
              className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                projectViewMode === "showcase"
                  ? "bg-[#f4f5f7] text-[#050608] font-semibold"
                  : "text-[#8b92a1] hover:text-white"
              }`}
            >
              <LayoutGrid size={12} />
              <span>Showcase</span>
            </button>
          </div>
        }
      />

      {/* CLEAN HAIRLINE FILTER + SEARCH BAR */}
      <div className="mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-white/[0.09]">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            const count =
              cat.id === "all"
                ? allProjects.length
                : allProjects.filter((p) =>
                    p.categories.includes(
                      cat.id as "ai" | "fullstack" | "ml" | "viz"
                    )
                  ).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`px-3 py-1.5 font-mono text-[11px] border transition-colors cursor-pointer ${
                  isActive
                    ? "border-teal-400/60 bg-teal-400/[0.09] text-[#f4f5f7]"
                    : "border-white/[0.08] text-[#8b92a1] hover:text-white hover:border-white/20"
                }`}
              >
                <span>{cat.label}</span>
                <span className="ml-1.5 text-[10px] opacity-60">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Search + Active Skill Filter */}
        <div className="flex flex-wrap items-center gap-3">
          {selectedSkillFilter && (
            <button
              type="button"
              onClick={onClearSkillFilter}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-teal-400/60 bg-teal-400/12 font-mono text-[11px] text-teal-200 hover:bg-teal-400/20 transition-colors cursor-pointer"
            >
              <span>Skill: {selectedSkillFilter}</span>
              <X size={12} />
            </button>
          )}

          <div className="relative flex items-center w-full sm:w-auto sm:min-w-[260px]">
            <Search
              size={14}
              className="absolute left-0 text-[#8b92a1] pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                onChangeProjectIndex(0);
              }}
              placeholder="Filter projects, tech, metrics..."
              className="w-full bg-transparent border-b border-white/[0.16] focus:border-teal-400 pl-6 pr-6 py-1.5 text-xs font-mono text-[#f4f5f7] placeholder-[#8b92a1]/70 focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="absolute right-0 text-[#8b92a1] hover:text-white cursor-pointer"
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* EMPTY STATE */}
      {filteredProjects.length === 0 ? (
        <div className="py-14 border-y border-white/[0.09] text-center bg-[#050608]/85">
          <p className="font-display text-xl font-bold text-[#f4f5f7] mb-2">
            No projects match the current filter.
          </p>
          {selectedSkillFilter && matchingWorkForSkill.length > 0 && (
            <div className="max-w-lg mx-auto mt-4 mb-6 text-left border-t border-white/[0.09] pt-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-teal-400 mb-2">
                Used in Production Experience ({matchingWorkForSkill.length})
              </p>
              <div className="space-y-1.5 mb-4">
                {matchingWorkForSkill.map((job) => (
                  <div
                    key={job.company}
                    className="flex items-center justify-between text-xs font-mono text-[#d6dce6]"
                  >
                    <span>
                      {job.title} @ {job.company}
                    </span>
                    <span className="text-[#8b92a1]">
                      {job.start} - {job.end}
                    </span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={onJumpToExperience}
                className="px-4 py-2 bg-[#f4f5f7] text-[#050608] font-mono text-xs font-semibold hover:bg-teal-300 transition-colors cursor-pointer"
              >
                Jump to Work Experience
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={() => {
              onSelectCategory("all");
              onSearchChange("");
              onClearSkillFilter();
            }}
            className="px-4 py-2 border border-white/[0.15] text-[#f4f5f7] hover:border-teal-400 font-mono text-xs transition-colors cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : projectViewMode === "index" ? (
        /* ==============================================================
           MODE 1: STUDIO EDITORIAL INDEX + STICKY 3D TILT PREVIEW STAGE
        ============================================================== */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 lg:items-stretch">
          {/* LEFT 7 COLS: FIXED-HEIGHT SCROLLABLE NUMBERED INDEX (~7 VISIBLE AT ONCE) */}
          <div className="min-w-0 lg:col-span-7 lg:h-[580px] border border-white/[0.09] bg-[#050608]/85 lg:bg-[#050608]/90 flex flex-col overflow-hidden">
            <div
              data-lenis-prevent
              className="flex-1 max-h-[540px] lg:max-h-none overflow-y-auto divide-y divide-white/[0.08] custom-scrollbar"
            >
              {filteredProjects.map((project, idx) => {
                const isSelected = idx === safeIndex;
                const primaryHref = project.liveUrl || project.link.href || "";
                const num = String(idx + 1).padStart(2, "0");

                return (
                  <div
                    key={project.title}
                    ref={(el) => {
                      rowRefs.current[idx] = el;
                    }}
                    onMouseEnter={() => onChangeProjectIndex(idx)}
                    onClick={() => {
                      onChangeProjectIndex(idx);
                      if (
                        typeof window !== "undefined" &&
                        window.innerWidth < 1024
                      ) {
                        setDrawerProject(project);
                      }
                    }}
                    className={`group py-3.5 px-3.5 sm:px-4 transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-white/[0.045]"
                        : "hover:bg-white/[0.025]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-baseline gap-3.5 min-w-0">
                        <span
                          className={`font-mono text-xs flex-shrink-0 transition-colors ${
                            isSelected ? "text-teal-400" : "text-white/30"
                          }`}
                        >
                          {num}
                        </span>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            {primaryHref ? (
                              <a
                                href={primaryHref}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  trackEvent("project_title_click", {
                                    project: project.title,
                                    target: project.liveUrl ? "live" : "github",
                                  });
                                }}
                                className={`font-display text-base sm:text-[17px] font-bold tracking-tight transition-colors inline-flex items-center gap-1.5 ${
                                  isSelected
                                    ? "text-[#f4f5f7] hover:text-teal-300"
                                    : "text-[#d6dce6] group-hover:text-white"
                                }`}
                              >
                                <span>{project.title}</span>
                                <ArrowUpRight
                                  size={15}
                                  className={`flex-shrink-0 transition-transform ${
                                    isSelected
                                      ? "text-teal-400 translate-x-0.5 -translate-y-0.5"
                                      : "text-white/30 group-hover:text-teal-400"
                                  }`}
                                />
                              </a>
                            ) : (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setDrawerProject(project);
                                }}
                                className={`text-left font-display text-base sm:text-[17px] font-bold tracking-tight transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                                  isSelected
                                    ? "text-[#f4f5f7] hover:text-teal-300"
                                    : "text-[#d6dce6] group-hover:text-white"
                                }`}
                              >
                                <span>{project.title}</span>
                                <Maximize2
                                  size={13}
                                  className="flex-shrink-0 text-teal-400/80"
                                />
                              </button>
                            )}

                            {project.liveUrl && (
                              <span className="font-mono text-[9px] uppercase tracking-[0.14em] px-1.5 py-0.5 border border-teal-400/40 text-teal-300">
                                Live
                              </span>
                            )}
                          </div>

                          <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono text-[11px] text-[#8b92a1]">
                            <span className="text-teal-300/90">
                              {project.impactBadges[0]}
                            </span>
                            <span className="text-white/20">/</span>
                            <span className="truncate">
                              {project.techStack.slice(0, 3).join(", ")}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0 pt-0.5">
                        <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.12em] text-[#8b92a1]">
                          {CATEGORY_SHORT[project.categories[0]] ||
                            project.categories[0]}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDrawerProject(project);
                          }}
                          aria-label={`Inspect ${project.title}`}
                          className="p-1.5 text-[#8b92a1] hover:text-teal-300 transition-colors cursor-pointer"
                        >
                          <Maximize2 size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredProjects.length > 7 && (
              <div className="px-4 py-2 border-t border-white/[0.08] bg-[#080a0f] flex items-center justify-between font-mono text-[10px] text-[#8b92a1]">
                <span>
                  {filteredProjects.length} projects total
                </span>
                <span className="text-teal-400/90">
                  Scroll list to view all
                </span>
              </div>
            )}
          </div>

          {/* RIGHT 5 COLS: MATCHED-HEIGHT 3D TILT PREVIEW STAGE (DESKTOP) */}
          {activeProject && (
            <div className="hidden lg:block lg:col-span-5 lg:h-[580px]">
              <TiltPreviewStage
                project={activeProject}
                index={safeIndex}
                total={filteredProjects.length}
                selectedSkillFilter={selectedSkillFilter}
                onPrev={handlePrevWithScroll}
                onNext={handleNextWithScroll}
                onSkillClick={onSkillClick}
                onOpenDrawer={setDrawerProject}
              />
            </div>
          )}
        </div>
      ) : (
        /* ==============================================================
           MODE 2: OPEN 2-COLUMN EDITORIAL SHOWCASE (ZERO CLUNKY BOXES)
        ============================================================== */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-9 gap-y-11 bg-[#050608]/80 px-4 sm:px-5 lg:px-0 lg:bg-transparent py-5 lg:py-4">
          {filteredProjects.map((project, idx) => {
            const primaryHref = project.liveUrl || project.link.href || "";
            const num = String(idx + 1).padStart(2, "0");

            return (
              <article
                key={project.title}
                className="group border-t border-white/[0.12] hover:border-teal-400/60 pt-5 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#8b92a1] mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-teal-400">{num}</span>
                      <span className="text-white/20">/</span>
                      <span className="uppercase tracking-[0.14em]">
                        {project.categories
                          .map((c) => CATEGORY_SHORT[c] || c)
                          .join(" / ")}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-teal-300 hover:text-teal-200 transition-colors"
                        >
                          <span>Live</span>
                          <ExternalLink size={11} />
                        </a>
                      )}
                      {project.link.href && (
                        <a
                          href={project.link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[#8b92a1] hover:text-white transition-colors"
                        >
                          <Github size={12} />
                          <span>Code</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {primaryHref ? (
                    <a
                      href={primaryHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-start gap-2 font-display text-xl sm:text-2xl font-bold text-[#f4f5f7] hover:text-teal-300 transition-colors leading-snug mb-3"
                    >
                      <span>{project.title}</span>
                      <ArrowUpRight
                        size={18}
                        className="flex-shrink-0 mt-1 text-teal-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setDrawerProject(project)}
                      className="text-left inline-flex items-start gap-2 font-display text-xl sm:text-2xl font-bold text-[#f4f5f7] hover:text-teal-300 transition-colors leading-snug mb-3 cursor-pointer"
                    >
                      <span>{project.title}</span>
                      <Maximize2
                        size={15}
                        className="flex-shrink-0 mt-1.5 text-teal-400"
                      />
                    </button>
                  )}

                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-3 font-mono text-[11px] text-teal-300">
                    {project.impactBadges.map((b, i) => (
                      <React.Fragment key={b}>
                        <span>{b}</span>
                        {i < project.impactBadges.length - 1 && (
                          <span className="text-white/20">/</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  <p className="text-[14px] text-[#d6dce6] leading-[1.68] mb-5">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/[0.06]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <button
                        key={tech}
                        type="button"
                        onClick={() => onSkillClick(tech)}
                        className="px-2 py-0.5 font-mono text-[10.5px] border border-white/[0.08] text-[#8b92a1] hover:text-white hover:border-white/25 transition-colors cursor-pointer"
                      >
                        {tech}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerProject(project)}
                    className="font-mono text-[11px] text-[#8b92a1] hover:text-teal-300 transition-colors cursor-pointer"
                  >
                    Details
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* SLIDE-OVER MONOCHROME PROJECT INSPECTOR DRAWER */}
      <AnimatePresence>
        {drawerProject && (
          <div className="fixed inset-0 z-[105] flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerProject(null)}
              className="absolute inset-0 bg-black/75"
            />
            <motion.div
              data-lenis-prevent
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="relative z-10 w-full max-w-xl h-full bg-[#080a0f] border-l border-white/[0.12] p-6 sm:p-8 overflow-y-auto flex flex-col justify-between custom-scrollbar"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/[0.09]">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal-400">
                    Project Inspector
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerProject(null)}
                    aria-label="Close inspector"
                    className="p-1.5 border border-white/[0.1] text-[#8b92a1] hover:text-white transition-colors cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#f4f5f7] leading-tight mb-4">
                  {drawerProject.title}
                </h3>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 py-3 mb-5 border-y border-white/[0.08] font-mono text-xs text-teal-300">
                  {drawerProject.impactBadges.map((badge, i) => (
                    <React.Fragment key={badge}>
                      <span>{badge}</span>
                      {i < drawerProject.impactBadges.length - 1 && (
                        <span className="text-white/20">/</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <p className="text-[15px] text-[#d6dce6] leading-[1.75] mb-7">
                  {drawerProject.description}
                </p>

                <div className="mb-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8b92a1] mb-3">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {drawerProject.techStack.map((tech) => (
                      <button
                        key={tech}
                        type="button"
                        onClick={() => {
                          setDrawerProject(null);
                          onSkillClick(tech);
                        }}
                        className="px-2.5 py-1 font-mono text-xs border border-white/[0.1] text-[#d6dce6] hover:border-teal-400/60 hover:text-teal-300 transition-colors cursor-pointer"
                      >
                        {tech}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-white/[0.09] flex flex-wrap items-center gap-3">
                {drawerProject.liveUrl && (
                  <a
                    href={drawerProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#f4f5f7] text-[#050608] hover:bg-teal-300 font-mono text-xs font-semibold transition-colors"
                  >
                    <span>Launch Live App</span>
                    <ExternalLink size={13} />
                  </a>
                )}
                {drawerProject.link.href ? (
                  <a
                    href={drawerProject.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/[0.15] text-[#f4f5f7] hover:border-teal-400/60 hover:text-teal-300 font-mono text-xs transition-colors"
                  >
                    <Github size={14} />
                    <span>{drawerProject.link.label}</span>
                  </a>
                ) : (
                  <span className="font-mono text-xs text-[#8b92a1]">
                    {drawerProject.link.label}
                  </span>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

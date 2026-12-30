"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  List,
  Move,
} from "lucide-react";
import type { WorkEntry } from "@/data/resume-data";
import { SectionHeader } from "@/components/LabPrimitives";

interface LabExperienceSectionProps {
  work: WorkEntry[];
  selectedCompany: string;
  onSelectCompany: (company: string) => void;
  stageRef?: React.RefObject<HTMLDivElement | null>;
  onStagePointerDown: (e: React.PointerEvent<HTMLDivElement>) => void;
  onStagePointerMove: (e: React.PointerEvent<HTMLDivElement>) => void;
  onStagePointerUp: (e: React.PointerEvent<HTMLDivElement>) => void;
}

const COMPANY_ARTIFACT_META: Record<
  string,
  { code: string; artifact: string; sub: string }
> = {
  "BalanX Bio": {
    code: "01",
    artifact: "NEURAL MEMORY CORE",
    sub: "Bilateral Synaptic Point Cloud",
  },
  "Shop SCOUT": {
    code: "02",
    artifact: "DUAL-LANE DATA PIPELINE",
    sub: "Parallel Stream Architecture",
  },
  LTIMindtree: {
    code: "03",
    artifact: "CRYSTALLINE ETL PRISM",
    sub: "Hexagonal Snowflake Lattice",
  },
  "Abner Security": {
    code: "04",
    artifact: "HEX SECURITY MATRIX",
    sub: "Hardened Perimeter Shield",
  },
  "Innovatiive Creators": {
    code: "05",
    artifact: "ANALYTICS TELEMETRY",
    sub: "Stepped Metrics Array",
  },
};

export const LabExperienceSection: React.FC<LabExperienceSectionProps> = ({
  work,
  selectedCompany,
  onSelectCompany,
  stageRef,
  onStagePointerDown,
  onStagePointerMove,
  onStagePointerUp,
}) => {
  const [viewMode, setViewMode] = useState<"stage" | "all">("stage");
  const [innerTab, setInnerTab] = useState<"highlights" | "studies">(
    "highlights"
  );
  const [activeStudyIndex, setActiveStudyIndex] = useState(0);

  const selectedIndex = Math.max(
    0,
    work.findIndex((j) => j.company === selectedCompany)
  );
  const activeJob = work[selectedIndex] ?? work[0];
  const hasStudies =
    Array.isArray(activeJob.caseStudies) && activeJob.caseStudies.length > 0;
  const effectiveTab = hasStudies ? innerTab : "highlights";
  const activeStudy = hasStudies
    ? activeJob.caseStudies![
        Math.min(activeStudyIndex, activeJob.caseStudies!.length - 1)
      ]
    : null;

  const meta = COMPANY_ARTIFACT_META[activeJob.company] ?? {
    code: `0${selectedIndex + 1}`,
    artifact: "3D SYSTEM ARTIFACT",
    sub: "Live Point-Cloud Sculpture",
  };

  const handleSelectRole = (company: string) => {
    onSelectCompany(company);
    setInnerTab("highlights");
    setActiveStudyIndex(0);
    setViewMode("stage");
  };

  const handlePrevRole = () => {
    const prevIdx = (selectedIndex - 1 + work.length) % work.length;
    handleSelectRole(work[prevIdx].company);
  };

  const handleNextRole = () => {
    const nextIdx = (selectedIndex + 1) % work.length;
    handleSelectRole(work[nextIdx].company);
  };

  const totalChars = activeJob.description.reduce(
    (sum, item) => sum + item.length,
    0
  );
  const isDenseRole = totalChars > 950;

  return (
    <section id="experience" className="py-14 sm:py-20 relative">
      <SectionHeader
        index="02"
        label="EXPERIENCE"
        titlePrefix="Where I've"
        titleAccent="Worked"
        rightSlot={
          <div className="inline-flex items-center gap-1 border border-white/[0.09] p-1 bg-[#080a0f]">
            <button
              type="button"
              onClick={() => setViewMode("stage")}
              className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                viewMode === "stage"
                  ? "bg-[#f4f5f7] text-[#050608] font-semibold"
                  : "text-[#8b92a1] hover:text-white"
              }`}
            >
              <Layers size={12} />
              <span>Focused Stage</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("all")}
              className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                viewMode === "all"
                  ? "bg-[#f4f5f7] text-[#050608] font-semibold"
                  : "text-[#8b92a1] hover:text-white"
              }`}
            >
              <List size={12} />
              <span>All Roles</span>
            </button>
          </div>
        }
      />

      {viewMode === "stage" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* LEFT 4 COLS: OPEN TRANSPARENT VIEWPORT FOR LIVE 3D COMPANY SCULPTURE (DESKTOP UNCHANGED) */}
          <div className="hidden lg:flex lg:col-span-4 flex-col justify-between min-h-[440px] py-1 select-none relative">
            {/* Minimal corner reticle header */}
            <div className="flex items-center justify-between border-t border-white/[0.12] pt-2.5">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal-400">
                <span>MILESTONE {meta.code}</span>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#8b92a1]">
                <Move size={10} className="text-teal-400" />
                <span>Drag</span>
              </span>
            </div>

            {/* Dedicated inner 3D anchor & drag-to-spin area */}
            <div
              ref={stageRef}
              onPointerDown={onStagePointerDown}
              onPointerMove={onStagePointerMove}
              onPointerUp={onStagePointerUp}
              onPointerCancel={onStagePointerUp}
              title="Drag to spin 3D company sculpture"
              className="flex-1 w-full my-3 min-h-[280px] cursor-grab active:cursor-grabbing"
            />

            {/* Bottom caption framing the 3D sculpture */}
            <div className="border-b border-white/[0.12] pb-2.5 flex items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#f4f5f7] truncate">
                  {meta.artifact}
                </p>
                <p className="font-mono text-[10px] text-[#8b92a1] mt-0.5 truncate">
                  {meta.sub}
                </p>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrevRole();
                  }}
                  aria-label="Previous role"
                  className="p-1.5 border border-white/[0.1] bg-[#080a0f]/80 text-[#8b92a1] hover:text-white hover:border-teal-400/50 transition-colors cursor-pointer"
                >
                  <ChevronLeft size={14} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNextRole();
                  }}
                  aria-label="Next role"
                  className="p-1.5 border border-white/[0.1] bg-[#080a0f]/80 text-[#8b92a1] hover:text-white hover:border-teal-400/50 transition-colors cursor-pointer"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT 8 COLS: ZERO-SCROLL MONOCHROME EDITORIAL PANEL (CLEAN READABILITY ON MOBILE, DESKTOP UNCHANGED) */}
          <div className="min-w-0 lg:col-span-8 bg-[#050608]/80 p-4 sm:p-5 lg:border-l lg:border-white/[0.09] lg:p-0 lg:pl-6 lg:bg-transparent flex flex-col justify-between">
            {/* Compact Horizontal Company Selector Strip */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-3 border-b border-white/[0.09] custom-scrollbar">
              {work.map((job, idx) => {
                const isSelected = job.company === activeJob.company;
                return (
                  <button
                    key={job.company}
                    type="button"
                    onClick={() => handleSelectRole(job.company)}
                    className={`relative px-2.5 py-1 font-mono text-[11px] whitespace-nowrap transition-colors cursor-pointer border ${
                      isSelected
                        ? "border-teal-400/60 bg-teal-400/[0.09] text-[#f4f5f7]"
                        : "border-transparent text-[#8b92a1] hover:text-white hover:border-white/[0.09]"
                    }`}
                  >
                    <span
                      className={
                        isSelected ? "text-teal-400 mr-1" : "text-white/30 mr-1"
                      }
                    >
                      0{idx + 1}
                    </span>
                    <span>{job.company}</span>
                  </button>
                );
              })}
            </div>

            {/* Role Content with smooth fade transition */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeJob.company}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="pt-3.5 flex-1 flex flex-col justify-between"
              >
                <div>
                  {/* Role Title + Company Link + Dates + Inline Tab Switcher */}
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-2">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#f4f5f7] leading-tight">
                      <span>{activeJob.title}</span>{" "}
                      {activeJob.link ? (
                        <a
                          href={activeJob.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-teal-400 hover:text-teal-300 transition-colors"
                        >
                          <span>@ {activeJob.company}</span>
                          <ArrowUpRight size={15} />
                        </a>
                      ) : (
                        <span className="text-teal-400">
                          @ {activeJob.company}
                        </span>
                      )}
                    </h3>

                    <div className="font-mono text-[11px] text-[#8b92a1] flex items-center gap-2">
                      <span>
                        {activeJob.start} - {activeJob.end}
                      </span>
                      {activeJob.workMode && (
                        <>
                          <span className="text-white/20">/</span>
                          <span className="text-[#f4f5f7]/80">
                            {activeJob.workMode}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Inline Measured Impact Strip + Optional Highlights/Case Studies Toggle on Same Row */}
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 py-2 mb-3 border-y border-white/[0.07]">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono text-[10.5px] text-teal-300">
                      {activeJob.impactBadges.map((metric, i) => (
                        <React.Fragment key={metric}>
                          <span>{metric}</span>
                          {i < activeJob.impactBadges.length - 1 && (
                            <span className="text-white/20">/</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    {hasStudies && (
                      <div className="inline-flex items-center gap-1 border border-white/[0.09] p-0.5 bg-[#080a0f] flex-shrink-0">
                        <button
                          type="button"
                          onClick={() => setInnerTab("highlights")}
                          className={`px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                            effectiveTab === "highlights"
                              ? "bg-[#f4f5f7] text-[#050608] font-semibold"
                              : "text-[#8b92a1] hover:text-white"
                          }`}
                        >
                          Highlights ({activeJob.description.length})
                        </button>
                        <button
                          type="button"
                          onClick={() => setInnerTab("studies")}
                          className={`px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                            effectiveTab === "studies"
                              ? "bg-[#f4f5f7] text-[#050608] font-semibold"
                              : "text-[#8b92a1] hover:text-white"
                          }`}
                        >
                          Case Studies ({activeJob.caseStudies!.length})
                        </button>
                      </div>
                    )}
                  </div>

                  {/* BODY: ZERO-SCROLL 2-COLUMN HAIRLINE GRID OR COMPACT CASE STUDY */}
                  {effectiveTab === "highlights" ? (
                    <div
                      className={`grid grid-cols-1 md:grid-cols-2 ${
                        isDenseRole
                          ? "gap-x-5 gap-y-2.5"
                          : "gap-x-6 gap-y-4"
                      }`}
                    >
                      {activeJob.description.map((bullet, idx) => {
                        const isLastOdd =
                          activeJob.description.length % 2 === 1 &&
                          idx === activeJob.description.length - 1;
                        return (
                          <div
                            key={idx}
                            className={`border-t border-white/[0.07] ${
                              isDenseRole ? "pt-2" : "pt-2.5"
                            } ${isLastOdd ? "md:col-span-2" : ""}`}
                          >
                            <p
                              className={
                                isDenseRole
                                  ? "text-[12.5px] text-[#d6dce6] leading-[1.48]"
                                  : "text-[13.5px] text-[#d6dce6] leading-[1.6]"
                              }
                            >
                              <span className="font-mono text-[10px] text-teal-400/90 mr-2 select-none">
                                0{idx + 1}
                              </span>
                              <span>{bullet}</span>
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    activeStudy && (
                      <div className="space-y-3">
                        {/* Compact Case Study Picker */}
                        <div className="flex flex-wrap gap-1.5">
                          {activeJob.caseStudies!.map((cs, csIdx) => {
                            const isCurrent = csIdx === activeStudyIndex;
                            return (
                              <button
                                key={cs.title}
                                type="button"
                                onClick={() => setActiveStudyIndex(csIdx)}
                                className={`px-2.5 py-1 text-left font-mono text-[10.5px] border transition-colors cursor-pointer ${
                                  isCurrent
                                    ? "border-teal-400/60 bg-teal-400/[0.09] text-[#f4f5f7]"
                                    : "border-white/[0.08] text-[#8b92a1] hover:text-white hover:border-white/20"
                                }`}
                              >
                                <span className="text-teal-400 mr-1.5">
                                  0{csIdx + 1}
                                </span>
                                <span>{cs.title}</span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Active Case Study Header */}
                        <div className="pt-2 border-t border-white/[0.09]">
                          <div className="flex flex-wrap items-center gap-2 mb-2.5">
                            <h4 className="font-display text-base sm:text-lg font-bold text-[#f4f5f7]">
                              {activeStudy.title}
                            </h4>
                            {activeStudy.status && (
                              <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-teal-400/35 text-teal-300">
                                {activeStudy.status}
                              </span>
                            )}
                          </div>

                          {/* Problem / Approach / Result Hairline Rows */}
                          <div className="space-y-2">
                            {[
                              { label: "Problem", text: activeStudy.problem },
                              { label: "Approach", text: activeStudy.approach },
                              { label: "Result", text: activeStudy.result },
                            ].map((row) => (
                              <div
                                key={row.label}
                                className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 pt-2 border-t border-white/[0.07]"
                              >
                                <span
                                  className={`sm:col-span-2 font-mono text-[10px] uppercase tracking-[0.16em] pt-0.5 ${
                                    row.label === "Result"
                                      ? "text-teal-400"
                                      : "text-[#8b92a1]"
                                  }`}
                                >
                                  {row.label}
                                </span>
                                <p className="sm:col-span-10 text-[13px] text-[#d6dce6] leading-[1.54]">
                                  {row.text}
                                </p>
                              </div>
                            ))}
                          </div>

                          {/* Case Study Stack */}
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-2.5 mt-2.5 border-t border-white/[0.07] font-mono text-[10.5px] text-[#8b92a1]">
                            <span className="text-white/35 uppercase text-[10px] tracking-wider">
                              Stack:
                            </span>
                            {activeStudy.stack.map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-0.5 border border-white/[0.08] text-[#d6dce6]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )
                  )}
                </div>

                {/* Role Tech Stack Footer */}
                <div className="mt-3.5 pt-2.5 border-t border-white/[0.09] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10.5px]">
                    {activeJob.badges.map((badge) => (
                      <span
                        key={badge}
                        className="px-2 py-0.5 border border-white/[0.08] text-[#8b92a1]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                  <span className="font-mono text-[10px] text-white/35">
                    0{selectedIndex + 1} / 0{work.length}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      ) : (
        /* ALL ROLES COMPACT EDITORIAL LIST */
        <div className="divide-y divide-white/[0.09] bg-[#050608]/80 px-3 sm:px-4 lg:px-0 lg:bg-transparent">
          {work.map((job, idx) => (
            <div key={job.company} className="py-8 first:pt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-3 mb-3">
                <div>
                  <span className="font-mono text-[11px] text-teal-400 mr-2.5">
                    0{idx + 1}
                  </span>
                  <h3 className="inline font-display text-xl sm:text-2xl font-bold text-[#f4f5f7]">
                    {job.title}{" "}
                    {job.link ? (
                      <a
                        href={job.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-teal-400 hover:text-teal-300 inline-flex items-center gap-0.5"
                      >
                        <span>@ {job.company}</span>
                        <ArrowUpRight size={15} />
                      </a>
                    ) : (
                      <span className="text-teal-400">@ {job.company}</span>
                    )}
                  </h3>
                </div>
                <div className="flex items-center gap-3 font-mono text-xs text-[#8b92a1]">
                  <span>
                    {job.start} - {job.end}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectRole(job.company)}
                    className="text-teal-400 hover:text-teal-300 underline underline-offset-4 cursor-pointer"
                  >
                    Inspect 3D
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-4 font-mono text-[11px] text-teal-300">
                {job.impactBadges.map((m, i) => (
                  <React.Fragment key={m}>
                    <span>{m}</span>
                    {i < job.impactBadges.length - 1 && (
                      <span className="text-white/20">/</span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                {job.description.map((bullet, bIdx) => (
                  <p
                    key={bIdx}
                    className="text-[13.5px] text-[#d6dce6] leading-[1.6] pt-2 border-t border-white/[0.06]"
                  >
                    {bullet}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Globe, List, Move } from "lucide-react";
import { resumeData } from "@/data/resume-data";
import { SectionHeader } from "@/components/LabPrimitives";

type SkillCategoryKey = "languages" | "dataTools" | "frameworks" | "devTools";

interface SkillNode {
  name: string;
  category: SkillCategoryKey;
  categoryLabel: string;
  x: number;
  y: number;
  z: number;
}

interface SkillConstellation3DProps {
  selectedSkillFilter: string | null;
  onSkillClick: (skill: string) => void;
}

const CATEGORY_META: {
  key: SkillCategoryKey;
  code: string;
  label: string;
}[] = [
  { key: "languages", code: "01", label: "Languages" },
  { key: "dataTools", code: "02", label: "Data & Cloud" },
  { key: "frameworks", code: "03", label: "Frameworks & AI" },
  { key: "devTools", code: "04", label: "DevOps & Testing" },
];

export const SkillConstellation3D: React.FC<SkillConstellation3DProps> = ({
  selectedSkillFilter,
  onSkillClick,
}) => {
  const [viewMode, setViewMode] = useState<"globe" | "index">("index");
  const [categoryFilter, setCategoryFilter] = useState<
    "all" | SkillCategoryKey
  >("all");
  const [activeSkill, setActiveSkill] = useState<string>("Python");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeSkillRef = useRef<string>(activeSkill);
  const categoryFilterRef = useRef<"all" | SkillCategoryKey>(categoryFilter);
  const selectedFilterRef = useRef<string | null>(selectedSkillFilter);
  const onSkillClickRef = useRef(onSkillClick);

  useEffect(() => {
    activeSkillRef.current = activeSkill;
  }, [activeSkill]);

  useEffect(() => {
    categoryFilterRef.current = categoryFilter;
  }, [categoryFilter]);

  useEffect(() => {
    selectedFilterRef.current = selectedSkillFilter;
  }, [selectedSkillFilter]);

  useEffect(() => {
    onSkillClickRef.current = onSkillClick;
  }, [onSkillClick]);

  // Build deterministic Fibonacci sphere coordinates for all skills
  const nodes = useMemo<SkillNode[]>(() => {
    const flat: { name: string; category: SkillCategoryKey; label: string }[] =
      [];
    CATEGORY_META.forEach((cat) => {
      resumeData.skills[cat.key].forEach((skill) => {
        flat.push({ name: skill, category: cat.key, label: cat.label });
      });
    });

    const total = flat.length;
    const golden = Math.PI * (3 - Math.sqrt(5));
    return flat.map((item, i) => {
      const y = 1 - (i / Math.max(1, total - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      return {
        name: item.name,
        category: item.category,
        categoryLabel: item.label,
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
      };
    });
  }, []);

  // Evidence lookup for currently inspected skill
  const activeEvidence = useMemo(() => {
    const lower = activeSkill.toLowerCase();
    const roles = resumeData.work.filter((job) => {
      const inBadges = job.badges.some((b) => b.toLowerCase().includes(lower));
      const inStudies = (job.caseStudies || []).some((cs) =>
        cs.stack.some((s) => s.toLowerCase().includes(lower))
      );
      const inDesc =
        lower.length > 2 &&
        job.description.some((d) => d.toLowerCase().includes(lower));
      return inBadges || inStudies || inDesc;
    });

    const projects = resumeData.projects.filter((p) => {
      const inStack = p.techStack.some((t) => t.toLowerCase() === lower);
      const inDesc =
        lower.length > 2 && p.description.toLowerCase().includes(lower);
      return inStack || inDesc;
    });

    const nodeMeta = nodes.find((n) => n.name === activeSkill);

    return {
      categoryLabel: nodeMeta?.categoryLabel ?? "Core Skill",
      roles,
      projects,
    };
  }, [activeSkill, nodes]);

  // Interactive 3D Fibonacci Globe Canvas (box-free floating monochrome + teal)
  useEffect(() => {
    if (viewMode !== "globe") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let rotY = 0.4;
    let rotX = 0.25;
    let velY = 0.0032;
    let velX = 0.0004;
    let dragging = false;
    let draggedDistance = 0;
    let lastPtrX = 0;
    let lastPtrY = 0;
    let pointerX = -999;
    let pointerY = -999;
    let hoveredName: string | null = null;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let width = canvas.clientWidth || 460;
    let height = canvas.clientHeight || 430;

    const resize = () => {
      width = canvas.clientWidth || 460;
      height = canvas.clientHeight || 430;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    resize();

    const projected: {
      node: SkillNode;
      sx: number;
      sy: number;
      sz: number;
      scale: number;
      visible: boolean;
    }[] = [];

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      draggedDistance = 0;
      const rect = canvas.getBoundingClientRect();
      lastPtrX = e.clientX - rect.left;
      lastPtrY = e.clientY - rect.top;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pointerX = x;
      pointerY = y;

      if (dragging) {
        const dx = x - lastPtrX;
        const dy = y - lastPtrY;
        draggedDistance += Math.hypot(dx, dy);
        rotY += dx * 0.0075;
        rotX = Math.max(-1.2, Math.min(1.2, rotX + dy * 0.0075));
        velY = dx * 0.0018;
        velX = dy * 0.0018;
        lastPtrX = x;
        lastPtrY = y;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (dragging && draggedDistance < 7 && hoveredName) {
        setActiveSkill(hoveredName);
      }
      dragging = false;
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {
        // ignore if not captured
      }
    };

    const onPointerLeave = () => {
      pointerX = -999;
      pointerY = -999;
      hoveredName = null;
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    canvas.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", resize);

    const render = () => {
      rafId = requestAnimationFrame(render);
      if (document.hidden) return;

      if (!dragging) {
        const slowFactor = hoveredName ? 0.12 : 1.0;
        rotY += velY * slowFactor;
        rotX += velX * slowFactor;
        velY = velY * 0.96 + 0.003 * 0.04;
        velX *= 0.94;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.37;
      const fov = 560;

      // Subtle architectural meridian rings (minimal monochrome)
      ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.02, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(cx, cy, radius * 1.02, radius * 0.3, rotX * 0.25, 0, Math.PI * 2);
      ctx.stroke();

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const activeCat = categoryFilterRef.current;

      projected.length = 0;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.x * sinY + n.z * cosY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = n.y * sinX + z1 * cosX;

        const perspective = fov / (fov - z2 * radius * 0.85);
        const sx = cx + x1 * radius * perspective;
        const sy = cy + y2 * radius * perspective;
        const visible = activeCat === "all" || n.category === activeCat;

        projected.push({
          node: n,
          sx,
          sy,
          sz: z2,
          scale: perspective,
          visible,
        });
      }

      // Sort back-to-front
      projected.sort((a, b) => a.sz - b.sz);

      // Hit test nearest front-facing node
      let nextHover: string | null = null;
      let bestDist = 34;
      for (let i = projected.length - 1; i >= 0; i--) {
        const p = projected[i];
        if (!p.visible || p.sz < -0.25) continue;
        const dist = Math.hypot(p.sx - pointerX, p.sy - pointerY);
        if (dist < bestDist) {
          bestDist = dist;
          nextHover = p.node.name;
        }
      }
      hoveredName = nextHover;
      if (nextHover && nextHover !== activeSkillRef.current && !dragging) {
        setActiveSkill(nextHover);
      }

      // Draw sparse constellation links for active node
      const activeName = activeSkillRef.current;
      const activeProj = projected.find((p) => p.node.name === activeName);
      if (activeProj && activeProj.visible) {
        for (let i = 0; i < projected.length; i++) {
          const p = projected[i];
          if (
            !p.visible ||
            p.node.name === activeName ||
            p.node.category !== activeProj.node.category
          ) {
            continue;
          }
          const d = Math.hypot(p.sx - activeProj.sx, p.sy - activeProj.sy);
          if (d < radius * 1.15) {
            ctx.beginPath();
            ctx.moveTo(activeProj.sx, activeProj.sy);
            ctx.lineTo(p.sx, p.sy);
            ctx.strokeStyle = "rgba(45, 212, 191, 0.24)";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw nodes and crisp labels
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const depthNorm = (p.sz + 1) * 0.5;
        const isActive = p.node.name === activeName;
        const isFiltered =
          selectedFilterRef.current?.toLowerCase() ===
          p.node.name.toLowerCase();

        if (!p.visible) {
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
          ctx.fill();
          continue;
        }

        const alpha = isActive || isFiltered ? 1 : 0.24 + depthNorm * 0.72;
        const dotR = isActive || isFiltered ? 4.2 : 1.8 + depthNorm * 1.6;

        ctx.beginPath();
        ctx.arc(p.sx, p.sy, dotR, 0, Math.PI * 2);
        ctx.fillStyle =
          isActive || isFiltered
            ? "#2dd4bf"
            : `rgba(244, 245, 247, ${alpha * 0.9})`;
        ctx.fill();

        if (isActive || isFiltered) {
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, dotR + 5, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(45, 212, 191, 0.45)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        const fontSize = Math.round(9.5 + depthNorm * 3.2);
        ctx.font = `${
          isActive || isFiltered ? "600" : "400"
        } ${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
        ctx.textBaseline = "middle";
        ctx.textAlign = "left";
        ctx.fillStyle =
          isActive || isFiltered
            ? "#5eead4"
            : `rgba(244, 245, 247, ${alpha})`;
        ctx.fillText(p.node.name, p.sx + dotR + 5, p.sy);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", resize);
    };
  }, [nodes, viewMode]);

  return (
    <section id="skills" className="py-20 sm:py-28 relative">
      <SectionHeader
        index="05"
        label="CAPABILITIES"
        titlePrefix="Technical"
        titleAccent="Constellation"
        rightSlot={
          <div className="inline-flex items-center gap-1 border border-white/[0.09] p-1 bg-[#080a0f]">
            <button
              type="button"
              onClick={() => setViewMode("index")}
              className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                viewMode === "index"
                  ? "bg-[#f4f5f7] text-[#050608] font-semibold"
                  : "text-[#8b92a1] hover:text-white"
              }`}
            >
              <List size={12} />
              <span>Full Index</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("globe")}
              className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                viewMode === "globe"
                  ? "bg-[#f4f5f7] text-[#050608] font-semibold"
                  : "text-[#8b92a1] hover:text-white"
              }`}
            >
              <Globe size={12} />
              <span>3D Globe</span>
            </button>
          </div>
        }
      />

      {viewMode === "globe" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT 6 COLS: FLOATING BOX-FREE 3D SKILL GLOBE */}
          <div className="min-w-0 lg:col-span-6 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-2 border-b border-white/[0.08]">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setCategoryFilter("all")}
                  className={`px-2.5 py-1 font-mono text-[10.5px] border transition-colors cursor-pointer ${
                    categoryFilter === "all"
                      ? "border-teal-400/60 bg-teal-400/[0.09] text-[#f4f5f7]"
                      : "border-white/[0.08] text-[#8b92a1] hover:text-white"
                  }`}
                >
                  All ({nodes.length})
                </button>
                {CATEGORY_META.map((cat) => (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setCategoryFilter(cat.key)}
                    className={`px-2.5 py-1 font-mono text-[10.5px] border transition-colors cursor-pointer ${
                      categoryFilter === cat.key
                        ? "border-teal-400/60 bg-teal-400/[0.09] text-[#f4f5f7]"
                        : "border-white/[0.08] text-[#8b92a1] hover:text-white"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#8b92a1]">
                <Move size={10} className="text-teal-400" />
                <span>Drag</span>
              </span>
            </div>

            <div className="relative w-full h-[380px] sm:h-[430px] select-none">
              <canvas
                ref={canvasRef}
                className="w-full h-full cursor-grab active:cursor-grabbing"
              />
            </div>
          </div>

          {/* RIGHT 6 COLS: CLEAN HAIRLINE EVIDENCE INSPECTOR */}
          <div className="min-w-0 lg:col-span-6 bg-[#050608]/80 p-4 sm:p-5 lg:border-l lg:border-white/[0.09] lg:p-0 lg:pl-7 lg:bg-transparent space-y-6">
            <div className="pb-4 border-b border-white/[0.09] flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-teal-400 mb-1.5">
                  {activeEvidence.categoryLabel}
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#f4f5f7]">
                  {activeSkill}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSkillClick(activeSkill)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#f4f5f7] text-[#050608] hover:bg-teal-300 font-mono text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>Filter Projects</span>
                <ArrowRight size={13} />
              </button>
            </div>

            {/* Production Experience Evidence */}
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#8b92a1] mb-2.5">
                Production Roles ({activeEvidence.roles.length})
              </p>
              {activeEvidence.roles.length > 0 ? (
                <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
                  {activeEvidence.roles.map((job) => (
                    <div
                      key={job.company}
                      className="py-2.5 flex items-baseline justify-between gap-3"
                    >
                      <span className="text-sm text-[#f4f5f7] font-medium">
                        {job.title}{" "}
                        <span className="text-teal-400">@ {job.company}</span>
                      </span>
                      <span className="font-mono text-[11px] text-[#8b92a1] flex-shrink-0">
                        {job.start} - {job.end}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs font-mono text-[#8b92a1] py-2 border-y border-white/[0.07]">
                  Applied across personal systems and academic coursework.
                </p>
              )}
            </div>

            {/* Matching Projects Evidence */}
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#8b92a1] mb-2.5">
                Matching Projects ({activeEvidence.projects.length})
              </p>
              {activeEvidence.projects.length > 0 ? (
                <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
                  {activeEvidence.projects.slice(0, 5).map((proj) => (
                    <div
                      key={proj.title}
                      className="py-2.5 flex items-baseline justify-between gap-3"
                    >
                      <span className="text-sm text-[#d6dce6] truncate">
                        {proj.title}
                      </span>
                      <span className="font-mono text-[10.5px] text-teal-300/90 flex-shrink-0">
                        {proj.impactBadges[0]}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs font-mono text-[#8b92a1] py-2 border-y border-white/[0.07]">
                  Primarily leveraged in production backend and data roles.
                </p>
              )}
            </div>

            {/* Quick Skill Switcher */}
            <div className="pt-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8b92a1] mb-2">
                Quick Inspect
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Python",
                  "C#",
                  "AWS",
                  "TypeScript",
                  "Snowflake",
                  "Next.js",
                  "Anthropic Claude",
                  "SQL Server",
                ].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setActiveSkill(s)}
                    className={`px-2.5 py-1 font-mono text-[11px] border transition-colors cursor-pointer ${
                      activeSkill === s
                        ? "border-teal-400/60 bg-teal-400/[0.09] text-teal-200"
                        : "border-white/[0.08] text-[#8b92a1] hover:text-white"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* OPEN SWISS-EDITORIAL 4-ROW SKILL INDEX (ZERO DARK BOXES) */
        <div className="divide-y divide-white/[0.09] border-y border-white/[0.09] bg-[#050608]/80 px-3 sm:px-4 lg:px-0 lg:bg-transparent">
          {CATEGORY_META.map((cat) => (
            <div
              key={cat.key}
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
            >
              <div className="md:col-span-3 flex items-baseline gap-2.5">
                <span className="font-mono text-[11px] text-teal-400">
                  {cat.code}
                </span>
                <h3 className="font-display text-lg font-bold text-[#f4f5f7]">
                  {cat.label}
                </h3>
              </div>

              <div className="min-w-0 md:col-span-9 flex flex-wrap gap-2">
                {resumeData.skills[cat.key].map((skill) => {
                  const isSelected =
                    selectedSkillFilter?.toLowerCase() === skill.toLowerCase();
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => onSkillClick(skill)}
                      className={`px-3 py-1.5 font-mono text-xs border transition-colors cursor-pointer ${
                        isSelected
                          ? "border-teal-400 bg-teal-400/15 text-teal-200"
                          : "border-white/[0.09] text-[#d6dce6] hover:border-teal-400/50 hover:text-white"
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
      )}
    </section>
  );
};

"use client";

import React, { useRef, useState, useCallback } from "react";
import { Terminal } from "lucide-react";

export default function GeometricEmblemCard() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [pulseCount, setPulseCount] = useState(0);
  const [isPulsing, setIsPulsing] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width) * 2 - 1;
    const py = (y / rect.height) * 2 - 1;

    el.style.setProperty("--rx", `${-py * 11}deg`);
    el.style.setProperty("--ry", `${px * 11}deg`);
  }, []);

  const handleMouseLeave = useCallback(() => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  }, []);

  const handleCardClick = () => {
    setPulseCount((c) => c + 1);
    setIsPulsing(true);
    setTimeout(() => setIsPulsing(false), 650);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
      style={
        {
          "--rx": "0deg",
          "--ry": "0deg",
          perspective: "1100px",
        } as React.CSSProperties
      }
      className="relative w-full max-w-[300px] select-none cursor-pointer group"
    >
      <div
        style={{
          transform:
            "perspective(1100px) rotateX(var(--rx)) rotateY(var(--ry)) translateZ(0)",
          transformStyle: "preserve-3d",
          willChange: "transform",
          transition: "transform 0.16s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
        className={`relative chamfer-shell transition-colors duration-200 ${
          isPulsing
            ? "ring-1 ring-cyan-400"
            : ""
        }`}
      >
        <div className="chamfer-inner p-4 flex flex-col items-center overflow-hidden">
        <div className="w-full flex items-center justify-between pb-3 border-b border-white/[0.08] text-[10px] font-mono z-10">
          <div className="flex items-center gap-1.5 text-slate-300 font-medium tracking-wider">
            <Terminal size={12} className="text-cyan-400" />
            <span>ABHINEET_MENON</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-violet-500/15 border border-violet-400/30 text-violet-200 text-[9px] tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span>{isPulsing ? "SYNC" : "LAB_ON"}</span>
          </div>
        </div>

        <div
          style={{ transform: "translateZ(24px)" }}
          className="relative w-full aspect-square my-3 rounded-xl overflow-hidden flex items-center justify-center bg-[#06070c] border border-white/[0.07]"
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(34,211,238,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(129,140,248,0.07)_1px,transparent_1px)] bg-[size:18px_18px] pointer-events-none" />

          <div className="absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-cyan-400/55 pointer-events-none" />
          <div className="absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r border-violet-400/55 pointer-events-none" />
          <div className="absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-b border-l border-violet-400/55 pointer-events-none" />
          <div className="absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r border-cyan-400/55 pointer-events-none" />

          <div className="absolute w-48 h-48 rounded-full border border-white/[0.08] border-dashed animate-[spin_28s_linear_infinite] pointer-events-none" />
          <div
            style={{ transform: "rotateX(65deg) rotateZ(28deg)" }}
            className="absolute w-40 h-40 rounded-full border border-cyan-400/35 animate-[spin_10s_linear_infinite] pointer-events-none"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-cyan-300" />
          </div>
          <div
            style={{ transform: "rotateX(65deg) rotateZ(-38deg)" }}
            className="absolute w-36 h-36 rounded-full border border-violet-400/35 border-dotted animate-[spin_14s_linear_infinite_reverse] pointer-events-none"
          >
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 rounded-full bg-violet-300" />
          </div>

          {pulseCount > 0 && (
            <div
              key={pulseCount}
              className="absolute w-16 h-16 rounded-full border border-cyan-300 animate-ping pointer-events-none"
            />
          )}

          <div
            style={{ transform: "translateZ(42px)" }}
            className="relative z-10 flex flex-col items-center justify-center"
          >
            <div
              className={`relative w-24 h-24 rounded-xl bg-[#0d0f18] border flex items-center justify-center transform group-hover:scale-105 transition-all duration-200 overflow-hidden ${
                isPulsing
                  ? "border-cyan-300 scale-105"
                  : "border-cyan-400/60"
              }`}
            >
              <span className="font-display text-3xl font-extrabold tracking-tight text-white">
                &lt;AM/&gt;
              </span>
            </div>

            <div className="mt-3 flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#0d0f18] border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span className="text-[10px] font-mono tracking-[0.16em] text-slate-300 uppercase">
                Austin, TX
              </span>
            </div>
          </div>
        </div>

        <div className="w-full pt-2.5 border-t border-white/[0.08] flex items-center justify-between text-[10px] font-mono z-10">
          <span className="text-slate-400">Software, Data &amp; AI</span>
          <span className="text-cyan-300 font-medium bg-cyan-500/12 px-2 py-0.5 rounded border border-cyan-400/25">
            MS CS @ UIC
          </span>
        </div>
        </div>
      </div>
    </div>
  );
}

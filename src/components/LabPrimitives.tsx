"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Cpu } from "lucide-react";

const BINARY_POOL = "01";

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-white/70 via-teal-400 to-teal-200 origin-left z-[90] pointer-events-none"
      aria-hidden="true"
    />
  );
};

interface DecodeTextProps {
  text: string;
  className?: string;
  durationMs?: number;
  triggerOnHover?: boolean;
}

export const DecodeText: React.FC<DecodeTextProps> = ({
  text,
  className = "",
  durationMs = 420,
  triggerOnHover = false,
}) => {
  const [display, setDisplay] = useState(text);
  const rafRef = useRef<number | null>(null);

  const runDecode = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(text);
      return;
    }

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const start = performance.now();
    const len = text.length;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const revealed = Math.floor(progress * len);
      let out = "";
      for (let i = 0; i < len; i++) {
        const ch = text[i];
        if (ch === " " || i < revealed) {
          out += ch;
        } else {
          out += BINARY_POOL[(i + Math.floor(now / 45)) % BINARY_POOL.length];
        }
      }
      setDisplay(out);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [text, durationMs]);

  useEffect(() => {
    const id = requestAnimationFrame(() => runDecode());
    return () => {
      cancelAnimationFrame(id);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [runDecode]);

  return (
    <span
      className={className}
      onMouseEnter={triggerOnHover ? runDecode : undefined}
    >
      {display}
    </span>
  );
};

interface SectionHeaderProps {
  index: string;
  label: string;
  titlePrefix: string;
  titleAccent?: string;
  rightSlot?: React.ReactNode;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  label,
  titlePrefix,
  titleAccent,
  rightSlot,
}) => {
  return (
    <div className="mb-10 sm:mb-12 pb-5 border-b border-white/[0.09] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div>
        <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-teal-400/90 mb-2.5">
          <span>{index}</span>
          <span className="text-white/25">/</span>
          <span className="text-[#8b92a1]">{label}</span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold text-[#f4f5f7] tracking-[-0.035em] leading-[1.06]">
          <span>{titlePrefix}</span>
          {titleAccent && (
            <>
              {" "}
              <span className="text-[#8b92a1] font-medium">{titleAccent}</span>
            </>
          )}
        </h2>
      </div>
      {rightSlot && <div className="flex-shrink-0">{rightSlot}</div>}
    </div>
  );
};

interface LabHudProps {
  fxEnabled: boolean;
  onToggleFx: () => void;
}

export const LabHud: React.FC<LabHudProps> = ({
  fxEnabled,
  onToggleFx,
}) => {
  return (
    <div className="fixed bottom-4 right-4 z-40 hidden lg:flex items-center px-3 py-1.5 bg-[#080a0f]/92 border border-white/[0.09] rounded-full font-mono text-[10px]">
      <button
        type="button"
        onClick={onToggleFx}
        className="inline-flex items-center gap-1.5 text-[#8b92a1] hover:text-white transition-colors cursor-pointer"
        title="Toggle 3D WebGL engine and binary rain"
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            fxEnabled ? "bg-teal-400" : "bg-slate-500"
          }`}
        />
        <Cpu size={11} className="text-teal-400" />
        <span className="text-[#f4f5f7]">3D: {fxEnabled ? "ON" : "OFF"}</span>
      </button>
    </div>
  );
};

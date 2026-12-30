"use client";

import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { resumeData } from "@/data/resume-data";
import { ResumeModal } from "@/components/ResumeModal";
import { CommandPalette } from "@/components/CommandPalette";
import { ViewCounter } from "@/components/ViewCounter";
import type {
  DragSpinState,
  GyroTiltState,
  MilestoneShape,
} from "@/components/InteractiveLabCanvas";
import {
  SmoothScrollProvider,
  useSmoothScroll,
} from "@/components/SmoothScrollProvider";
import {
  DecodeText,
  LabHud,
  ScrollProgressBar,
  SectionHeader,
} from "@/components/LabPrimitives";
import { LabExperienceSection } from "@/components/LabExperienceSection";
import { LabProjectsSection } from "@/components/LabProjectsSection";
import { SkillConstellation3D } from "@/components/SkillConstellation3D";
import { fuzzyMatchItem } from "@/lib/fuzzy";
import { trackEvent } from "@/lib/analytics";
import {
  Github,
  Linkedin,
  Send,
  Menu,
  X,
  Copy,
  Check,
  Sparkles,
  ArrowRight,
  FileText,
  Search,
  MapPin,
  Move,
  Compass,
} from "lucide-react";
import { useEffect, useState, useCallback, useMemo, useRef } from "react";

const InteractiveLabCanvas = dynamic(
  () => import("@/components/InteractiveLabCanvas"),
  { ssr: false }
);

const PROJECT_CATEGORIES = [
  { id: "all", label: "All Projects" },
  { id: "ai", label: "AI & RAG" },
  { id: "fullstack", label: "Full-Stack & Systems" },
  { id: "ml", label: "Machine Learning" },
  { id: "viz", label: "Data & Viz" },
] as const;

const COMPANY_TO_SHAPE: Record<
  string,
  { shape: MilestoneShape; label: string }
> = {
  "BalanX Bio": { shape: "brain", label: "NEURAL MEMORY" },
  "Shop SCOUT": { shape: "pipeline", label: "DUAL PIPELINE" },
  LTIMindtree: { shape: "snowflake", label: "ETL PRISM" },
  "Abner Security": { shape: "shield", label: "HEX SHIELD" },
  "Innovatiive Creators": { shape: "pillars", label: "TELEMETRY" },
};

const ContactForm = () => {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle"
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    const formData = new FormData(e.currentTarget);
    const subject = `Portfolio Inquiry from ${formData.get("name")}`;
    const body = `Name: ${formData.get("name")}\nEmail: ${formData.get(
      "email"
    )}\n\nMessage:\n${formData.get("message")}`;

    trackEvent("contact_form_submit");

    setTimeout(() => {
      window.location.href = `mailto:${
        resumeData.contact.email
      }?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("success");
      setTimeout(() => setStatus("idle"), 3000);
    }, 600);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-10 space-y-6 max-w-xl mx-auto text-left"
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[11px] font-mono uppercase tracking-[0.16em] text-[#8b92a1] mb-2"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            required
            type="text"
            name="name"
            className="block w-full bg-transparent border-b border-white/[0.16] py-2.5 text-[#f4f5f7] placeholder-[#8b92a1]/50 focus:border-teal-400 focus:outline-none transition-colors text-sm"
            placeholder="Alex Morgan"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-[11px] font-mono uppercase tracking-[0.16em] text-[#8b92a1] mb-2"
          >
            Your Email
          </label>
          <input
            id="contact-email"
            required
            type="email"
            name="email"
            className="block w-full bg-transparent border-b border-white/[0.16] py-2.5 text-[#f4f5f7] placeholder-[#8b92a1]/50 focus:border-teal-400 focus:outline-none transition-colors text-sm"
            placeholder="alex@company.com"
          />
        </div>
      </div>
      <div>
        <label
          htmlFor="contact-message"
          className="block text-[11px] font-mono uppercase tracking-[0.16em] text-[#8b92a1] mb-2"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          required
          name="message"
          rows={3}
          className="block w-full bg-transparent border-b border-white/[0.16] py-2.5 text-[#f4f5f7] placeholder-[#8b92a1]/50 focus:border-teal-400 focus:outline-none transition-colors text-sm resize-none"
          placeholder="Hi Abhineet, let's discuss an engineering role..."
        />
      </div>
      <div className="pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full inline-flex items-center justify-center gap-2 bg-[#f4f5f7] text-[#050608] px-6 py-3.5 text-sm font-semibold hover:bg-teal-300 transition-colors disabled:opacity-50 cursor-pointer"
        >
          {status === "submitting" ? (
            "Preparing Email..."
          ) : status === "success" ? (
            "Opening Mail Client..."
          ) : (
            <>
              <span>Send Direct Message</span>
              <Send size={15} />
            </>
          )}
        </button>
      </div>
    </form>
  );
};

function InteractiveLabShell() {
  const { scrollTo, setPaused } = useSmoothScroll();

  const [activeSection, setActiveSection] = useState("hero");
  const [selectedCompany, setSelectedCompany] = useState(
    resumeData.work[0]?.company ?? "BalanX Bio"
  );
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [projectViewMode, setProjectViewMode] = useState<"index" | "showcase">(
    "index"
  );

  const [fxEnabled, setFxEnabled] = useState(true);

  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  const dragSpinRef = useRef<DragSpinState>({
    rotX: 0,
    rotY: 0,
    velX: 0,
    velY: 0,
    dragging: false,
  });
  const gyroRef = useRef<GyroTiltState>({
    targetX: 0,
    targetY: 0,
    active: false,
  });
  const gyroBaselinePitchRef = useRef<number | null>(null);
  const iosSensorCleanupRef = useRef<(() => void) | null>(null);
  const [needsIosMotionPerm, setNeedsIosMotionPerm] = useState(false);
  const lastDragPtrRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const heroStageRef = useRef<HTMLDivElement | null>(null);
  const aboutStageRef = useRef<HTMLDivElement | null>(null);
  const experienceStageRef = useRef<HTMLDivElement | null>(null);
  const stageAnchors = useMemo(
    () => ({
      hero: heroStageRef,
      about: aboutStageRef,
      experience: experienceStageRef,
    }),
    []
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSkillFilter, setSelectedSkillFilter] = useState<string | null>(
    null
  );
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);

  useEffect(() => {
    setPaused(isResumeModalOpen || isCommandPaletteOpen);
  }, [isResumeModalOpen, isCommandPaletteOpen, setPaused]);

  // Determine active 3D Milestone Sculpture & Stage Side from scroll + company
  const { targetShape, stageSide } = useMemo<{
    targetShape: MilestoneShape;
    stageSide: "right" | "left" | "center";
  }>(() => {
    switch (activeSection) {
      case "hero":
        return {
          targetShape: "lattice",
          stageSide: "right",
        };
      case "about":
        return {
          targetShape: "helix",
          stageSide: "right",
        };
      case "experience": {
        const mapped = COMPANY_TO_SHAPE[selectedCompany] ?? {
          shape: "brain" as MilestoneShape,
          label: "NEURAL MEMORY",
        };
        return {
          targetShape: mapped.shape,
          stageSide: "left",
        };
      }
      case "projects":
        return {
          targetShape: "ring",
          stageSide: "center",
        };
      case "education":
      case "skills":
        return {
          targetShape: "dome",
          stageSide: "center",
        };
      case "contact":
        return {
          targetShape: "torus",
          stageSide: "center",
        };
      default:
        return {
          targetShape: "lattice",
          stageSide: "right",
        };
    }
  }, [activeSection, selectedCompany]);

  const filteredProjects = useMemo(() => {
    const categoryAndSkillFiltered = resumeData.projects.filter((p) => {
      const matchesCategory =
        selectedCategory === "all" ||
        (Array.isArray(p.categories) &&
          p.categories.includes(
            selectedCategory as "ai" | "fullstack" | "ml" | "viz"
          ));

      const skillLower = selectedSkillFilter?.toLowerCase() ?? "";
      const matchesSkill =
        !selectedSkillFilter ||
        p.techStack.some((t) => t.toLowerCase() === skillLower) ||
        (skillLower.length > 2 &&
          p.description.toLowerCase().includes(skillLower));

      return matchesCategory && matchesSkill;
    });

    if (!searchQuery.trim()) {
      return categoryAndSkillFiltered;
    }

    const scored = categoryAndSkillFiltered
      .map((p) => {
        const { isMatch, score } = fuzzyMatchItem(searchQuery, [
          { text: p.title, weight: 3.5 },
          { text: p.techStack, weight: 2.5 },
          { text: p.impactBadges || [], weight: 2.0 },
          { text: [...(p.categories || [])], weight: 1.5 },
          { text: p.description, weight: 1.0 },
        ]);
        return { project: p, isMatch, score };
      })
      .filter((item) => item.isMatch)
      .sort((a, b) => b.score - a.score);

    return scored.map((item) => item.project);
  }, [selectedCategory, searchQuery, selectedSkillFilter]);

  const matchingWorkForSkill = useMemo(() => {
    if (!selectedSkillFilter) return [];
    const skillLower = selectedSkillFilter.toLowerCase();
    return resumeData.work.filter((job) => {
      const inBadges = job.badges.some((b) =>
        b.toLowerCase().includes(skillLower)
      );
      const inStudies = (job.caseStudies || []).some((cs) =>
        cs.stack.some((s) => s.toLowerCase().includes(skillLower))
      );
      const inDesc =
        skillLower.length > 2 &&
        job.description.some((d) => d.toLowerCase().includes(skillLower));
      return inBadges || inStudies || inDesc;
    });
  }, [selectedSkillFilter]);

  const scrollToSection = useCallback(
    (id: string) => {
      scrollTo(`#${id}`);
      setIsMobileMenuOpen(false);
    },
    [scrollTo]
  );

  const nextProject = useCallback(() => {
    if (filteredProjects.length <= 1) return;
    setCurrentProjectIndex((prev) => (prev + 1) % filteredProjects.length);
  }, [filteredProjects.length]);

  const prevProject = useCallback(() => {
    if (filteredProjects.length <= 1) return;
    setCurrentProjectIndex(
      (prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length
    );
  }, [filteredProjects.length]);

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setCurrentProjectIndex(0);
  };

  const handleSkillClick = (skillName: string) => {
    if (selectedSkillFilter === skillName) {
      setSelectedSkillFilter(null);
    } else {
      setSelectedSkillFilter(skillName);
      setSelectedCategory("all");
      setCurrentProjectIndex(0);
      scrollToSection("projects");
    }
  };

  const handleSelectProjectFromPalette = (projectTitle: string) => {
    setSelectedCategory("all");
    setSearchQuery("");
    setSelectedSkillFilter(null);
    const index = resumeData.projects.findIndex((p) => p.title === projectTitle);
    if (index !== -1) {
      setCurrentProjectIndex(index);
    }
    scrollToSection("projects");
  };

  const copyEmailToClipboard = () => {
    trackEvent("contact_copy_email", { email: resumeData.contact.email });
    navigator.clipboard.writeText(resumeData.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleOpenResumeModal = (source: string) => {
    trackEvent("resume_btn_click", { source });
    setIsResumeModalOpen(true);
  };

  // Single unified Ctrl/Cmd+K shortcut + Left/Right project navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
        return;
      }

      const activeTag = document.activeElement?.tagName;
      const isTyping = activeTag === "INPUT" || activeTag === "TEXTAREA";

      if (
        projectViewMode === "index" &&
        activeSection === "projects" &&
        !isCommandPaletteOpen &&
        !isResumeModalOpen &&
        !isTyping
      ) {
        if (e.key === "ArrowLeft") {
          prevProject();
        } else if (e.key === "ArrowRight") {
          nextProject();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    nextProject,
    prevProject,
    projectViewMode,
    activeSection,
    isCommandPaletteOpen,
    isResumeModalOpen,
  ]);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 32);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Shared handheld Spatial Scene sensor fusion (RelativeOrientationSensor -> deviceorientation -> devicemotion gravity)
  const startHandheldSpatialSensors = useCallback(() => {
    const gyroStateObj = gyroRef.current;
    let activeSource: "none" | "generic" | "orientation" | "motion" = "none";

    const updateSpatialTilt = (rollDeg: number, pitchDeg: number) => {
      if (gyroBaselinePitchRef.current === null) {
        gyroBaselinePitchRef.current = pitchDeg;
      }
      const relPitch = pitchDeg - gyroBaselinePitchRef.current;
      // Responsive iOS Spatial Scene curve (sensitive to gentle wrist tilt, silky soft at extremes)
      gyroStateObj.targetX = Math.tanh(rollDeg / 18);
      gyroStateObj.targetY = Math.tanh(relPitch / 18);
      gyroStateObj.active = true;
    };

    // 1. Modern W3C Generic Sensor API (60Hz hardware-fused quaternion on Android Chrome & Samsung Internet)
    let genericSensor: {
      quaternion?: number[];
      start: () => void;
      stop: () => void;
      addEventListener: (type: string, cb: () => void) => void;
    } | null = null;

    const GenericSensorCtor = (
      window as unknown as {
        RelativeOrientationSensor?: new (opts: {
          frequency: number;
          referenceFrame: string;
        }) => {
          quaternion?: number[];
          start: () => void;
          stop: () => void;
          addEventListener: (type: string, cb: () => void) => void;
        };
      }
    ).RelativeOrientationSensor;

    if (typeof GenericSensorCtor === "function") {
      try {
        genericSensor = new GenericSensorCtor({
          frequency: 60,
          referenceFrame: "screen",
        });
        genericSensor.addEventListener("reading", () => {
          const q = genericSensor?.quaternion;
          if (!q || q.length < 4) return;
          const [qx, qy, qz, qw] = q;
          // Project Earth-up vector (0,0,1) into screen coordinates (gimbal-lock-free)
          const ux = 2 * (qx * qz - qw * qy);
          const uy = 2 * (qy * qz + qw * qx);
          const uz = 1 - 2 * (qx * qx + qy * qy);
          const rollDeg =
            (Math.atan2(-ux, Math.hypot(uy, uz)) * 180) / Math.PI;
          const pitchDeg = (Math.atan2(uy, uz) * 180) / Math.PI;

          if (activeSource === "none" || activeSource === "generic") {
            activeSource = "generic";
            updateSpatialTilt(rollDeg, pitchDeg);
          }
        });
        genericSensor.addEventListener("error", () => {
          genericSensor = null;
        });
        genericSensor.start();
      } catch {
        genericSensor = null;
      }
    }

    // 2. Standard DeviceOrientation (iOS Safari, Firefox, Android fallback)
    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (activeSource === "generic") return;
      if (e.beta === null || e.gamma === null) return;
      if (e.beta === 0 && e.gamma === 0 && activeSource === "none") return;

      const angle = window.screen?.orientation?.angle ?? 0;
      let rollDeg = e.gamma;
      let pitchDeg = e.beta;
      if (angle === 90) {
        rollDeg = e.beta;
        pitchDeg = -e.gamma;
      } else if (angle === -90 || angle === 270) {
        rollDeg = -e.beta;
        pitchDeg = e.gamma;
      }

      activeSource = "orientation";
      updateSpatialTilt(rollDeg, pitchDeg);
    };

    // 3. Gimbal-lock-free gravity vector fallback (devicemotion accelerationIncludingGravity)
    const handleMotion = (e: DeviceMotionEvent) => {
      if (activeSource === "generic" || activeSource === "orientation") return;
      const g = e.accelerationIncludingGravity;
      if (!g || g.x === null || g.y === null || g.z === null) return;
      if (g.x === 0 && g.y === 0 && g.z === 0) return;

      const angle = window.screen?.orientation?.angle ?? 0;
      let gx = g.x;
      let gy = g.y;
      const gz = g.z;
      if (angle === 90) {
        gx = -g.y;
        gy = g.x;
      } else if (angle === -90 || angle === 270) {
        gx = g.y;
        gy = -g.x;
      }

      const rollDeg =
        (Math.atan2(-gx, Math.hypot(gy, gz)) * 180) / Math.PI;
      const pitchDeg = (Math.atan2(gy, gz) * 180) / Math.PI;

      activeSource = "motion";
      updateSpatialTilt(rollDeg, pitchDeg);
    };

    window.addEventListener("deviceorientation", handleOrientation, {
      passive: true,
    });
    window.addEventListener("devicemotion", handleMotion, { passive: true });

    return () => {
      if (genericSensor) {
        try {
          genericSensor.stop();
        } catch {
          // ignore stop error
        }
      }
      window.removeEventListener("deviceorientation", handleOrientation);
      window.removeEventListener("devicemotion", handleMotion);
      gyroStateObj.active = false;
    };
  }, []);

  // Mobile/handheld-only Spatial Scene auto-start (zero effect on desktop >= 1024px)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.innerWidth >= 1024) return;

    // ALWAYS start sensors immediately (default ON on Android/Samsung/Chrome)
    const stopSensors = startHandheldSpatialSensors();

    const DeviceOrientationWithPerm =
      typeof DeviceOrientationEvent !== "undefined"
        ? (DeviceOrientationEvent as unknown as {
            requestPermission?: () => Promise<"granted" | "denied">;
          })
        : null;

    // Only show one-tap iOS permission pill if requestPermission exists AND no sensor reading arrived
    // (iOS Safari blocks events until tapped; Chrome/Android stream automatically without needing a tap)
    let permCheckTimer: ReturnType<typeof setTimeout> | null = null;
    if (
      DeviceOrientationWithPerm &&
      typeof DeviceOrientationWithPerm.requestPermission === "function"
    ) {
      const isIosDevice =
        /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      if (isIosDevice) {
        permCheckTimer = setTimeout(() => {
          if (!gyroRef.current.active) {
            setNeedsIosMotionPerm(true);
          }
        }, 650);
      }
    }

    return () => {
      if (permCheckTimer) clearTimeout(permCheckTimer);
      stopSensors();
      iosSensorCleanupRef.current?.();
      iosSensorCleanupRef.current = null;
    };
  }, [startHandheldSpatialSensors]);

  const handleEnableIosSpatial = useCallback(async () => {
    const DeviceOrientationWithPerm =
      typeof DeviceOrientationEvent !== "undefined"
        ? (DeviceOrientationEvent as unknown as {
            requestPermission?: () => Promise<"granted" | "denied">;
          })
        : null;

    const DeviceMotionWithPerm =
      typeof DeviceMotionEvent !== "undefined"
        ? (DeviceMotionEvent as unknown as {
            requestPermission?: () => Promise<"granted" | "denied">;
          })
        : null;

    try {
      let granted = false;
      if (
        DeviceOrientationWithPerm &&
        typeof DeviceOrientationWithPerm.requestPermission === "function"
      ) {
        const res = await DeviceOrientationWithPerm.requestPermission();
        if (res === "granted") granted = true;
      }
      if (
        DeviceMotionWithPerm &&
        typeof DeviceMotionWithPerm.requestPermission === "function"
      ) {
        try {
          const res = await DeviceMotionWithPerm.requestPermission();
          if (res === "granted") granted = true;
        } catch {
          // orientation permission alone is sufficient
        }
      }

      if (granted) {
        gyroBaselinePitchRef.current = null;
        iosSensorCleanupRef.current?.();
        iosSensorCleanupRef.current = startHandheldSpatialSensors();
      }
    } catch {
      // ignore denied permission
    } finally {
      setNeedsIosMotionPerm(false);
    }
  }, [startHandheldSpatialSensors]);

  // Deterministic scroll-position section spy (immune to fast scrolling / Lenis jumps)
  useEffect(() => {
    let rafId = 0;

    const computeActiveSection = () => {
      rafId = 0;
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("section[id]")
      );
      if (sections.length === 0) return;

      const focusY = window.innerHeight * 0.42;
      let chosen = sections[0].id;
      let bestDist = Infinity;

      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= focusY && rect.bottom >= focusY) {
          chosen = sec.id;
          bestDist = 0;
          break;
        }
        const center = rect.top + rect.height * 0.5;
        const dist = Math.abs(center - focusY);
        if (dist < bestDist) {
          bestDist = dist;
          chosen = sec.id;
        }
      }

      setActiveSection((prev) => (prev === chosen ? prev : chosen));
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(computeActiveSection);
      }
    };

    computeActiveSection();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  // Drag-to-spin handlers shared by Hero, About, and Experience 3D viewports
  const onStagePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      dragSpinRef.current.dragging = true;
      lastDragPtrRef.current = { x: e.clientX, y: e.clientY };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    []
  );

  const onStagePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!dragSpinRef.current.dragging) return;
      const dx = e.clientX - lastDragPtrRef.current.x;
      const dy = e.clientY - lastDragPtrRef.current.y;
      dragSpinRef.current.rotY += dx * 0.008;
      dragSpinRef.current.rotX += dy * 0.008;
      dragSpinRef.current.velY = dx * 0.003;
      dragSpinRef.current.velX = dy * 0.003;
      lastDragPtrRef.current = { x: e.clientX, y: e.clientY };
    },
    []
  );

  const onStagePointerUp = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      dragSpinRef.current.dragging = false;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore if not captured
      }
    },
    []
  );

  const navItems = [
    "About",
    "Experience",
    "Projects",
    "Education",
    "Skills",
    "Contact",
  ];

  return (
    <div className="relative min-h-screen bg-[#050608] font-sans selection:bg-teal-400 selection:text-[#050608] text-[#f4f5f7] overflow-x-clip">
      <ScrollProgressBar />

      {/* LIVE 3D MILESTONE REBUILDING ENGINE + CRISP STEPPED BINARY RAIN */}
      <InteractiveLabCanvas
        enabled={fxEnabled}
        activeSection={activeSection}
        targetShape={targetShape}
        stageSide={stageSide}
        stageAnchors={stageAnchors}
        dragSpinRef={dragSpinRef}
        gyroRef={gyroRef}
      />

      {/* MINIMAL 3D MODE TOGGLE (DESKTOP) */}
      <LabHud
        fxEnabled={fxEnabled}
        onToggleFx={() => setFxEnabled((prev) => !prev)}
      />

      {/* iOS-ONLY ONE-TAP SPATIAL 3D PERMISSION PILL (disappears once enabled; hidden on Android & desktop) */}
      {fxEnabled && needsIosMotionPerm && (
        <div className="fixed bottom-4 right-4 z-40 lg:hidden">
          <button
            type="button"
            onClick={handleEnableIosSpatial}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#080a0f]/92 border border-teal-400/40 rounded-full font-mono text-[10px] text-[#f4f5f7] shadow-lg active:scale-95 transition-transform"
            title="Enable Spatial 3D gyroscope motion"
          >
            <Compass size={12} className="text-teal-400" />
            <span>Enable Spatial 3D</span>
          </button>
        </div>
      )}

      {/* MINIMAL EDITORIAL STICKY HEADER (Single Unified Cmd+K Command Palette) */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
          scrolled
            ? "bg-[#050608]/90 backdrop-blur-md border-b border-white/[0.08] py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 md:px-10">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("hero");
            }}
            className="font-display text-base font-bold text-[#f4f5f7] tracking-tight hover:text-teal-300 transition-colors flex items-center gap-1.5"
          >
            <span className="font-mono text-teal-400 text-xs">&lt;</span>
            <span>{resumeData.initials}</span>
            <span className="font-mono text-teal-400 text-xs">/&gt;</span>
          </a>

          <nav className="hidden md:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => {
                const id = item.toLowerCase();
                const isActive = activeSection === id;
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(id)}
                      className={`relative px-3.5 py-1.5 text-xs font-mono transition-colors cursor-pointer ${
                        isActive
                          ? "text-[#f4f5f7]"
                          : "text-[#8b92a1] hover:text-white"
                      }`}
                    >
                      <span>{item}</span>
                      {isActive && (
                        <motion.span
                          layoutId="editorial-nav-underline"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute left-3.5 right-3.5 bottom-0 h-[1.5px] bg-teal-400"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsCommandPaletteOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 bg-[#080a0f] border border-white/[0.1] hover:border-teal-400/50 text-xs font-mono text-[#d6dce6] hover:text-white transition-colors cursor-pointer"
              title="Open Command Palette (Ctrl+K or Cmd+K)"
            >
              <Search size={12} className="text-teal-400" />
              <span>Search</span>
              <kbd className="text-[10px] text-[#8b92a1]">⌘K</kbd>
            </button>

            <button
              type="button"
              onClick={() => handleOpenResumeModal("header_nav")}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#f4f5f7] text-[#050608] hover:bg-teal-300 text-xs font-mono font-semibold transition-colors cursor-pointer"
              title="Preview & Download Official Resume PDF"
            >
              <FileText size={13} />
              <span>Resume</span>
            </button>

            <button
              type="button"
              className="md:hidden text-[#f4f5f7] p-2 bg-[#080a0f] border border-white/[0.1] cursor-pointer"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18 }}
              className="absolute top-full left-0 w-full bg-[#080a0f] border-b border-white/[0.1] p-5 md:hidden shadow-2xl"
            >
              <ul className="grid grid-cols-2 gap-2 mb-4">
                {navItems.map((item) => {
                  const id = item.toLowerCase();
                  return (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(id)}
                        className={`w-full py-2.5 text-xs font-mono transition-colors border ${
                          activeSection === id
                            ? "text-[#050608] bg-[#f4f5f7] border-[#f4f5f7] font-semibold"
                            : "text-[#d6dce6] bg-[#050608] border-white/[0.09]"
                        }`}
                      >
                        {item}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="pt-3 border-t border-white/[0.09] flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsResumeModalOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#f4f5f7] text-[#050608] font-mono font-semibold text-xs"
                >
                  <FileText size={14} />
                  <span>View Resume PDF</span>
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsCommandPaletteOpen(true);
                    }}
                    className="flex items-center justify-center gap-1.5 py-2.5 bg-[#050608] border border-white/[0.1] text-[#d6dce6] font-mono text-xs"
                  >
                    <Search size={13} className="text-teal-400" />
                    <span>Search</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFxEnabled((p) => !p)}
                    className="flex items-center justify-center gap-1.5 py-2.5 bg-[#050608] border border-white/[0.1] text-teal-300 font-mono text-xs"
                  >
                    <Sparkles size={13} />
                    <span>3D: {fxEnabled ? "ON" : "LITE"}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 md:px-10">
        {/* ==============================================================
            HERO: OPEN MONOCHROME EDITORIAL + DRAG-TO-SPIN 3D HYPER LATTICE
        ============================================================== */}
        <section
          id="hero"
          className="min-h-screen flex items-center pt-24 pb-14 lg:pt-28 lg:pb-16 relative"
        >
          {/* Soft seamless mobile-only radial backdrop behind Hero text (zero boxes; desktop untouched) */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute inset-x-0 top-16 bottom-8 -z-10 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 92% 62% at 50% 47%, rgba(5, 6, 8, 0.78) 0%, rgba(5, 6, 8, 0.36) 62%, transparent 100%)",
            }}
          />

          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="min-w-0 lg:col-span-7 flex flex-col items-start"
            >
              <div className="inline-flex items-center gap-2.5 pb-3 mb-7 border-b border-white/[0.12] text-xs font-mono text-[#8b92a1]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400" />
                </span>
                <span className="text-[#f4f5f7]">
                  MS in Computer Science @ UIC
                </span>
                <span className="text-white/25">/</span>
                <span className="text-teal-300">4.0 GPA</span>
                <span className="hidden sm:inline text-white/25">/</span>
                <span className="hidden sm:inline-flex items-center gap-1">
                  <MapPin size={11} className="text-teal-400" />
                  Austin, TX
                </span>
              </div>

              <p className="font-mono text-xs text-teal-400 tracking-[0.22em] uppercase mb-3">
                Hi, my name is
              </p>

              <h1 className="font-display text-[2.45rem] sm:text-6xl lg:text-[5rem] font-bold tracking-[-0.04em] text-[#f4f5f7] mb-3 leading-[0.98]">
                Abhineet Menon
              </h1>

              <h2 className="font-display text-xl sm:text-3xl lg:text-[2.1rem] font-medium text-[#a3acb9] lg:text-[#8b92a1] mb-6 lg:mb-7 tracking-[-0.025em]">
                <DecodeText
                  text="Software, Data & AI Engineer."
                  durationMs={420}
                  triggerOnHover
                />
              </h2>

              <p className="text-[15.5px] sm:text-base text-[#edf1f7] lg:text-[#d6dce6] mb-8 lg:mb-9 max-w-[58ch] leading-[1.78]">
                MS in Computer Science graduate from UIC (4.0 GPA) with 2+ years
                of enterprise data engineering experience at LTIMindtree.
                Currently building real-time multimodal AI memory and evaluation
                pipelines at BalanX Bio alongside distributed scraping,
                scheduling, and backend systems at Shop SCOUT.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-10 lg:mb-12">
                <button
                  type="button"
                  onClick={() => scrollToSection("projects")}
                  className="px-6 py-3 bg-[#f4f5f7] text-[#050608] font-semibold text-sm hover:bg-teal-300 transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Explore Projects</span>
                  <ArrowRight size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenResumeModal("hero_cta")}
                  className="px-5 py-3 bg-[#080a0f]/95 border border-white/[0.18] lg:bg-[#080a0f] lg:border-white/[0.15] text-[#f4f5f7] font-medium text-sm hover:border-teal-400/60 hover:text-teal-300 transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  <FileText size={15} className="text-teal-400" />
                  <span>View Resume</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("contact")}
                  className="px-5 py-3 bg-[#050608]/80 lg:bg-transparent border border-white/[0.14] lg:border-white/[0.1] text-[#e4e9f2] lg:text-[#d6dce6] font-medium text-sm hover:border-white/30 hover:text-white transition-colors cursor-pointer"
                >
                  Get In Touch
                </button>
                <button
                  type="button"
                  onClick={copyEmailToClipboard}
                  className="px-4 py-3 text-[#a3acb9] lg:text-[#8b92a1] font-mono text-xs hover:text-teal-300 transition-colors cursor-pointer inline-flex items-center gap-2"
                  title="Copy menonabhineet@gmail.com"
                >
                  {copiedEmail ? (
                    <Check size={14} className="text-teal-400" />
                  ) : (
                    <Copy size={14} />
                  )}
                  <span>{copiedEmail ? "Email Copied!" : "Copy Email"}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-5 border-t border-white/[0.1] lg:border-white/[0.09] w-full font-mono text-[11px] text-[#9aa3b2] lg:text-[#8b92a1]">
                <span className="text-teal-400 uppercase tracking-[0.14em]">
                  Core Focus
                </span>
                {[
                  "AI Memory & RAG Systems",
                  "Distributed Backend & AWS",
                  "Data Pipelines & SQL",
                  "Next.js & TypeScript",
                ].map((item, i) => (
                  <span key={item} className="inline-flex items-center gap-4">
                    <span className="text-[#e4e9f2] lg:text-[#d6dce6]">{item}</span>
                    {i < 3 && <span className="text-white/20">/</span>}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Right Interactive Drag-to-Spin 3D Hyper Lattice Viewport */}
            <div
              onPointerDown={onStagePointerDown}
              onPointerMove={onStagePointerMove}
              onPointerUp={onStagePointerUp}
              onPointerCancel={onStagePointerUp}
              className="hidden lg:flex lg:col-span-5 flex-col justify-between h-[480px] py-2 select-none cursor-grab active:cursor-grabbing"
              title="Drag to spin 3D Hyper Lattice"
            >
              <div className="flex items-center justify-end font-mono text-[10px] uppercase tracking-[0.2em] text-[#8b92a1]">
                <span className="text-teal-400 mr-2">00</span>
                <span>HYPER LATTICE / 2,197 NODES</span>
              </div>
              <div ref={heroStageRef} className="flex-1 w-full my-3" />
              <div className="flex items-center justify-end">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#080a0f]/80 border border-white/[0.1] font-mono text-[10px] text-[#d6dce6] uppercase tracking-[0.14em]">
                  <Move size={11} className="text-teal-400" />
                  <span>Drag to spin | Click to pulse</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ==============================================================
            01. ABOUT: OPEN EDITORIAL BIO + LIVE 3D DOUBLE HELIX RIGHT STAGE
        ============================================================== */}
        <section id="about" className="py-20 sm:py-28">
          <SectionHeader
            index="01"
            label="PROFILE"
            titlePrefix="About"
            titleAccent="Me"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="min-w-0 lg:col-span-7 bg-[#050608]/80 p-4 sm:p-5 lg:p-0 lg:bg-transparent flex flex-col justify-between space-y-7 lg:space-y-8">
              <p className="text-[15px] sm:text-[17px] text-[#e6ebf3] lg:text-[#e2e7f0] leading-[1.8]">
                {resumeData.about}
              </p>

              {/* Hairline 3-Column Metrics */}
              <div className="grid grid-cols-3 border-y border-white/[0.09] divide-x divide-white/[0.09]">
                {[
                  { value: "4.0 / 4.0", label: "MS CS GPA @ UIC" },
                  { value: "2+ Years", label: "Industry Exp" },
                  {
                    value: `${resumeData.projects.length}`,
                    label: "Featured Projects",
                  },
                ].map((stat) => (
                  <div key={stat.label} className="py-4 sm:py-5 px-2.5 sm:px-5 first:pl-0">
                    <p className="font-display font-bold text-lg sm:text-3xl text-[#f4f5f7] tracking-tight">
                      {stat.value}
                    </p>
                    <p className="font-mono text-[10px] sm:text-[11px] text-[#8b92a1] mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Core Technologies */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8b92a1] mb-3.5">
                  Core technologies and frameworks I engineer with daily
                </p>
                <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2.5 font-mono text-xs text-[#d6dce6]">
                  {[
                    "Python & asyncio",
                    "C# / .NET & T-SQL",
                    "AWS (S3, SQS, Lambda)",
                    "LLMs, RAG & Claude",
                    "Snowflake & DynamoDB",
                    "Next.js & TypeScript",
                  ].map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2 pt-2 border-t border-white/[0.07]"
                    >
                      <span className="text-teal-400">▹</span>
                      <span className="truncate">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Open 3D Double-Helix Stage */}
            <div
              onPointerDown={onStagePointerDown}
              onPointerMove={onStagePointerMove}
              onPointerUp={onStagePointerUp}
              onPointerCancel={onStagePointerUp}
              className="hidden lg:flex lg:col-span-5 flex-col justify-between min-h-[380px] py-2 select-none cursor-grab active:cursor-grabbing"
              title="Drag to spin 3D Double Helix"
            >
              <div className="flex items-center justify-between border-t border-white/[0.1] pt-3 font-mono text-[10px] uppercase tracking-[0.2em]">
                <span className="text-teal-400">PROFILE / HELIX</span>
                <span className="text-[#8b92a1]">Austin, TX</span>
              </div>
              <div ref={aboutStageRef} className="flex-1 w-full my-3" />
              <div className="border-b border-white/[0.1] pb-3 flex items-end justify-between font-mono text-[10px] text-[#8b92a1]">
                <span>DOUBLE-HELIX NEURAL COLUMN</span>
                <span className="inline-flex items-center gap-1 text-teal-400">
                  <Move size={10} />
                  <span>Drag</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ==============================================================
            02. OPEN SPLIT EXPERIENCE + LIVE 3D COMPANY SCULPTURE MORPHING
        ============================================================== */}
        <LabExperienceSection
          work={resumeData.work}
          selectedCompany={selectedCompany}
          onSelectCompany={setSelectedCompany}
          stageRef={experienceStageRef}
          onStagePointerDown={onStagePointerDown}
          onStagePointerMove={onStagePointerMove}
          onStagePointerUp={onStagePointerUp}
        />

        {/* ==============================================================
            03. STUDIO EDITORIAL PROJECTS INDEX + 3D TILT PREVIEW STAGE
        ============================================================== */}
        <LabProjectsSection
          allProjects={resumeData.projects}
          filteredProjects={filteredProjects}
          categories={PROJECT_CATEGORIES}
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategorySelect}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedSkillFilter={selectedSkillFilter}
          onClearSkillFilter={() => setSelectedSkillFilter(null)}
          onSkillClick={handleSkillClick}
          matchingWorkForSkill={matchingWorkForSkill}
          onJumpToExperience={() => {
            setSelectedSkillFilter(null);
            scrollToSection("experience");
          }}
          projectViewMode={projectViewMode}
          onChangeViewMode={setProjectViewMode}
          currentProjectIndex={currentProjectIndex}
          onChangeProjectIndex={setCurrentProjectIndex}
          onNextProject={nextProject}
          onPrevProject={prevProject}
        />

        {/* ==============================================================
            04. OPEN SWISS-EDITORIAL EDUCATION ROWS (ZERO CARD BOXES)
        ============================================================== */}
        <section id="education" className="py-20 sm:py-28">
          <SectionHeader
            index="04"
            label="ACADEMICS"
            titlePrefix="Academic"
            titleAccent="Credentials"
          />

          <div className="divide-y divide-white/[0.09] border-y border-white/[0.09] bg-[#050608]/80 px-3 sm:px-4 lg:px-0 lg:bg-transparent">
            {resumeData.education.map((edu, idx) => {
              const parts = edu.description.split(" | ");
              const gpaSegment = parts[0] || "";
              const restSegment = parts.slice(1).join(" | ");
              const isCourseList = restSegment.startsWith("Coursework:");
              const courses = isCourseList
                ? restSegment
                    .replace("Coursework:", "")
                    .split(",")
                    .map((c) => c.trim())
                    .filter(Boolean)
                : [];
              const gpaValue = gpaSegment.replace("GPA:", "").trim();

              return (
                <div
                  key={edu.school}
                  className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
                >
                  {/* Left Giant Editorial GPA Numeral */}
                  <div className="lg:col-span-3">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-teal-400 block mb-2">
                      DEG_0{idx + 1} / {edu.start} - {edu.end}
                    </span>
                    {gpaValue && (
                      <div>
                        <span className="font-display text-4xl sm:text-5xl font-bold text-[#f4f5f7] tracking-[-0.04em] leading-none">
                          {gpaValue}
                        </span>
                        <span className="font-mono text-[11px] text-[#8b92a1] block mt-1.5 uppercase tracking-[0.14em]">
                          Cumulative GPA
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Right Degree + Institution + Coursework */}
                  <div className="min-w-0 lg:col-span-9">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#f4f5f7] leading-snug">
                      {edu.school}
                    </h3>
                    <p className="font-mono text-xs sm:text-sm text-teal-400 mt-1 mb-5">
                      {edu.degree}
                    </p>

                    {isCourseList ? (
                      <div>
                        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8b92a1] mb-3">
                          Coursework
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {courses.map((course) => (
                            <span
                              key={course}
                              className="font-mono text-[11px] text-[#d6dce6] border border-white/[0.09] px-2.5 py-1"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <p className="text-[15px] text-[#d6dce6] leading-[1.75] max-w-3xl">
                        {restSegment || edu.description}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ==============================================================
            05. FLOATING 3D SKILL CONSTELLATION + HAIRLINE EVIDENCE PANEL
        ============================================================== */}
        <SkillConstellation3D
          selectedSkillFilter={selectedSkillFilter}
          onSkillClick={handleSkillClick}
        />

        {/* ==============================================================
            06. ARCHITECTURAL MONOCHROME CONTACT SECTION
        ============================================================== */}
        <section
          id="contact"
          className="py-24 sm:py-32 text-center max-w-3xl mx-auto"
        >
          <div className="border-t border-white/[0.12] pt-12 bg-[#050608]/80 lg:bg-[#050608]/85 px-4 sm:px-8 pb-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-teal-400 mb-4">
              06 / Establish Connection
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f4f5f7] tracking-[-0.04em] mb-5">
              <DecodeText text="Get In Touch" triggerOnHover />
            </h2>
            <p className="text-[15.5px] text-[#d6dce6] mb-9 leading-[1.75] max-w-xl mx-auto">
              Whether you have an opportunity in Software, Backend, Data, or AI
              Engineering, or want to discuss distributed systems and applied
              AI, my inbox is always open.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2.5 mb-6">
              <button
                type="button"
                onClick={copyEmailToClipboard}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/[0.12] hover:border-teal-400/60 text-xs font-mono text-[#d6dce6] hover:text-white transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <Check size={14} className="text-teal-400" />
                ) : (
                  <Copy size={14} className="text-teal-400" />
                )}
                <span>
                  {copiedEmail ? "Email Copied!" : resumeData.contact.email}
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleOpenResumeModal("contact_section")}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/[0.12] hover:border-teal-400/60 text-xs font-mono text-[#d6dce6] hover:text-white transition-colors cursor-pointer"
              >
                <FileText size={14} className="text-teal-400" />
                <span>Resume PDF</span>
              </button>
              <a
                href="https://linkedin.com/in/menonabhineet"
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  trackEvent("social_click", { platform: "LinkedIn" })
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/[0.12] hover:border-teal-400/60 text-xs font-mono text-[#d6dce6] hover:text-white transition-colors"
              >
                <Linkedin size={14} className="text-teal-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://github.com/menonabhineet"
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  trackEvent("social_click", { platform: "GitHub" })
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/[0.12] hover:border-teal-400/60 text-xs font-mono text-[#d6dce6] hover:text-white transition-colors"
              >
                <Github size={14} className="text-teal-400" />
                <span>GitHub</span>
              </a>
            </div>

            <ContactForm />
          </div>
        </section>

        {/* FOOTER */}
        <footer className="pb-20 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8b92a1] font-mono">
          <a
            href="https://github.com/menonabhineet/portfolio"
            target="_blank"
            rel="noreferrer"
            className="hover:text-teal-300 transition-colors"
          >
            Designed &amp; Engineered by {resumeData.name}
          </a>
          <div className="opacity-90 hover:opacity-100 transition-opacity">
            <ViewCounter />
          </div>
        </footer>
      </main>

      {/* IN-APP RESUME PDF MODAL */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
        resumeUrl={resumeData.resumeUrl || "./Abhineet_Menon_Resume.pdf"}
      />

      {/* SINGLE UNIFIED COMMAND PALETTE (Ctrl+K / Cmd+K) */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onOpenResume={() => handleOpenResumeModal("command_palette")}
        onSelectProject={handleSelectProjectFromPalette}
        fxEnabled={fxEnabled}
        onToggleFx={() => setFxEnabled((prev) => !prev)}
        onScrollTo={scrollToSection}
      />
    </div>
  );
}

export default function Page() {
  return (
    <SmoothScrollProvider>
      <InteractiveLabShell />
    </SmoothScrollProvider>
  );
}

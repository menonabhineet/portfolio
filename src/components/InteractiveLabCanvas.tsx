"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export type MilestoneShape =
  | "lattice"     // Hero: Dense 3D Hyper Lattice Tensor Cube
  | "helix"       // About: Architectural Double-Helix Neural Column
  | "brain"       // BalanX Bio: Synaptic Affective Memory Sphere
  | "pipeline"    // Shop SCOUT: Dual-Lane Parallel Data Streams
  | "snowflake"   // LTIMindtree: Crystalline Hexagonal Snowflake Prism
  | "shield"      // Abner Security: Geometric Hex Shield Matrix
  | "pillars"     // Innovatiive Creators: Stepped Analytics Bar Array
  | "ring"        // Projects: Wide Tilted 3D Orbital Showcase Ring
  | "dome"        // Education & Skills: Geodesic Architectural Dome
  | "torus";      // Contact: Luminous Signal Convergence Torus

export interface DragSpinState {
  rotX: number;
  rotY: number;
  velX: number;
  velY: number;
  dragging: boolean;
}

export interface GyroTiltState {
  targetX: number;
  targetY: number;
  active: boolean;
}

export interface StageAnchorMap {
  hero: React.RefObject<HTMLDivElement | null>;
  about: React.RefObject<HTMLDivElement | null>;
  experience: React.RefObject<HTMLDivElement | null>;
}

interface InteractiveLabCanvasProps {
  enabled: boolean;
  activeSection: string;
  targetShape: MilestoneShape;
  stageSide: "right" | "left" | "center";
  stageAnchors?: StageAnchorMap;
  dragSpinRef: React.MutableRefObject<DragSpinState>;
  gyroRef?: React.MutableRefObject<GyroTiltState>;
  onFpsSample?: (fps: number) => void;
}

interface BinaryColumn {
  head: number;
  length: number;
  stepMs: number;
  lastStep: number;
  chars: Uint8Array;
  depth: 0 | 1 | 2;
  active: boolean;
  waitMs: number;
}

interface ShockRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

// Pre-rendered Crisp Monochrome + Teal Binary Sprite Atlas (<0.6ms/frame)
function createBinarySpriteAtlas(dpr: number) {
  const cellCss = 20;
  const cellPx = Math.round(cellCss * dpr);
  const tiers = [
    "#f0fdfa", // 0: stark ice-white head
    "#5eead4", // 1: bright electric teal highlight
    "#2dd4bf", // 2: crisp mid teal
    "#14b8a6", // 3: subtle emerald-teal
    "#115e59", // 4: deep ambient tail
  ];

  const sheet = document.createElement("canvas");
  sheet.width = cellPx * 2;
  sheet.height = cellPx * tiers.length;
  const sctx = sheet.getContext("2d");
  if (sctx) {
    sctx.scale(dpr, dpr);
    sctx.textAlign = "center";
    sctx.textBaseline = "middle";
    sctx.font = '600 13.5px "JetBrains Mono", ui-monospace, monospace';

    tiers.forEach((color, row) => {
      sctx.fillStyle = color;
      if (row <= 1) {
        sctx.shadowColor = "rgba(45, 212, 191, 0.72)";
        sctx.shadowBlur = 5;
      } else {
        sctx.shadowBlur = 0;
      }
      const cy = row * cellCss + cellCss / 2;
      sctx.fillText("0", cellCss * 0.5, cy);
      sctx.fillText("1", cellCss * 1.5, cy);
    });
  }
  return { sheet, cellCss, cellPx };
}

// Procedural 3D Milestone Point-Cloud Generator (2,197 crisp nodes per recognizable artifact!)
function buildMilestoneTargets(count: number): Record<MilestoneShape, Float32Array> {
  const side = Math.round(Math.cbrt(count));
  const golden = Math.PI * (3 - Math.sqrt(5));

  const lattice = new Float32Array(count * 3);
  const helix = new Float32Array(count * 3);
  const brain = new Float32Array(count * 3);
  const pipeline = new Float32Array(count * 3);
  const snowflake = new Float32Array(count * 3);
  const shield = new Float32Array(count * 3);
  const pillars = new Float32Array(count * 3);
  const ring = new Float32Array(count * 3);
  const dome = new Float32Array(count * 3);
  const torus = new Float32Array(count * 3);

  const cubeSpan = 4.4;

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const t = i / count;

    // 1. HYPER LATTICE (13x13x13 Dense Architectural Cube)
    const gx = i % side;
    const gy = Math.floor(i / side) % side;
    const gz = Math.floor(i / (side * side)) % side;
    lattice[i3] = (gx / (side - 1) - 0.5) * cubeSpan;
    lattice[i3 + 1] = (gy / (side - 1) - 0.5) * cubeSpan;
    lattice[i3 + 2] = (gz / (side - 1) - 0.5) * cubeSpan;

    // 2. DOUBLE HELIX NEURAL COLUMN (About)
    const strand = i % 2 === 0 ? 1 : -1;
    const hAngle = t * Math.PI * 8.0 + (strand === 1 ? 0 : Math.PI);
    const isRung = i % 7 === 0;
    const rungLerp = ((i * 13) % 100) / 100 - 0.5;
    const hRadius = isRung ? rungLerp * 3.1 : 1.55 + (Math.random() - 0.5) * 0.2;
    helix[i3] = Math.cos(hAngle) * hRadius;
    helix[i3 + 1] = (t - 0.5) * 5.6;
    helix[i3 + 2] = Math.sin(hAngle) * hRadius;

    // 3. SYNAPTIC MEMORY BRAIN / BILATERAL SPHERE (BalanX Bio)
    const hemi = i % 2 === 0 ? 1 : -1;
    const bIdx = Math.floor(i / 2) / (count / 2);
    const by = 1 - bIdx * 2;
    const br = Math.sqrt(Math.max(0, 1 - by * by));
    const bTheta = golden * i;
    const cortexRipple =
      1.0 + 0.14 * Math.sin(bTheta * 5.0) * Math.cos(by * 6.0);
    brain[i3] = Math.abs(Math.cos(bTheta) * br) * 1.65 * hemi * cortexRipple + hemi * 0.35;
    brain[i3 + 1] = by * 1.95 * cortexRipple;
    brain[i3 + 2] = Math.sin(bTheta) * br * 2.25 * cortexRipple;

    // 4. DUAL-LANE PARALLEL DATA PIPELINES (Shop SCOUT)
    const lane = i % 2 === 0 ? 1 : -1;
    const pU = ((i * 0.6180339) % 1) * 2 - 1; // -1 to 1 along stream
    const pipeAngle = (i * 2.39996) % (Math.PI * 2);
    const pipeR = 0.62 + (Math.random() - 0.5) * 0.14;
    pipeline[i3] = pU * 3.3;
    pipeline[i3 + 1] = lane * 1.15 + Math.cos(pipeAngle) * pipeR + Math.sin(pU * 3.5) * 0.3;
    pipeline[i3 + 2] = Math.sin(pipeAngle) * pipeR;

    // 5. CRYSTALLINE HEXAGONAL SNOWFLAKE PRISM (LTIMindtree)
    const arm = i % 6;
    const armAngle = (arm * Math.PI) / 3;
    const armFrac = (Math.floor(i / 6) * 0.381966) % 1;
    const jitter = ((i * 17) % 100) / 100 - 0.5;
    if (i % 5 === 0) {
      // Inner hexagonal crystal ring
      const ringSeg = arm;
      const nextAngle = ((ringSeg + 1) * Math.PI) / 3;
      const ringR = i % 10 === 0 ? 0.95 : 1.7;
      const lerpT = armFrac;
      snowflake[i3] =
        (Math.cos(armAngle) * (1 - lerpT) + Math.cos(nextAngle) * lerpT) * ringR;
      snowflake[i3 + 1] =
        (Math.sin(armAngle) * (1 - lerpT) + Math.sin(nextAngle) * lerpT) * ringR;
      snowflake[i3 + 2] = jitter * 0.35;
    } else if (i % 5 === 1 || i % 5 === 2) {
      // Main crystalline spine along each of 6 arms
      const radialDist = armFrac * 2.55;
      snowflake[i3] = Math.cos(armAngle) * radialDist + jitter * 0.08;
      snowflake[i3 + 1] = Math.sin(armAngle) * radialDist + jitter * 0.08;
      snowflake[i3 + 2] = jitter * 0.42;
    } else {
      // Symmetrical chevron branches sprouting from mid/outer spine
      const sideSign = i % 2 === 0 ? 1 : -1;
      const anchorDist = i % 4 === 0 ? 1.25 : 1.85;
      const branchLen = armFrac * (i % 4 === 0 ? 0.72 : 0.56);
      const branchAngle = armAngle + sideSign * (Math.PI / 3);
      snowflake[i3] =
        Math.cos(armAngle) * anchorDist + Math.cos(branchAngle) * branchLen;
      snowflake[i3 + 1] =
        Math.sin(armAngle) * anchorDist + Math.sin(branchAngle) * branchLen;
      snowflake[i3 + 2] = jitter * 0.32;
    }

    // 6. HEXAGONAL SECURITY SHIELD (Abner Security)
    const sU = ((i % 47) / 46) * 2 - 1;
    const sV = (Math.floor(i / 47) / Math.ceil(count / 47)) * 2 - 1;
    const taper = 1.0 - Math.max(0, -sV) * 0.55;
    const sx = sU * 2.2 * taper;
    const sy = sV * 2.55;
    const sz = Math.cos(sU * 1.2) * 0.85 - Math.abs(sV) * 0.35;
    shield[i3] = sx;
    shield[i3 + 1] = sy;
    shield[i3 + 2] = sz;

    // 7. STEPPED ANALYTICS PILLARS (Innovatiive Creators)
    const barIdx = i % 6;
    const barHeights = [1.2, 1.8, 2.3, 2.8, 3.4, 4.1];
    const barH = barHeights[barIdx];
    const localY = Math.random() * barH - 2.0;
    pillars[i3] = (barIdx - 2.5) * 0.92 + (Math.random() - 0.5) * 0.45;
    pillars[i3 + 1] = localY;
    pillars[i3 + 2] = (Math.random() - 0.5) * 0.65;

    // 8. ORBITAL SHOWCASE RING (Projects)
    const rAngle = t * Math.PI * 2 * 4.0;
    const rRad = 3.15 + Math.sin(t * Math.PI * 16.0) * 0.35 + (Math.random() - 0.5) * 0.25;
    const rTilt = 0.45;
    const rx0 = Math.cos(rAngle) * rRad;
    const ry0 = (Math.random() - 0.5) * 0.9;
    const rz0 = Math.sin(rAngle) * rRad;
    ring[i3] = rx0;
    ring[i3 + 1] = ry0 * Math.cos(rTilt) - rz0 * Math.sin(rTilt);
    ring[i3 + 2] = ry0 * Math.sin(rTilt) + rz0 * Math.cos(rTilt);

    // 9. GEODESIC DOME / SPHERE (Education & Skills)
    const dy = 1 - t * 2;
    const dr = Math.sqrt(Math.max(0, 1 - dy * dy));
    const dTheta = golden * i;
    const dRad = 2.6;
    dome[i3] = Math.cos(dTheta) * dr * dRad;
    dome[i3 + 1] = dy * dRad;
    dome[i3 + 2] = Math.sin(dTheta) * dr * dRad;

    // 10. SIGNAL CONVERGENCE TORUS (Contact)
    const tPhi = t * Math.PI * 2.0 * 3.0;
    const tubeR = 2.15 + Math.cos(3.0 * tPhi) * 0.68;
    const tJit = (Math.random() - 0.5) * 0.16;
    torus[i3] = tubeR * Math.cos(2.0 * tPhi) + tJit;
    torus[i3 + 1] = tubeR * Math.sin(2.0 * tPhi) + tJit;
    torus[i3 + 2] = Math.sin(3.0 * tPhi) * 1.15 + tJit;
  }

  return {
    lattice,
    helix,
    brain,
    pipeline,
    snowflake,
    shield,
    pillars,
    ring,
    dome,
    torus,
  };
}

export const InteractiveLabCanvas: React.FC<InteractiveLabCanvasProps> = ({
  enabled,
  activeSection,
  targetShape,
  stageSide,
  stageAnchors,
  dragSpinRef,
  gyroRef,
  onFpsSample,
}) => {
  const webglMountRef = useRef<HTMLDivElement | null>(null);
  const rainCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const onFpsRef = useRef(onFpsSample);
  const activeSectionRef = useRef<string>(activeSection);
  const targetShapeRef = useRef<MilestoneShape>(targetShape);
  const stageSideRef = useRef<"right" | "left" | "center">(stageSide);
  const stageAnchorsRef = useRef<StageAnchorMap | undefined>(stageAnchors);

  useEffect(() => {
    onFpsRef.current = onFpsSample;
  }, [onFpsSample]);

  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  useEffect(() => {
    targetShapeRef.current = targetShape;
  }, [targetShape]);

  useEffect(() => {
    stageSideRef.current = stageSide;
  }, [stageSide]);

  useEffect(() => {
    stageAnchorsRef.current = stageAnchors;
  }, [stageAnchors]);

  useEffect(() => {
    if (!enabled) return;
    const webglContainer = webglMountRef.current;
    const rainCanvas = rainCanvasRef.current;
    if (!webglContainer || !rainCanvas) return;

    const rainCtx = rainCanvas.getContext("2d", { alpha: true });
    if (!rainCtx) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ------------------------------------------------------------------
    // LAYER 1: CRISP STEPPED BINARY RAIN (Sprite Blitted, Subtle Periphery)
    // ------------------------------------------------------------------
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const { sheet: glyphSheet, cellCss, cellPx } = createBinarySpriteAtlas(dpr);

    let viewW = window.innerWidth;
    let viewH = window.innerHeight;
    const colWidth = 24;
    const rowHeight = 20;
    let totalCols = Math.ceil(viewW / colWidth);
    let totalRows = Math.ceil(viewH / rowHeight) + 2;

    const sizeRainCanvas = () => {
      viewW = window.innerWidth;
      viewH = window.innerHeight;
      rainCanvas.width = Math.round(viewW * dpr);
      rainCanvas.height = Math.round(viewH * dpr);
      rainCanvas.style.width = `${viewW}px`;
      rainCanvas.style.height = `${viewH}px`;
      totalCols = Math.ceil(viewW / colWidth);
      totalRows = Math.ceil(viewH / rowHeight) + 2;
    };
    sizeRainCanvas();

    let columns: BinaryColumn[] = [];
    const ripples: ShockRipple[] = [];
    let scanY = -120;

    const createColumn = (initial: boolean): BinaryColumn => {
      const r = Math.random();
      const depth: 0 | 1 | 2 = r > 0.7 ? 0 : r > 0.34 ? 1 : 2;
      const baseStep = depth === 0 ? 74 : depth === 1 ? 104 : 140;
      const chars = new Uint8Array(totalRows + 32);
      for (let i = 0; i < chars.length; i++) {
        chars[i] = Math.random() > 0.5 ? 1 : 0;
      }
      const active = initial ? Math.random() > 0.28 : true;
      return {
        head: initial
          ? Math.floor(Math.random() * (totalRows + 12)) - 8
          : -Math.floor(Math.random() * 14) - 2,
        length: Math.floor(8 + Math.random() * 14),
        stepMs: baseStep + Math.random() * 38,
        lastStep: performance.now() - Math.random() * baseStep,
        chars,
        depth,
        active,
        waitMs: initial && !active ? Math.random() * 2600 : 0,
      };
    };

    const initColumns = () => {
      columns = [];
      for (let c = 0; c < totalCols; c++) {
        columns.push(createColumn(true));
      }
    };
    initColumns();

    // ------------------------------------------------------------------
    // LAYER 2: THREE.JS LIVE MILESTONE REBUILDING 3D SCULPTURE
    // ------------------------------------------------------------------
    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
        stencil: false,
      });
    } catch {
      renderer = null;
    }

    const cappedGlDpr = Math.min(window.devicePixelRatio || 1, 1.25);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, viewW / viewH, 0.1, 100);
    camera.position.set(0, 0, 11.4);

    if (renderer) {
      renderer.setPixelRatio(cappedGlDpr);
      renderer.setSize(viewW, viewH);
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.style.display = "block";
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      webglContainer.appendChild(renderer.domElement);
    }

    const isCompact = viewW < 768;
    const side = isCompact ? 11 : 13;
    const nodeCount = side * side * side; // 2,197 on desktop, 1,331 on mobile
    const targets = buildMilestoneTargets(nodeCount);

    const currentPos = new Float32Array(targets.lattice);
    const seeds = new Float32Array(nodeCount * 3);
    for (let i = 0; i < nodeCount; i++) {
      const i3 = i * 3;
      const gx = i % side;
      const gy = Math.floor(i / side) % side;
      const gz = Math.floor(i / (side * side)) % side;
      const isOuter =
        gx === 0 ||
        gx === side - 1 ||
        gy === 0 ||
        gy === side - 1 ||
        gz === 0 ||
        gz === side - 1;
      seeds[i3] = isOuter ? 1.38 : 0.92;
      seeds[i3 + 1] = i * 0.13;
      seeds[i3 + 2] = isOuter ? 1.0 : 0.35;
    }

    const posAttr = new THREE.BufferAttribute(currentPos, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage);

    const cloudGeo = new THREE.BufferGeometry();
    cloudGeo.setAttribute("position", posAttr);
    cloudGeo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 3));

    const cloudUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: cappedGlDpr },
      uMouse: { value: new THREE.Vector2(99, 99) },
      uClickPos: { value: new THREE.Vector2(99, 99) },
      uClickAge: { value: 10.0 },
      uOpacity: { value: 1.0 },
      uGyro: { value: new THREE.Vector2(0, 0) },
      uHolo: { value: 0.0 },
    };

    const cloudMat = new THREE.ShaderMaterial({
      uniforms: cloudUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        attribute vec3 aSeed;
        uniform float uTime;
        uniform float uPixelRatio;
        uniform vec2 uMouse;
        uniform vec2 uClickPos;
        uniform float uClickAge;
        uniform vec2 uGyro;
        uniform float uHolo;

        varying float vWeight;
        varying float vBoost;
        varying float vHoloBand;
        varying float vDepthCue;

        void main() {
          vec3 pos = position;
          float osc = sin(uTime * 1.4 + aSeed.y);
          pos += normalize(pos + vec3(0.0001)) * osc * 0.04;

          vec4 worldPos = modelMatrix * vec4(pos, 1.0);
          vec2 toMouse = worldPos.xy - uMouse * vec2(8.5, 5.2);
          float repel = smoothstep(3.1, 0.0, length(toMouse));
          worldPos.xy += normalize(toMouse + vec2(0.0001)) * repel * 0.78;
          worldPos.z += repel * 0.55;

          float clickDist = length(worldPos.xy - uClickPos * vec2(8.5, 5.2));
          float shock = exp(-pow(clickDist - uClickAge * 8.5, 2.0) * 1.4) * smoothstep(2.0, 0.0, uClickAge);
          worldPos.z += shock * 1.1;

          vec4 mvPos = viewMatrix * worldPos;
          gl_Position = projectionMatrix * mvPos;

          float depthCue = clamp((worldPos.z + 2.6) / 5.2, 0.0, 1.0);
          float mobileDepthBoost = mix(1.0, 0.78 + depthCue * 0.44, uHolo);
          float size = aSeed.x * (22.0 + repel * 14.0 + shock * 16.0) * uPixelRatio * mobileDepthBoost;
          gl_PointSize = clamp(size / max(2.0, -mvPos.z), 2.1, 11.0);

          vWeight = aSeed.z;
          vBoost = clamp(repel + shock, 0.0, 1.0);
          vHoloBand = (worldPos.x * uGyro.x + worldPos.y * uGyro.y) * 0.42 + worldPos.z * 0.22;
          vDepthCue = depthCue;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        uniform float uHolo;
        varying float vWeight;
        varying float vBoost;
        varying float vHoloBand;
        varying float vDepthCue;

        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;

          float core = smoothstep(0.5, 0.06, dist);
          float hot = smoothstep(0.24, 0.0, dist);

          // Refined Monochrome Ice-White + Single Surgical Electric Teal
          vec3 slateWhite = vec3(0.84, 0.88, 0.94);
          vec3 teal = vec3(0.18, 0.84, 0.76);
          vec3 pureWhite = vec3(0.98, 1.0, 1.0);

          vec3 col = mix(teal, slateWhite, vWeight * 0.62);
          col = mix(col, pureWhite, clamp(hot * 0.42 + vBoost * 0.82, 0.0, 1.0));

          // Mobile-only Spatial Scene depth shading & directional sheen (0.0 on desktop)
          if (uHolo > 0.001) {
            float lightCatch = pow(clamp(vHoloBand * 0.6 + 0.52, 0.0, 1.0), 2.1);
            vec3 nearIce = vec3(0.88, 0.99, 0.98);
            vec3 farTeal = vec3(0.10, 0.58, 0.56);
            vec3 depthCol = mix(farTeal, nearIce, vDepthCue);
            col = mix(col, depthCol, uHolo * 0.36);
            col = mix(col, pureWhite, uHolo * lightCatch * (0.28 + hot * 0.35));
          }

          float depthAlpha = mix(1.0, 0.55 + vDepthCue * 0.55, uHolo);
          float alpha = core * uOpacity * depthAlpha * (0.58 + vWeight * 0.36 + vBoost * 0.3);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    const sculptureGroup = new THREE.Group();
    const cloudPoints = new THREE.Points(cloudGeo, cloudMat);
    cloudPoints.frustumCulled = false;
    sculptureGroup.add(cloudPoints);

    // Structural Hyper-Lattice Wireframe Cage (Visible when in Hyper Lattice formation)
    const cubeSpan = 4.4;
    const half = cubeSpan * 0.5;
    const gridLines: number[] = [];
    for (let i = 0; i <= 4; i++) {
      const a = -half + (i / 4) * cubeSpan;
      for (let j = 0; j <= 4; j++) {
        const b = -half + (j / 4) * cubeSpan;
        if (!(i === 0 || i === 4 || j === 0 || j === 4 || i === 2 || j === 2)) continue;
        gridLines.push(-half, a, b, half, a, b);
        gridLines.push(a, -half, b, a, half, b);
        gridLines.push(a, b, -half, a, b, half);
      }
    }
    const latticeWireGeo = new THREE.BufferGeometry();
    latticeWireGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(gridLines, 3)
    );
    const latticeWireMat = new THREE.LineBasicMaterial({
      color: 0x2dd4bf,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
    });
    const latticeWire = new THREE.LineSegments(latticeWireGeo, latticeWireMat);
    latticeWire.frustumCulled = false;

    const outerBox = new THREE.BoxGeometry(cubeSpan * 1.16, cubeSpan * 1.16, cubeSpan * 1.16);
    const outerEdges = new THREE.EdgesGeometry(outerBox);
    const outerBoxMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
    });
    const outerFrame = new THREE.LineSegments(outerEdges, outerBoxMat);
    outerFrame.frustumCulled = false;

    const latticeCageGroup = new THREE.Group();
    latticeCageGroup.add(latticeWire, outerFrame);
    sculptureGroup.add(latticeCageGroup);
    scene.add(sculptureGroup);

    // ------------------------------------------------------------------
    // INTERACTION STATE
    // ------------------------------------------------------------------
    const mouse = {
      px: -1000,
      py: -1000,
      targetPx: -1000,
      targetPy: -1000,
      nx: 0,
      ny: 0,
      targetNx: 0,
      targetNy: 0,
      active: false,
    };
    let clickAge = 10.0;
    const baseFov = 46;
    const baseTanHalfFov = Math.tan((baseFov * Math.PI) / 360);
    let baseMobileH = viewH;
    let curGroupX = viewW >= 1024 ? 3.2 : 0;
    let curGroupY = viewW >= 1024 ? 0 : 0.35;
    let curGroupZ = viewW >= 1024 ? 0 : -0.6;
    let curScale = viewW >= 1024 ? 0.85 : 0.86;
    let curCageAlpha = 1;
    let curOpacity = viewW >= 1024 ? 1 : 0.78;
    let smoothGyroX = 0;
    let smoothGyroY = 0;
    let curHolo = 0;

    const handleMouseMove = (e: MouseEvent) => {
      // Ignore synthetic touch mousemove events on handhelds so scrolling stays seamless
      if (viewW < 1024) return;
      mouse.targetPx = e.clientX;
      mouse.targetPy = e.clientY;
      mouse.targetNx = (e.clientX / viewW) * 2 - 1;
      mouse.targetNy = -((e.clientY / viewH) * 2 - 1);
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.targetPx = -1000;
      mouse.targetPy = -1000;
      mouse.targetNx = 0;
      mouse.targetNy = 0;
      mouse.active = false;
    };

    const handleClick = (e: MouseEvent) => {
      if (viewW < 1024) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 12,
        maxRadius: 260,
        alpha: 0.85,
      });
      const cx = (e.clientX / viewW) * 2 - 1;
      const cy = -((e.clientY / viewH) * 2 - 1);
      cloudUniforms.uClickPos.value.set(cx, cy);
      clickAge = 0.0;
    };

    let prevViewW = viewW;
    let resizeTimer: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const widthChanged = Math.abs(window.innerWidth - prevViewW) > 10;
        prevViewW = window.innerWidth;
        sizeRainCanvas();
        if (widthChanged) {
          initColumns();
          baseMobileH = viewH;
        }
        if (renderer) {
          const glDpr = Math.min(window.devicePixelRatio || 1, 1.25);
          if (viewW < 1024 && !widthChanged && baseMobileH > 0) {
            // Compensate vertical FOV when mobile browser address bar hides/shows so 3D scale never jumps
            camera.fov =
              (Math.atan(baseTanHalfFov * (viewH / baseMobileH)) * 360) /
              Math.PI;
          } else {
            camera.fov = baseFov;
          }
          camera.aspect = viewW / viewH;
          camera.updateProjectionMatrix();
          renderer.setPixelRatio(glDpr);
          renderer.setSize(viewW, viewH);
          cloudUniforms.uPixelRatio.value = glDpr;
        }
      }, 120);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    window.addEventListener("click", handleClick, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();
    let elapsedTotal = 0;
    let fpsFrames = 0;
    let fpsLastReport = performance.now();
    const mouseRadius = 170;
    const mouseRadiusSq = mouseRadius * mouseRadius;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!prefersReducedMotion) {
        elapsedTotal += dt;
      }
      clickAge = Math.min(10.0, clickAge + dt);

      fpsFrames++;
      if (now - fpsLastReport >= 700) {
        const fps = Math.round((fpsFrames * 1000) / (now - fpsLastReport));
        onFpsRef.current?.(Math.min(165, Math.max(15, fps)));
        fpsFrames = 0;
        fpsLastReport = now;
      }

      const damp = 1 - Math.exp(-10 * dt);
      mouse.nx += (mouse.targetNx - mouse.nx) * damp;
      mouse.ny += (mouse.targetNy - mouse.ny) * damp;

      // Mobile-only critically smoothed spatial tilt (always 0 on desktop >= 1024px)
      const isDesktopNow = viewW >= 1024;
      const gyroActiveMobile = !isDesktopNow && Boolean(gyroRef?.current?.active);
      const gyroDamp = 1 - Math.exp(-9.5 * dt);
      const gTargetX = gyroActiveMobile ? gyroRef!.current.targetX : 0;
      const gTargetY = gyroActiveMobile ? gyroRef!.current.targetY : 0;
      smoothGyroX += (gTargetX - smoothGyroX) * gyroDamp;
      smoothGyroY += (gTargetY - smoothGyroY) * gyroDamp;
      curHolo += ((!isDesktopNow ? 1 : 0) - curHolo) * (1 - Math.exp(-5.0 * dt));
      if (mouse.active) {
        if (mouse.px < -500) {
          mouse.px = mouse.targetPx;
          mouse.py = mouse.targetPy;
        } else {
          mouse.px += (mouse.targetPx - mouse.px) * damp;
          mouse.py += (mouse.targetPy - mouse.py) * damp;
        }
      } else {
        mouse.px = -1000;
        mouse.py = -1000;
      }

      const spin = dragSpinRef.current;
      if (!spin.dragging) {
        spin.rotY += spin.velY;
        spin.rotX += spin.velX;
        spin.velY *= 0.93;
        spin.velX *= 0.93;
      }

      // --- A. RENDER CRISP STEPPED BINARY RAIN ---
      rainCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rainCtx.clearRect(0, 0, viewW, viewH);

      if (!prefersReducedMotion) {
        scanY += 98 * dt;
        if (scanY > viewH + 140) scanY = -120;
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rip = ripples[i];
        rip.radius += 330 * dt;
        rip.alpha = Math.max(0, 1 - rip.radius / rip.maxRadius);
        if (rip.alpha <= 0) ripples.splice(i, 1);
      }

      for (let c = 0; c < columns.length; c++) {
        const col = columns[c];
        if (!col.active) {
          col.waitMs -= dt * 1000;
          if (col.waitMs <= 0) columns[c] = createColumn(false);
          continue;
        }

        if (!prefersReducedMotion && now - col.lastStep >= col.stepMs) {
          col.head += 1;
          col.lastStep = now;
          if (Math.random() > 0.42) {
            const mutIdx = Math.max(
              0,
              col.head - Math.floor(Math.random() * col.length)
            );
            if (mutIdx < col.chars.length) {
              col.chars[mutIdx] = Math.random() > 0.5 ? 1 : 0;
            }
          }
          if (col.head - col.length > totalRows) {
            col.active = false;
            col.waitMs = 650 + Math.random() * 2400;
            continue;
          }
        }

        const startRow = Math.max(0, col.head - col.length);
        const endRow = Math.min(totalRows - 1, col.head);
        // On handhelds, split rain layers across the focal plane (+near / -deep) for true Spatial Scene depth
        const depthParallax = gyroActiveMobile
          ? col.depth === 0
            ? 34
            : col.depth === 1
            ? 14
            : -10
          : col.depth === 0
          ? 14
          : col.depth === 1
          ? 8
          : 3;
        const parallaxX = gyroActiveMobile ? smoothGyroX : mouse.nx;
        const parallaxY = gyroActiveMobile ? -smoothGyroY : mouse.ny;
        const baseX = c * colWidth + colWidth * 0.5 - parallaxX * depthParallax;
        const depthScale = col.depth === 0 ? 1.0 : col.depth === 1 ? 0.9 : 0.8;
        const drawSize = cellCss * depthScale;
        const halfDraw = drawSize * 0.5;
        const depthAlpha = col.depth === 0 ? 0.9 : col.depth === 1 ? 0.65 : 0.42;
        const inCenter = baseX > viewW * 0.14 && baseX < viewW * 0.86;
        const zoneDim = inCenter ? 0.46 : 1.0;

        for (let r = startRow; r <= endRow; r++) {
          const baseY =
            r * rowHeight + rowHeight * 0.5 - parallaxY * depthParallax * 0.55;
          let drawX = baseX;
          let drawY = baseY;
          let highlighted = false;

          if (mouse.px > -500) {
            const dx = baseX - mouse.px;
            const dy = baseY - mouse.py;
            const distSq = dx * dx + dy * dy;
            if (distSq < mouseRadiusSq) {
              highlighted = true;
              const dist = Math.sqrt(distSq);
              const force =
                Math.sin((1 - dist / mouseRadius) * (Math.PI * 0.5)) * 24;
              const inv = 1 / Math.max(1, dist);
              drawX += dx * inv * force;
              drawY += dy * inv * force;
            }
          }

          for (let k = 0; k < ripples.length; k++) {
            const rip = ripples[k];
            const rDist = Math.hypot(baseX - rip.x, baseY - rip.y);
            if (Math.abs(rDist - rip.radius) < 26 && rip.alpha > 0.25) {
              highlighted = true;
            }
          }

          const nearScan = Math.abs(baseY - scanY) < 26;
          const distFromHead = col.head - r;
          const digit = col.chars[r % col.chars.length];

          let tier = 4;
          let alpha = 1;
          if (highlighted || nearScan) {
            tier = 1;
            alpha = 0.92;
          } else if (distFromHead === 0) {
            tier = 0;
            alpha = 0.92 * zoneDim;
          } else if (distFromHead === 1) {
            tier = 1;
            alpha = 0.8 * depthAlpha * zoneDim;
          } else if (distFromHead < 4) {
            tier = 2;
            alpha = 0.7 * depthAlpha * zoneDim;
          } else {
            const tailFade = 1 - distFromHead / col.length;
            tier = col.depth === 2 ? 4 : 3;
            alpha = Math.max(0.08, tailFade * depthAlpha * zoneDim * 0.8);
          }

          rainCtx.globalAlpha = alpha;
          rainCtx.drawImage(
            glyphSheet,
            digit * cellPx,
            tier * cellPx,
            cellPx,
            cellPx,
            drawX - halfDraw,
            drawY - halfDraw,
            drawSize,
            drawSize
          );
        }
      }
      rainCtx.globalAlpha = 1;

      for (let i = 0; i < ripples.length; i++) {
        const rip = ripples[i];
        rainCtx.beginPath();
        rainCtx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        rainCtx.strokeStyle = `rgba(45, 212, 191, ${rip.alpha * 0.36})`;
        rainCtx.lineWidth = 1.4;
        rainCtx.stroke();
      }

      // --- B. DYNAMICALLY REBUILD 3D POINT CLOUD INTO ACTIVE MILESTONE SCULPTURE ---
      if (renderer) {
        const activeTarget = targets[targetShapeRef.current] ?? targets.lattice;
        const morphRate = 1 - Math.exp(-7.2 * dt);

        // Smooth per-vertex exponential morphing (~0.25ms for 2,197 points)
        let maxDelta = 0;
        for (let i = 0; i < currentPos.length; i++) {
          const diff = activeTarget[i] - currentPos[i];
          if (Math.abs(diff) > 0.001) {
            currentPos[i] += diff * morphRate;
            if (Math.abs(diff) > maxDelta) maxDelta = Math.abs(diff);
          }
        }
        if (maxDelta > 0.001) {
          posAttr.needsUpdate = true;
        }

        // Exact DOM-anchored positioning on desktop; full-bleed atmospheric Spatial Scene behind content on handhelds
        const isDesktop = viewW >= 1024;
        const sideMode = stageSideRef.current;
        const fovRad = (camera.fov * Math.PI) / 180;
        const visibleHeight = 2 * Math.tan(fovRad * 0.5) * 11.4;
        const visibleWidth = visibleHeight * (viewW / Math.max(1, viewH));

        let desiredX = !isDesktop
          ? 0.0
          : sideMode === "right"
          ? visibleWidth * 0.23
          : sideMode === "left"
          ? -visibleWidth * 0.27
          : 0.0;
        let desiredY = isDesktop ? 0.0 : 0.35;
        let desiredZ = !isDesktop ? -0.6 : sideMode === "center" ? -2.4 : 0.0;
        let desiredScale = isDesktop
          ? sideMode === "center"
            ? 1.0
            : 0.84
          : 0.86;
        const desiredOpacity = !isDesktop
          ? activeSectionRef.current === "hero"
            ? 0.78
            : 0.48
          : sideMode === "center"
          ? 0.34
          : 0.98;

        const anchors = stageAnchorsRef.current;
        const sec = activeSectionRef.current;

        if (isDesktop) {
          const anchorEl =
            sec === "hero"
              ? anchors?.hero.current ?? null
              : sec === "about"
              ? anchors?.about.current ?? null
              : sec === "experience"
              ? anchors?.experience.current ?? null
              : null;
          if (sideMode !== "center" && anchorEl) {
            const rect = anchorEl.getBoundingClientRect();
            if (rect.width > 40 && rect.height > 40) {
              const cx = rect.left + rect.width * 0.5;
              const cy = rect.top + rect.height * 0.5;
              const ndcX = (cx / viewW) * 2 - 1;
              const ndcY = -((cy / viewH) * 2 - 1);

              desiredX = ndcX * (visibleWidth * 0.5);
              desiredY = Math.max(
                -visibleHeight * 0.36,
                Math.min(visibleHeight * 0.36, ndcY * (visibleHeight * 0.5))
              );
              desiredZ = 0;

              const boxWorldW = (rect.width / viewW) * visibleWidth;
              const boxWorldH = (rect.height / viewH) * visibleHeight;
              const fitDim = Math.min(boxWorldW, boxWorldH);
              desiredScale = Math.max(
                0.68,
                Math.min(0.96, (fitDim * 0.96) / 4.55)
              );
            }
          }
        }

        const posDamp = 1 - Math.exp(-8.5 * dt);
        curGroupX += (desiredX - curGroupX) * posDamp;
        curGroupY += (desiredY - curGroupY) * posDamp;
        curGroupZ += (desiredZ - curGroupZ) * posDamp;
        curScale += (desiredScale - curScale) * posDamp;
        curOpacity += (desiredOpacity - curOpacity) * (1 - Math.exp(-6.5 * dt));

        sculptureGroup.position.set(curGroupX, curGroupY, curGroupZ);
        sculptureGroup.scale.setScalar(curScale);

        cloudUniforms.uTime.value = elapsedTotal;
        cloudUniforms.uOpacity.value = curOpacity;
        cloudUniforms.uHolo.value = isDesktop ? 0.0 : curHolo;
        cloudUniforms.uGyro.value.set(smoothGyroX, smoothGyroY);
        cloudUniforms.uMouse.value.set(
          mouse.active ? mouse.nx : 99,
          mouse.active ? mouse.ny : 99
        );
        cloudUniforms.uClickAge.value = clickAge;

        // Smooth sculptural rotation (desktop: unchanged; mobile: subtle tilt paired with off-axis spatial camera)
        if (!isDesktop) {
          sculptureGroup.rotation.y =
            elapsedTotal * 0.14 + smoothGyroX * 0.42 + spin.rotY;
          sculptureGroup.rotation.x =
            0.22 + Math.sin(elapsedTotal * 0.28) * 0.05 + smoothGyroY * 0.34 + spin.rotX;
        } else {
          sculptureGroup.rotation.y =
            elapsedTotal * 0.22 + mouse.nx * 0.24 + spin.rotY;
          sculptureGroup.rotation.x =
            0.24 + Math.sin(elapsedTotal * 0.3) * 0.08 - mouse.ny * 0.18 + spin.rotX;
        }

        // Wireframe structural cage appears smoothly in Hyper Lattice mode
        const wantCage = targetShapeRef.current === "lattice" ? 1 : 0;
        curCageAlpha += (wantCage - curCageAlpha) * (1 - Math.exp(-6.0 * dt));
        latticeCageGroup.visible = curCageAlpha > 0.02;
        if (latticeCageGroup.visible) {
          latticeWireMat.opacity = 0.22 * curCageAlpha * curOpacity;
          outerBoxMat.opacity = 0.24 * curCageAlpha * curOpacity;
          outerFrame.rotation.y = -elapsedTotal * 0.14;
          outerFrame.rotation.x = elapsedTotal * 0.08;
        }

        // True Off-Axis Perspective (iOS Spatial Scene depth window) on handhelds; desktop 100% unchanged
        if (!isDesktop) {
          const scrollDriftY =
            Math.sin((window.scrollY || 0) * 0.0024) * 1.1;
          const eyeX = gyroActiveMobile
            ? smoothGyroX * 3.4
            : Math.sin(elapsedTotal * 0.42) * 0.85;
          const eyeY = gyroActiveMobile
            ? -smoothGyroY * 2.6
            : scrollDriftY;

          camera.position.set(eyeX, eyeY, 11.4);
          camera.rotation.set(0, 0, 0);
          camera.setViewOffset(
            viewW,
            viewH,
            -(eyeX / visibleWidth) * viewW,
            (eyeY / visibleHeight) * viewH,
            viewW,
            viewH
          );
        } else {
          if (camera.view && camera.view.enabled) {
            camera.clearViewOffset();
          }
          camera.position.set(mouse.nx * 0.18, mouse.ny * 0.12, 11.4);
          camera.lookAt(0, 0, 0);
        }

        renderer.render(scene, camera);
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("click", handleClick);
      window.removeEventListener("resize", handleResize);

      cloudGeo.dispose();
      cloudMat.dispose();
      latticeWireGeo.dispose();
      latticeWireMat.dispose();
      outerBox.dispose();
      outerEdges.dispose();
      outerBoxMat.dispose();

      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === webglContainer) {
          webglContainer.removeChild(renderer.domElement);
        }
      }
    };
  }, [enabled, dragSpinRef, gyroRef]);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {enabled ? (
        <>
          <canvas
            ref={rainCanvasRef}
            className="absolute inset-0 w-full h-full opacity-35"
          />
          <div
            ref={webglMountRef}
            className="absolute inset-0 w-full h-full"
          />
        </>
      ) : (
        <div className="absolute inset-0 editorial-grid-bg opacity-65" />
      )}

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 85% 75% at 50% 45%, transparent 48%, rgba(5, 6, 8, 0.78) 100%)",
        }}
      />
    </div>
  );
};

export default InteractiveLabCanvas;

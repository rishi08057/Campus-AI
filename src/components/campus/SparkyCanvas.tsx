"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";
import { markSparkyReady, subscribeGlobalPointer, useMotionCapabilities } from "@/lib/perf";
import { CampusAgentType, campusAgentColors } from "./AgentGlyphs";

interface SparkyCanvasProps {
  size?: "hero" | "docked";
  activeAgent?: CampusAgentType;
  scrollVelocity?: number | MotionValue<number>;
  maxDpr?: number;
  onError?: () => void;
  className?: string;
}

// Guard ensuring strictly one WebGL context is active for Sparky at any time.
let activeWebGLOwners = 0;

function createSoftShadowTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, "rgba(18, 19, 22, 0.28)");
  grad.addColorStop(0.55, "rgba(18, 19, 22, 0.10)");
  grad.addColorStop(1, "rgba(18, 19, 22, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export default function SparkyCanvas({
  size = "hero",
  activeAgent = "event",
  scrollVelocity = 0,
  maxDpr = 1.5,
  onError,
  className = "",
}: SparkyCanvasProps) {
  const { reduced, tier } = useMotionCapabilities();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isInViewportRef = useRef<boolean>(true);
  const animFrameId = useRef<number | null>(null);

  const robotState = useRef({
    hoverTimer: 0,
    blinkTimer: 0,
    isBlinking: false,
    waveTimer: 1.0,
    mousePos: { x: 0, y: 0 },
    currentAgent: activeAgent,
    velocitySource: scrollVelocity as number | MotionValue<number>,
  });

  useEffect(() => {
    robotState.current.currentAgent = activeAgent;
    robotState.current.velocitySource = scrollVelocity;
  }, [activeAgent, scrollVelocity]);

  useEffect(() => {
    if (reduced || tier === "low") return;
    return subscribeGlobalPointer(({ clientX, clientY }) => {
      robotState.current.mousePos.x = (clientX / (window.innerWidth || 1)) * 2 - 1;
      robotState.current.mousePos.y = -(clientY / (window.innerHeight || 1)) * 2 + 1;
    });
  }, [reduced, tier]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Enforce strict single WebGL context
    if (size !== "hero" || activeWebGLOwners >= 1) {
      onError?.();
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
    } catch {
      markSparkyReady();
      onError?.();
      return;
    }

    activeWebGLOwners += 1;

    const isHero = size === "hero";
    const width = isHero ? 360 : 130;
    const height = isHero ? 380 : 140;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

    renderer.setSize(width, height, false);
    renderer.setPixelRatio(dpr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = false;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
    camera.position.set(0, 0.2, isHero ? 4.2 : 4.6);

    // ── Lighting Rig ──
    const ambientLight = new THREE.AmbientLight(0xfffaf4, 1.3);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff5ea, 2.1);
    keyLight.position.set(2.5, 3.5, 3);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdbeafe, 1.0);
    fillLight.position.set(-3, 1, 2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.4);
    rimLight.position.set(0, 4, -3);
    scene.add(rimLight);

    const updateThemeLighting = () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      if (isDark) {
        ambientLight.color.setHex(0x1a1c24);
        ambientLight.intensity = 1.4;
        keyLight.color.setHex(0xc7d2fe);
        keyLight.intensity = 2.4;
        fillLight.color.setHex(0x818cf8);
        rimLight.intensity = 2.2;
      } else {
        ambientLight.color.setHex(0xfffaf4);
        ambientLight.intensity = 1.3;
        keyLight.color.setHex(0xfff5ea);
        keyLight.intensity = 2.1;
        fillLight.color.setHex(0xdbeafe);
        rimLight.intensity = 1.4;
      }
    };
    updateThemeLighting();
    window.addEventListener("campusai-theme-change", updateThemeLighting);

    // ── Material Factories (MeshStandardMaterial instead of clearcoat MeshPhysicalMaterial) ──
    const chassisMat = new THREE.MeshStandardMaterial({
      color: 0xfaf9f5,
      roughness: 0.16,
      metalness: 0.22,
    });

    const visorMat = new THREE.MeshStandardMaterial({
      color: 0x080b12,
      roughness: 0.08,
      metalness: 0.88,
    });

    const eyeMatL = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x10b981,
      emissiveIntensity: 3.0,
      roughness: 0.2,
    });
    const eyeMatR = eyeMatL.clone();

    const chestRingMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x10b981,
      emissiveIntensity: 1.6,
      roughness: 0.3,
      metalness: 0.65,
    });

    const earMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.4,
      metalness: 0.6,
    });

    const ticketMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x10b981,
      emissiveIntensity: 0.55,
      roughness: 0.3,
    });

    const bookMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.4,
    });

    const caseMat = new THREE.MeshStandardMaterial({
      color: 0x6366f1,
      roughness: 0.3,
      metalness: 0.5,
    });

    const heartMat = new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xf43f5e,
      emissiveIntensity: 0.85,
      roughness: 0.2,
    });

    // ── Geometries (trimmed segment counts) ──
    const torsoGeo = new THREE.CapsuleGeometry(0.44, 0.62, 8, 16);
    const chestRingGeo = new THREE.TorusGeometry(0.36, 0.025, 10, 32);
    const headGeo = new THREE.SphereGeometry(0.35, 24, 16);
    const visorGeo = new THREE.SphereGeometry(0.31, 20, 12, 0, Math.PI);
    const eyeGeo = new THREE.SphereGeometry(0.056, 12, 10);
    const earGeo = new THREE.CapsuleGeometry(0.04, 0.09, 6, 10);
    const armGeo = new THREE.CapsuleGeometry(0.05, 0.24, 6, 10);
    const ticketGeo = new THREE.BoxGeometry(0.18, 0.26, 0.02);
    const bookGeo = new THREE.BoxGeometry(0.16, 0.22, 0.05);
    const caseGeo = new THREE.BoxGeometry(0.24, 0.18, 0.06);
    const heartGeo = new THREE.OctahedronGeometry(0.12, 1);
    const shadowGeo = new THREE.PlaneGeometry(1.7, 1.7);

    const shadowTexture = createSoftShadowTexture();
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTexture ?? undefined,
      color: shadowTexture ? 0xffffff : 0x121316,
      transparent: true,
      opacity: shadowTexture ? 0.85 : 0.14,
      depthWrite: false,
    });

    // ── Build Robot ──
    const root = new THREE.Group();

    const torso = new THREE.Mesh(torsoGeo, chassisMat);
    torso.scale.set(1, 1, 0.86);
    root.add(torso);

    const chestRing = new THREE.Mesh(chestRingGeo, chestRingMat);
    chestRing.position.y = 0.05;
    chestRing.rotation.x = Math.PI / 2;
    root.add(chestRing);

    const headGroup = new THREE.Group();
    headGroup.position.y = 0.82;

    const headMesh = new THREE.Mesh(headGeo, chassisMat);
    headMesh.scale.set(1.05, 0.96, 1.0);
    headGroup.add(headMesh);

    const visorMesh = new THREE.Mesh(visorGeo, visorMat);
    visorMesh.rotation.y = Math.PI;
    visorMesh.position.set(0, -0.02, 0.09);
    visorMesh.scale.set(0.9, 0.72, 0.52);
    headGroup.add(visorMesh);

    const leftEye = new THREE.Mesh(eyeGeo, eyeMatL);
    leftEye.position.set(-0.105, 0.0, 0.28);
    headGroup.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeo, eyeMatR);
    rightEye.position.set(0.105, 0.0, 0.28);
    headGroup.add(rightEye);

    const leftEar = new THREE.Mesh(earGeo, earMat);
    leftEar.position.set(-0.35, 0.08, 0);
    leftEar.rotation.z = Math.PI / 6;
    headGroup.add(leftEar);

    const rightEar = new THREE.Mesh(earGeo, earMat);
    rightEar.position.set(0.35, 0.08, 0);
    rightEar.rotation.z = -Math.PI / 6;
    headGroup.add(rightEar);

    root.add(headGroup);

    const leftArmGroup = new THREE.Group();
    leftArmGroup.position.set(-0.58, 0.22, 0);
    const leftForearm = new THREE.Mesh(armGeo, chassisMat);
    leftForearm.position.y = -0.22;
    leftForearm.rotation.z = -0.2;
    leftArmGroup.add(leftForearm);
    root.add(leftArmGroup);

    const rightArmGroup = new THREE.Group();
    rightArmGroup.position.set(0.58, 0.22, 0);
    const rightForearm = new THREE.Mesh(armGeo, chassisMat);
    rightForearm.position.y = -0.22;
    rightForearm.rotation.z = 0.2;
    rightArmGroup.add(rightForearm);
    root.add(rightArmGroup);

    const propGroup = new THREE.Group();
    propGroup.position.set(-0.25, -0.32, 0.22);
    leftArmGroup.add(propGroup);

    const ticketMesh = new THREE.Mesh(ticketGeo, ticketMat);
    propGroup.add(ticketMesh);

    const bookMesh = new THREE.Mesh(bookGeo, bookMat);
    bookMesh.visible = false;
    propGroup.add(bookMesh);

    const caseMesh = new THREE.Mesh(caseGeo, caseMat);
    caseMesh.visible = false;
    propGroup.add(caseMesh);

    const heartMesh = new THREE.Mesh(heartGeo, heartMat);
    heartMesh.visible = false;
    propGroup.add(heartMesh);

    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -1.15;
    scene.add(shadowMesh);

    scene.add(root);

    let appliedAgent: CampusAgentType | null = null;
    let blinkTimeoutId: number | null = null;
    let lastTime = performance.now();
    let disposed = false;

    const syncAgentAppearance = (agent: CampusAgentType) => {
      if (appliedAgent === agent) return;
      appliedAgent = agent;
      const colorHex = campusAgentColors[agent]?.hex || "#047857";
      eyeMatL.color.set(colorHex);
      eyeMatL.emissive.set(colorHex);
      eyeMatR.color.set(colorHex);
      eyeMatR.emissive.set(colorHex);
      chestRingMat.color.set(colorHex);
      chestRingMat.emissive.set(colorHex);

      ticketMesh.visible = agent === "event";
      bookMesh.visible = agent === "support";
      caseMesh.visible = agent === "placement";
      heartMesh.visible = agent === "health";
    };

    const shouldRun = () =>
      !disposed &&
      isInViewportRef.current &&
      document.visibilityState === "visible";

    const stopLoop = () => {
      if (animFrameId.current !== null) {
        cancelAnimationFrame(animFrameId.current);
        animFrameId.current = null;
      }
    };

    const animate = (currentTime: number) => {
      animFrameId.current = null;
      if (!shouldRun()) return;

      const delta = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;

      const state = robotState.current;
      state.hoverTimer += delta * 1.8;

      // 1. Sinusoidal Hovering Physics
      const hoverY = Math.sin(state.hoverTimer) * 0.08;
      root.position.y = hoverY;

      const shadowScale = 1.0 - hoverY * 0.85;
      shadowMesh.scale.set(shadowScale, shadowScale, 1);
      shadowMat.opacity = Math.max(0.45, 0.85 - hoverY * 1.2);

      // 2. Scroll Velocity Lean
      const rawVelocity =
        typeof state.velocitySource === "number"
          ? state.velocitySource
          : state.velocitySource.get();
      const targetLean = Math.max(-0.25, Math.min(0.25, rawVelocity * 0.0003));
      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, targetLean, 0.1);

      // 3. Cursor Tracking & Head Aim
      const targetLookX = state.mousePos.x * 0.35;
      const targetLookY = state.mousePos.y * 0.25;
      headGroup.rotation.y = THREE.MathUtils.lerp(headGroup.rotation.y, targetLookX, 0.08);
      headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, -targetLookY, 0.08);

      leftEye.position.x = -0.105 + targetLookX * 0.04;
      leftEye.position.y = targetLookY * 0.04;
      rightEye.position.x = 0.105 + targetLookX * 0.04;
      rightEye.position.y = targetLookY * 0.04;

      // 4. Periodic Blink Physics
      state.blinkTimer += delta;
      if (state.blinkTimer > 3.8 && !state.isBlinking) {
        state.isBlinking = true;
        leftEye.scale.y = 0.1;
        rightEye.scale.y = 0.1;
        blinkTimeoutId = window.setTimeout(() => {
          if (disposed) return;
          leftEye.scale.y = 1.0;
          rightEye.scale.y = 1.0;
          state.isBlinking = false;
          state.blinkTimer = 0;
          blinkTimeoutId = null;
        }, 140);
      }

      // 5. Wave Gesture on First Load
      if (state.waveTimer > 0) {
        state.waveTimer -= delta * 0.5;
        const waveAngle = Math.sin(currentTime * 0.01) * 0.35;
        rightArmGroup.rotation.z = 0.6 + waveAngle;
        rightArmGroup.position.y = 0.35;
      } else {
        rightArmGroup.rotation.z = THREE.MathUtils.lerp(rightArmGroup.rotation.z, 0, 0.1);
        rightArmGroup.position.y = THREE.MathUtils.lerp(rightArmGroup.position.y, 0.22, 0.1);
      }

      // 6. Prop & Pigment Sync (only mutates materials when agent changes)
      syncAgentAppearance(state.currentAgent);

      if (heartMesh.visible) {
        heartMesh.rotation.y += delta * 1.2;
        const pulse = 1.0 + Math.sin(currentTime * 0.005) * 0.08;
        heartMesh.scale.set(pulse, pulse, pulse);
      }

      renderer.render(scene, camera);

      if (shouldRun()) {
        animFrameId.current = requestAnimationFrame(animate);
      }
    };

    const startLoop = () => {
      if (animFrameId.current === null && shouldRun()) {
        lastTime = performance.now();
        animFrameId.current = requestAnimationFrame(animate);
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible" && isInViewportRef.current) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const observer = new IntersectionObserver(
      (entries) => {
        isInViewportRef.current = entries[0]?.isIntersecting ?? true;
        if (isInViewportRef.current && document.visibilityState === "visible") {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: "150px" }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    syncAgentAppearance(robotState.current.currentAgent);
    renderer.render(scene, camera);
    markSparkyReady();
    startLoop();

    return () => {
      disposed = true;
      stopLoop();
      if (blinkTimeoutId !== null) window.clearTimeout(blinkTimeoutId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("campusai-theme-change", updateThemeLighting);

      [
        torsoGeo,
        chestRingGeo,
        headGeo,
        visorGeo,
        eyeGeo,
        earGeo,
        armGeo,
        ticketGeo,
        bookGeo,
        caseGeo,
        heartGeo,
        shadowGeo,
      ].forEach((geo) => geo.dispose());

      [
        chassisMat,
        visorMat,
        eyeMatL,
        eyeMatR,
        chestRingMat,
        earMat,
        ticketMat,
        bookMat,
        caseMat,
        heartMat,
        shadowMat,
      ].forEach((mat) => mat.dispose());

      shadowTexture?.dispose();
      renderer.dispose();
      scene.clear();
      activeWebGLOwners = Math.max(0, activeWebGLOwners - 1);
    };
  }, [size, maxDpr, onError]);

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center justify-center select-none ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block touch-none pointer-events-none"
      />
    </div>
  );
}

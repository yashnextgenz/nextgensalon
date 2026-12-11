"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface HeroInteractiveStageProps {
  backdropWatermark?: ReactNode;
  watermark: ReactNode;
  model: ReactNode;
  header: ReactNode;
  bottomContent: ReactNode;
}

interface DeviceOrientationEventWithPermission extends DeviceOrientationEvent {
  requestPermission?: () => Promise<"granted" | "denied">;
}

export function HeroInteractiveStage({
  backdropWatermark,
  watermark,
  model,
  header,
  bottomContent,
}: HeroInteractiveStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const modelRef = useRef<HTMLDivElement>(null);
  const foregroundRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let rafId = 0;
    let isTouching = false;
    let gyroBaseBeta: number | null = null;
    let gyroBaseGamma: number | null = null;
    let gyroAttached = false;

    const updateFromClientPoint = (clientX: number, clientY: number) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect || rect.width === 0 || rect.height === 0) return;

      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((clientY - rect.top) / rect.height) * 2 - 1;
      target.x = Math.max(-1, Math.min(1, nx));
      target.y = Math.max(-1, Math.min(1, ny));

      if (glowRef.current) {
        const px = ((clientX - rect.left) / rect.width) * 100;
        const py = ((clientY - rect.top) / rect.height) * 100;
        glowRef.current.style.background = `radial-gradient(600px circle at ${px}% ${py}%, rgba(255, 240, 239, 0.22), transparent 65%)`;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        isTouching = true;
      }
      updateFromClientPoint(e.clientX, e.clientY);
      void tryEnableGyro();
    };

    const handlePointerMove = (e: PointerEvent) => {
      updateFromClientPoint(e.clientX, e.clientY);
    };

    const handlePointerRelease = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        isTouching = false;
        target.x = 0;
        target.y = 0;
      }
    };

    const handlePointerLeave = (e: PointerEvent) => {
      if (e.pointerType !== "touch") {
        target.x = 0;
        target.y = 0;
      }
    };

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (isTouching || e.beta === null || e.gamma === null) return;

      if (gyroBaseBeta === null || gyroBaseGamma === null) {
        gyroBaseBeta = e.beta;
        gyroBaseGamma = e.gamma;
      }

      const deltaGamma = e.gamma - gyroBaseGamma;
      const deltaBeta = e.beta - gyroBaseBeta;
      target.x = Math.max(-1, Math.min(1, deltaGamma / 22));
      target.y = Math.max(-1, Math.min(1, deltaBeta / 22));
    };

    const attachGyro = () => {
      if (gyroAttached) return;
      gyroAttached = true;
      window.addEventListener("deviceorientation", handleOrientation, true);
    };

    const tryEnableGyro = async () => {
      if (gyroAttached || typeof DeviceOrientationEvent === "undefined") return;
      const DOE =
        DeviceOrientationEvent as unknown as DeviceOrientationEventWithPermission;
      if (typeof DOE.requestPermission === "function") {
        try {
          const state = await DOE.requestPermission();
          if (state === "granted") {
            attachGyro();
          }
        } catch {
          // Touch drag fallback remains active
        }
      } else {
        attachGyro();
      }
    };

    // Attach gyroscope immediately on browsers that don't require permission (e.g. Android)
    if (
      typeof DeviceOrientationEvent !== "undefined" &&
      typeof (
        DeviceOrientationEvent as unknown as DeviceOrientationEventWithPermission
      ).requestPermission !== "function"
    ) {
      attachGyro();
    }

    const tick = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;

      const x = current.x;
      const y = current.y;

      if (watermarkRef.current) {
        watermarkRef.current.style.transform = `perspective(1200px) translate3d(${(-x * 16).toFixed(2)}px, ${(-y * 10).toFixed(2)}px, 0) rotateX(${(-y * 2.5).toFixed(2)}deg) rotateY(${(x * 3).toFixed(2)}deg)`;
      }

      if (modelRef.current) {
        modelRef.current.style.transform = `perspective(1200px) translate3d(${(x * 14).toFixed(2)}px, ${(y * 8).toFixed(2)}px, 0) rotateX(${(-y * 1.8).toFixed(2)}deg) rotateY(${(x * 2.2).toFixed(2)}deg) scale(1.03)`;
      }

      if (foregroundRef.current) {
        foregroundRef.current.style.transform = `perspective(1200px) translate3d(${(x * 24).toFixed(2)}px, ${(y * 12).toFixed(2)}px, 0) rotateX(${(-y * 2).toFixed(2)}deg) rotateY(${(x * 2.5).toFixed(2)}deg)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const section = sectionRef.current;
    section?.addEventListener("pointerdown", handlePointerDown);
    section?.addEventListener("pointermove", handlePointerMove);
    section?.addEventListener("pointerup", handlePointerRelease);
    section?.addEventListener("pointercancel", handlePointerRelease);
    section?.addEventListener("pointerleave", handlePointerLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      section?.removeEventListener("pointerdown", handlePointerDown);
      section?.removeEventListener("pointermove", handlePointerMove);
      section?.removeEventListener("pointerup", handlePointerRelease);
      section?.removeEventListener("pointercancel", handlePointerRelease);
      section?.removeEventListener("pointerleave", handlePointerLeave);
      if (gyroAttached) {
        window.removeEventListener("deviceorientation", handleOrientation, true);
      }
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-dvh flex flex-col justify-between overflow-hidden touch-pan-y bg-[radial-gradient(ellipse_at_top,#EFE4E0_0%,#E3D0CA_65%,#6D0712_100%)]"
    >
      {/* Subtle Cursor / Touch Ambient Studio Glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
      />

      {/* Static Low-Opacity Logo Watermark (behind Coming Soon, no 3D effect) */}
      {backdropWatermark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 select-none"
        >
          {backdropWatermark}
        </div>
      )}

      {/* Layer 1: Coming Soon Watermark (Deep 3D Plane) */}
      <div
        ref={watermarkRef}
        className="pointer-events-none absolute inset-0 z-[1] will-change-transform"
        aria-hidden="true"
      >
        {watermark}
      </div>

      {/* Layer 2: Model Cutout (Mid 3D Plane) */}
      <div
        ref={modelRef}
        className="pointer-events-none absolute inset-0 z-[2] will-change-transform"
      >
        {model}
      </div>

      {/* Subtle Top & Bottom Scrims for Legibility */}
      <div className="absolute inset-x-0 top-0 h-28 sm:h-32 bg-gradient-to-b from-light-surface/80 to-transparent pointer-events-none z-[3]" />
      <div className="absolute inset-x-0 bottom-0 h-72 sm:h-80 bg-gradient-to-t from-burgundy via-burgundy/80 to-transparent pointer-events-none z-[3]" />

      {/* Top Navigation Bar */}
      {header}

      {/* Layer 3: Bottom Editorial Hero Content (Front 3D Plane) */}
      <div
        ref={foregroundRef}
        className="relative z-10 mt-auto w-full will-change-transform"
      >
        {bottomContent}
      </div>
    </section>
  );
}

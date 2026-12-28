"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Flake = { x: number; y: number; r: number; speed: number; sway: number; phase: number };

const reducedMotion = "(prefers-reduced-motion: reduce)";

/** Snow falls over photos marked data-snow, only while they are on screen, and visitors can stop it (WCAG 2.2.2). */
export function WinterScene({ children, className = "" }: { children: ReactNode; className?: string }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    // Cards start hidden only when script is running and motion is allowed.
    if (!window.matchMedia(reducedMotion).matches) root.dataset.winter = "waiting";
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && root.dataset.winter === "waiting") root.dataset.winter = "shown";
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!root || !canvas || !context || !inView || paused || window.matchMedia(reducedMotion).matches) return;

    const photos = root.querySelectorAll("[data-snow]");
    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let last = performance.now();

    const makeFlake = (y: number): Flake => {
      const r = 0.8 + Math.random() * 2.4;
      return { x: Math.random() * width, y, r, speed: 14 + r * 14, sway: 6 + Math.random() * 14, phase: Math.random() * 6.28 };
    };

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      width = root.clientWidth;
      height = root.clientHeight;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      const count = Math.min(260, Math.round((width * height) / 4500));
      flakes = Array.from({ length: count }, () => makeFlake(Math.random() * height));
    };

    const draw = (now: number) => {
      const seconds = Math.min((now - last) / 1000, 0.05);
      last = now;
      context.clearRect(0, 0, width, height);
      // Keep the snow inside the photos so it never crosses the text.
      const origin = canvas.getBoundingClientRect();
      context.save();
      context.beginPath();
      for (const photo of photos) {
        const box = photo.getBoundingClientRect();
        context.rect(box.left - origin.left, box.top - origin.top, box.width, box.height);
      }
      context.clip();
      context.fillStyle = "#ffffff";
      for (const flake of flakes) {
        flake.y += flake.speed * seconds;
        flake.phase += seconds * 0.8;
        if (flake.y > height + 4) Object.assign(flake, makeFlake(-4));
        context.globalAlpha = 0.35 + flake.r * 0.18;
        context.beginPath();
        context.arc(flake.x + Math.sin(flake.phase) * flake.sway, flake.y, flake.r, 0, 6.2832);
        context.fill();
      }
      context.restore();
      frame = requestAnimationFrame(draw);
    };

    resize();
    const sizeObserver = new ResizeObserver(() => {
      if (root.clientWidth !== width || root.clientHeight !== height) resize();
    });
    sizeObserver.observe(root);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
    };
  }, [inView, paused]);

  return (
    <div ref={rootRef} className={`winter-scene ${className}`}>
      {children}
      <canvas ref={canvasRef} aria-hidden="true" className="winter-snow" />
      <button type="button" className="winter-snow-toggle" onClick={() => setPaused((value) => !value)}>
        {paused ? "Start snow" : "Stop snow"}
      </button>
    </div>
  );
}

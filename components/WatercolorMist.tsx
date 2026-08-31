"use client";

import { useEffect, useRef } from "react";

type Wash = {
  color: [number, number, number];
  x: number;
  y: number;
  radiusX: number;
  radiusY: number;
  phase: number;
};

const washes: Wash[] = [
  { color: [238, 219, 223], x: 0.08, y: 0.12, radiusX: 0.42, radiusY: 0.58, phase: 0.2 },
  { color: [218, 205, 213], x: 0.9, y: 0.14, radiusX: 0.38, radiusY: 0.54, phase: 1.7 },
  { color: [213, 220, 224], x: 0.88, y: 0.9, radiusX: 0.44, radiusY: 0.58, phase: 3.1 },
  { color: [244, 225, 228], x: 0.12, y: 0.88, radiusX: 0.4, radiusY: 0.52, phase: 4.6 },
];

function drawWash(context: CanvasRenderingContext2D, wash: Wash, time: number, width: number, height: number) {
  const drift = time * 0.001;
  const centerX = width * (wash.x + Math.sin(drift + wash.phase) * 0.11);
  const centerY = height * (wash.y + Math.cos(drift * 0.83 + wash.phase) * 0.14);
  const breath = 1 + Math.sin(drift * 1.3 + wash.phase) * 0.06;

  for (let layer = 5; layer >= 0; layer -= 1) {
    const layerPhase = wash.phase + layer * 0.71;
    const scale = (0.72 + layer * 0.07) * breath;
    const radiusX = width * wash.radiusX * scale;
    const radiusY = height * wash.radiusY * scale;

    context.beginPath();
    for (let point = 0; point <= 28; point += 1) {
      const angle = (point / 28) * Math.PI * 2;
      const ripple = 1
        + Math.sin(angle * 3 + drift * 1.4 + layerPhase) * 0.09
        + Math.sin(angle * 5 - drift + layerPhase * 1.7) * 0.045;
      const x = centerX + Math.cos(angle) * radiusX * ripple;
      const y = centerY + Math.sin(angle) * radiusY * ripple;

      if (point === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.closePath();
    context.fillStyle = `rgba(${wash.color.join(", ")}, ${0.018 + layer * 0.008})`;
    context.fill();
  }
}

function draw(canvas: HTMLCanvasElement, time: number) {
  const context = canvas.getContext("2d");
  if (!context) return;

  context.clearRect(0, 0, canvas.width, canvas.height);
  context.globalCompositeOperation = "soft-light";
  context.filter = "blur(7px)";
  washes.forEach((wash) => drawWash(context, wash, time, canvas.width, canvas.height));
  context.filter = "none";
  context.globalCompositeOperation = "source-over";
}

export default function WatercolorMist() {
  const containerRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let animationFrame = 0;
    let lastFrame = 0;
    let isVisible = true;
    let reduceMotion = false;

    const resizeCanvas = () => {
      const bounds = container.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(bounds.width * 0.38));
      canvas.height = Math.max(1, Math.round(bounds.height * 0.38));
      draw(canvas, performance.now());
    };

    const animate = (time: number) => {
      if (time - lastFrame >= 1000 / 24) {
        draw(canvas, time);
        lastFrame = time;
      }
      animationFrame = requestAnimationFrame(animate);
    };

    const updateAnimation = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      if (isVisible && !reduceMotion) animationFrame = requestAnimationFrame(animate);
      else draw(canvas, 0);
    };

    const resizeObserver = new ResizeObserver(resizeCanvas);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry?.isIntersecting ?? true;
      updateAnimation();
    });
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionPreference = () => {
      reduceMotion = motionQuery.matches;
      updateAnimation();
    };

    resizeObserver.observe(container);
    intersectionObserver.observe(container);
    motionQuery.addEventListener("change", handleMotionPreference);
    resizeCanvas();
    handleMotionPreference();

    return () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      motionQuery.removeEventListener("change", handleMotionPreference);
    };
  }, []);

  return (
    <span ref={containerRef} className="watercolor-mist" aria-hidden="true">
      <canvas ref={canvasRef} className="watercolor-mist__canvas" />
    </span>
  );
}
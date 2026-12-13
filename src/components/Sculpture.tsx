"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

// Project circular cross sections along a trefoil onto the drawing plane.
function draw(ctx: CanvasRenderingContext2D, phase: number) {
  ctx.clearRect(0, 0, 640, 600);
  const twist = 0.24 * Math.sin(phase);
  const tilt = 0.28 * Math.cos(phase);
  ctx.save();
  ctx.translate(310, 271);
  ctx.rotate(0.32 + twist);
  ctx.strokeStyle = "#f04416";
  ctx.lineWidth = 1.35;

  for (let i = 0; i < 320; i++) {
    const t = i * Math.PI / 160;
    const x = Math.sin(t) + 2 * Math.sin(2*t);
    const y = Math.cos(t) - 2 * Math.cos(2*t);
    const z = -Math.sin(3*t);
    const dx = Math.cos(t) + 4 * Math.cos(2*t);
    const dy = -Math.sin(t) + 4 * Math.sin(2*t);
    const dz = -3 * Math.cos(3*t);
    const project = (a: number, b: number) => a * Math.cos(tilt) - b * Math.sin(tilt);
    const depth = project(dz, -dy) / Math.hypot(dx, dy, dz);
    const radius = 56 + 5 * Math.sin(3*t + phase);
    ctx.beginPath();
    ctx.ellipse(x * 73, -project(y,z) * 73, radius, radius * Math.abs(depth),
      Math.atan2(-project(dy,dz), dx) + Math.PI / 2, 0, 2*Math.PI);
    ctx.stroke();
  }
  ctx.restore();
}

export default function Sculpture() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState<boolean | null>(null);
  const phase = useRef(0);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const element = canvas.current!;
    const ctx = element.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    draw(ctx, phase.current);
    if (paused !== false) return;

    let frame = 0;
    let last = 0;
    function tick(now: number) {
      if (now - last >= 32) {
        phase.current += Math.min(now - last, 64) / 3400;
        draw(ctx!, phase.current);
        last = now;
      }
      frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [paused]);

  return (
    <figure>
      <canvas ref={canvas} width="1280" height="1200" role="img" aria-label="Vermilion wireframe trefoil knot"/>
      <figcaption>
        <span>Fig. 01 &nbsp; / &nbsp; Trefoil knot</span>
        <button onClick={() => setPaused(!paused)} aria-label={paused ? "Play animation" : "Pause animation"}>
          {paused ? <Play size={14}/> : <Pause size={14}/>}
        </button>
      </figcaption>
    </figure>
  );
}

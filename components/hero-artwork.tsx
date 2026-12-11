"use client";

import { type PointerEvent, useEffect, useRef } from "react";

const turn = 2 * Math.PI;
const rings = 110;
const sides = 16;

function meshPoint(u: number, v: number) {
  const orbitX = Math.cos(2 * u);
  const orbitY = Math.sin(2 * u);
  const radius = 0.77 + 0.29 * Math.cos(3 * u);
  const radiusSlope = -.87 * Math.sin(3 * u);
  const tangentX = radiusSlope * orbitX - 2 * radius * orbitY;
  const tangentY = radiusSlope * orbitY + 2 * radius * orbitX;
  const tangentZ = 1.02 * Math.cos(3 * u);
  const tangentLength = Math.hypot(tangentX, tangentY, tangentZ);
  const planarLength = Math.hypot(tangentX, tangentY);
  const normalX = tangentY / planarLength;
  const normalY = -tangentX / planarLength;
  const tube = 0.155 + 0.027 * Math.sin(5 * u);
  const around = tube * Math.cos(v);
  const across = tube * Math.sin(v);
  const x = radius * orbitX + around * normalX - across * tangentZ * normalY / tangentLength;
  const y = radius * orbitY + around * normalY + across * tangentZ * normalX / tangentLength;
  const z = 0.34 * Math.sin(3 * u) - across * planarLength / tangentLength;
  const vertical = y * 0.81 - z * 0.59;

  return {
    x: x * 0.93 + vertical * 0.37,
    y: vertical * 0.93 - x * 0.37,
    depth: y * 0.59 + z * 0.81,
  };
}

function drawMesh(canvas: HTMLCanvasElement, mesh: ReturnType<typeof meshPoint>[][], angle: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const pixelWidth = Math.round(width * dpr);
  const pixelHeight = Math.round(height * dpr);
  if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
  if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const scale = Math.min(width * 0.365, height * 0.435);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const points = mesh.map((ring) =>
    ring.map((point) => {
      const x = point.x * cos - point.depth * sin;
      const depth = point.x * sin + point.depth * cos;
      const perspective = 1 / (1 - depth * 0.16);
      return {
        x: width * 0.50 + x * scale * perspective,
        y: height * 0.47 + point.y * scale * perspective,
        depth,
      };
    }),
  );

  const bands = Array.from({ length: 16 }, () => new Path2D());
  for (let ring = 0; ring < rings; ring++) {
    for (let side = 0; side < sides; side++) {
      const point = points[ring][side];
      const neighbors = [points[(ring + 1) % rings][side], points[ring][(side + 1) % sides]];
      for (const neighbor of neighbors) {
        const band = Math.max(0, Math.min(15, Math.floor((point.depth + neighbor.depth + 2) * 4)));
        bands[band].moveTo(point.x, point.y);
        bands[band].lineTo(neighbor.x, neighbor.y);
      }
    }
  }

  const light = ctx.createLinearGradient(width * 0.12, height * 0.78, width * 0.83, height * 0.22);
  light.addColorStop(0, "#655eff");
  light.addColorStop(0.44, "#a39fff");
  light.addColorStop(0.72, "#9dfbd7");
  light.addColorStop(1, "#e0ffa4");
  ctx.strokeStyle = light;
  ctx.lineWidth = 0.85;
  bands.forEach((band, index) => {
    ctx.globalAlpha = 0.1 + 0.8 * (index / 15) ** 1.15;
    ctx.stroke(band);
  });

  for (let ring = 0; ring < rings; ring += 5) {
    const point = points[ring][(ring * 7) % sides];
    ctx.globalAlpha = 0.34 + Math.max(0, point.depth) * 0.56;
    ctx.fillStyle = "#ddfff1";
    ctx.beginPath();
    ctx.arc(point.x, point.y, 1.5 + Math.max(0, point.depth), 0, turn);
    ctx.fill();
  }
}

export function HeroArtwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const mesh = Array.from({ length: rings }, (_, ring) =>
      Array.from({ length: sides }, (_, side) => meshPoint(turn * ring / rings, turn * side / sides)),
    );
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let angle = 0;
    let frame = 0;
    let start: number | undefined;
    let lastDraw = -Infinity;
    let played = false;
    const draw = () => drawMesh(canvas, mesh, angle);

    function settle() {
      cancelAnimationFrame(frame);
      frame = 0;
      angle = 0;
      draw();
    }

    function animate(now: number) {
      start ??= now;
      const progress = Math.min((now - start) / 3400, 1);
      if (progress === 1) {
        settle();
        return;
      }
      if (now - lastDraw >= 1000 / 30) {
        angle = -0.65 * (1 - progress) * Math.sin(progress * Math.PI * 2.5);
        draw();
        lastDraw = now;
      }
      frame = requestAnimationFrame(animate);
    }

    const resize = new ResizeObserver(draw);
    const visibility = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && frame) settle();
      if (entry.isIntersecting && !played && !preference.matches) {
        played = true;
        frame = requestAnimationFrame(animate);
      }
    }, { threshold: 0.2 });
    resize.observe(canvas);
    visibility.observe(canvas);
    preference.addEventListener("change", settle);
    return () => {
      resize.disconnect();
      visibility.disconnect();
      preference.removeEventListener("change", settle);
      cancelAnimationFrame(frame);
    };
  }, []);

  function moveArtwork(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const artwork = event.currentTarget;
    const bounds = artwork.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    artwork.style.setProperty("--art-x", `${x * 22}px`);
    artwork.style.setProperty("--art-y", `${y * 22}px`);
    artwork.style.setProperty("--art-angle", `${x * 5}deg`);
  }

  function resetArtwork(event: PointerEvent<HTMLDivElement>) {
    const style = event.currentTarget.style;
    style.removeProperty("--art-x");
    style.removeProperty("--art-y");
    style.removeProperty("--art-angle");
  }

  return (
    <div className="hero-artwork" aria-hidden="true" onPointerMove={moveArtwork} onPointerLeave={resetArtwork}>
      <div className="artwork-target" />
      <div className="artwork-glow" />
      <div className="artwork-scan" />
      <div className="artwork-mesh"><canvas ref={canvasRef} /></div>
      <span className="artwork-corner artwork-corner-top" />
      <span className="artwork-corner artwork-corner-bottom" />
    </div>
  );
}

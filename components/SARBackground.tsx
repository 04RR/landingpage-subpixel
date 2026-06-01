"use client";

import { useEffect, useRef } from "react";

/**
 * Generative SAR / interferogram backdrop.
 * - A wrapped-phase fringe field (cyclic rainbow) computed on a downscaled
 *   buffer for cheapness, drawn smoothed so fringes read as soft bands.
 * - Drifting interferometric "deformation" lobes + speckle noise.
 * - A slow rotating radar sweep on top.
 * Respects prefers-reduced-motion (renders a single static frame) and pauses
 * when scrolled off-screen.
 */

// Wrapped-phase cyclic LUT (interferogram colormap), 256 entries.
function buildPhaseLUT() {
  const anchors: [number, number, number][] = [
    [58, 12, 163],
    [67, 97, 238],
    [76, 201, 240],
    [128, 255, 219],
    [255, 209, 102],
    [239, 71, 111],
    [58, 12, 163],
  ];
  const lut = new Uint8Array(256 * 3);
  for (let i = 0; i < 256; i++) {
    const t = i / 256;
    const seg = t * (anchors.length - 1);
    const k = Math.floor(seg);
    const f = seg - k;
    const c0 = anchors[k];
    const c1 = anchors[k + 1];
    lut[i * 3] = c0[0] + (c1[0] - c0[0]) * f;
    lut[i * 3 + 1] = c0[1] + (c1[1] - c0[1]) * f;
    lut[i * 3 + 2] = c0[2] + (c1[2] - c0[2]) * f;
  }
  return lut;
}

// cheap hash noise for speckle
function hash(x: number, y: number) {
  let h = x * 374761393 + y * 668265263;
  h = (h ^ (h >> 13)) * 1274126177;
  return ((h ^ (h >> 16)) >>> 0) / 4294967295;
}

export default function SARBackground({
  className = "",
  intensity = 1,
}: {
  className?: string;
  intensity?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvasEl = canvasRef.current;
    if (!canvasEl) return;
    const ctx0 = canvasEl.getContext("2d", { alpha: true });
    if (!ctx0) return;
    // non-null declared types so narrowing survives into nested closures
    const canvas: HTMLCanvasElement = canvasEl;
    const ctx: CanvasRenderingContext2D = ctx0;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const lut = buildPhaseLUT();

    // Downscaled fringe buffer
    const off = document.createElement("canvas");
    const offCtx = off.getContext("2d")!;
    let bw = 0,
      bh = 0,
      buf: ImageData;

    let w = 0,
      h = 0,
      dpr = 1;

    // deformation lobe centers (in 0..1 space), drift slowly
    const lobes = [
      { x: 0.28, y: 0.42, a: 9, sx: 0.6, sy: -0.4 },
      { x: 0.72, y: 0.6, a: -7, sx: -0.5, sy: 0.5 },
      { x: 0.52, y: 0.2, a: 5, sx: 0.3, sy: 0.7 },
    ];

    function resize() {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // buffer downscaled so longest side ~ 190px
      const scale = 190 / Math.max(w, h);
      bw = Math.max(2, Math.floor(w * scale));
      bh = Math.max(2, Math.floor(h * scale));
      off.width = bw;
      off.height = bh;
      buf = offCtx.createImageData(bw, bh);
    }

    function renderFringe(time: number) {
      const data = buf.data;
      const t = time * 0.00006;
      let p = 0;
      for (let y = 0; y < bh; y++) {
        const ny = y / bh;
        for (let x = 0; x < bw; x++) {
          const nx = x / bw;

          // base linear fringe ramp (look angle) + slow drift
          let phase = (nx * 6 + ny * 2.5) + t * 2.2;

          // interferometric deformation lobes (radial fringes)
          for (let i = 0; i < lobes.length; i++) {
            const lb = lobes[i];
            const cx = lb.x + Math.sin(t + i) * 0.05 * lb.sx;
            const cy = lb.y + Math.cos(t * 0.8 + i) * 0.05 * lb.sy;
            const dx = nx - cx;
            const dy = ny - cy;
            const r = Math.sqrt(dx * dx + dy * dy);
            phase += lb.a * Math.exp(-r * 3.2) * (r * 9);
          }

          // SAR speckle: granular multiplicative-ish noise
          const sp = (hash(x + (t * 60) | 0, y) - 0.5) * 0.55;
          phase += sp;

          // wrap into 0..1
          let wphase = phase - Math.floor(phase);
          const idx = (wphase * 256) & 255;
          const li = idx * 3;
          // speckle also modulates brightness slightly
          const bright = 0.82 + (hash(x, y + ((t * 30) | 0)) - 0.5) * 0.3;
          data[p] = lut[li] * bright;
          data[p + 1] = lut[li + 1] * bright;
          data[p + 2] = lut[li + 2] * bright;
          data[p + 3] = 255;
          p += 4;
        }
      }
      offCtx.putImageData(buf, 0, 0);
    }

    function drawSweep(time: number) {
      // rotating radar sweep — conic-ish via rotated linear gradient wedge
      const cx = w * 0.5;
      const cy = h * 0.52;
      const R = Math.hypot(w, h);
      const ang = (time * 0.00018) % (Math.PI * 2);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ang);
      const grad = ctx.createConicGradient
        ? ctx.createConicGradient(0, 0, 0)
        : null;
      if (grad) {
        grad.addColorStop(0, "rgba(61,214,232,0.16)");
        grad.addColorStop(0.06, "rgba(61,214,232,0.04)");
        grad.addColorStop(0.16, "rgba(61,214,232,0)");
        grad.addColorStop(1, "rgba(61,214,232,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, R, 0, Math.PI * 2);
        ctx.fill();
        // leading edge line
        ctx.strokeStyle = "rgba(95,227,242,0.22)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(R, 0);
        ctx.stroke();
      }
      ctx.restore();
    }

    function frame(time: number) {
      ctx.clearRect(0, 0, w, h);

      // fringe field — smoothed upscale
      ctx.globalAlpha = 0.5 * intensity;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(off, 0, 0, w, h);
      ctx.globalAlpha = 1;

      // radar sweep overlay
      ctx.globalCompositeOperation = "screen";
      drawSweep(time);
      ctx.globalCompositeOperation = "source-over";
    }

    let raf = 0;
    let last = 0;
    let visible = true;

    function loop(time: number) {
      // throttle fringe recompute to ~24fps; sweep can run every frame
      if (time - last > 41) {
        renderFringe(time);
        last = time;
      }
      frame(time);
      raf = requestAnimationFrame(loop);
    }

    resize();

    if (reduce) {
      // single static frame
      renderFringe(1200);
      frame(1200);
    } else {
      raf = requestAnimationFrame(loop);
    }

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (reduce) return;
        if (visible && !raf) raf = requestAnimationFrame(loop);
        if (!visible && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    let rT: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(rT);
      rT = setTimeout(() => {
        resize();
        if (reduce) {
          renderFringe(1200);
          frame(1200);
        }
      }, 150);
    };
    window.addEventListener("resize", onResize);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      clearTimeout(rT);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
    />
  );
}

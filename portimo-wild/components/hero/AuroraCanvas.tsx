"use client";
import { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Triangle } from "ogl";
import { vertex, fragment } from "./aurora-shader";
import { SEASON_EVENT } from "@/lib/season";
import { isSoftwareRenderer } from "@/lib/motion";
import { markLowPower, visibleLoop } from "@/lib/device-tier";

/**
 * The aurora is soft and slow, so it renders at a fraction of CSS resolution and the
 * browser upscales it: ~1/4–1/9 of the fragment work with no visible difference.
 */
const RENDER_SCALE = 0.5;
/** Curtains drift slowly; 30 fps is indistinguishable and halves GPU + main-thread cost. */
const FPS = 30;

/** Full-bleed WebGL aurora / summer haze. Mount only when shouldRunShader() is true. */
export default function AuroraCanvas() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const renderer = new Renderer({
      dpr: Math.min(window.devicePixelRatio, 1.5) * RENDER_SCALE,
      alpha: true,
      premultipliedAlpha: false,
      antialias: false,
      depth: false,
      powerPreference: "low-power",
    });
    const gl = renderer.gl;
    // No GPU → the CSS gradient fallback stays; WebGL on the CPU would stall scrolling.
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const name = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER) ?? "");
    if (isSoftwareRenderer(name)) {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      return;
    }
    gl.clearColor(0, 0, 0, 0);
    gl.canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;mix-blend-mode:screen;";
    el.appendChild(gl.canvas);

    const seasonValue = () => (document.documentElement.dataset.season === "summer" ? 1 : 0);
    const program = new Program(gl, {
      vertex,
      fragment,
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uSeason: { value: seasonValue() },
        uMouse: { value: [0.5, 0.5] },
        uRes: { value: [1, 1] },
      },
    });
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

    const resize = () => {
      renderer.setSize(el.clientWidth, el.clientHeight);
      program.uniforms.uRes.value = [el.clientWidth, el.clientHeight];
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let target = seasonValue();
    const onSeason = () => (target = seasonValue());
    window.addEventListener(SEASON_EVENT, onSeason);

    // Store raw pointer coords; the layout read happens at most once per rendered frame.
    const pointer = { x: -1, y: -1 };
    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // Frame-budget guard: if the first 45 rendered frames run well under target, stop and fade out.
    const samples: number[] = [];
    let stop = () => {};
    stop = visibleLoop(
      el,
      (dt, now) => {
        if (samples.length < 45) {
          samples.push(now);
          if (samples.length === 45) {
            const gaps = samples.slice(1).map((t, i) => t - samples[i]).sort((a, b) => a - b);
            if (gaps[22] > (1000 / FPS) * 1.45) {
              stop();
              markLowPower();
              el.classList.remove("opacity-100");
              return;
            }
          }
        }
        const u = program.uniforms;
        u.uTime.value += dt;
        u.uSeason.value += (target - u.uSeason.value) * Math.min(dt * 2.5, 1);
        if (Math.abs(target - u.uSeason.value) < 0.002) u.uSeason.value = target;
        if (pointer.x >= 0) {
          const r = el.getBoundingClientRect();
          const m = u.uMouse.value as number[];
          const k = Math.min(dt * 1.5, 1);
          m[0] += ((pointer.x - r.left) / r.width - m[0]) * k;
          m[1] += (1 - (pointer.y - r.top) / r.height - m[1]) * k;
        }
        renderer.render({ scene: mesh });
      },
      FPS,
    );
    requestAnimationFrame(() => el.classList.add("opacity-100"));

    return () => {
      stop();
      ro.disconnect();
      window.removeEventListener(SEASON_EVENT, onSeason);
      window.removeEventListener("pointermove", onMove);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      gl.canvas.remove();
    };
  }, []);

  return <div ref={host} aria-hidden className="absolute inset-0 opacity-0 transition-opacity duration-[2000ms]" />;
}

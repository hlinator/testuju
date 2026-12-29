export type MotionEnv = { reducedMotion: boolean; webgl: boolean; saveData: boolean };

export function shouldRunShader(env: MotionEnv): boolean {
  return !env.reducedMotion && env.webgl && !env.saveData;
}

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function detectMotionEnv(): MotionEnv {
  let webgl = false;
  try {
    const c = document.createElement("canvas");
    webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {}
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return { reducedMotion: prefersReducedMotion(), webgl, saveData: !!conn?.saveData };
}

/** CPU-rasterised WebGL (no GPU): the shader would block the main thread, so skip it. */
export function isSoftwareRenderer(renderer: string): boolean {
  return /swiftshader|llvmpipe|softpipe|basic render driver|software/i.test(renderer);
}

/**
 * Runs `cb` once the page has loaded and the main thread is idle, so decorative
 * loops never compete with hydration. Returns a cancel function.
 */
export function whenIdleAfterLoad(cb: () => void, timeout = 2500): () => void {
  let cancelled = false;
  let id = 0;
  const w = window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (n: number) => void };
  const idle = () => {
    if (cancelled) return;
    id = w.requestIdleCallback ? w.requestIdleCallback(() => !cancelled && cb(), { timeout }) : window.setTimeout(() => !cancelled && cb(), 300);
  };
  if (document.readyState === "complete") idle();
  else window.addEventListener("load", idle, { once: true });
  return () => {
    cancelled = true;
    window.removeEventListener("load", idle);
    if (w.cancelIdleCallback) w.cancelIdleCallback(id);
    else clearTimeout(id);
  };
}

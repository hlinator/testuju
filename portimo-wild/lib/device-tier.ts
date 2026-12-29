/**
 * Coarse device tier so heavy decoration (WebGL aurora, smooth scroll, film grain,
 * particle density) can step down on weak hardware instead of stuttering.
 *
 * "low" = reduced motion, Data Saver, ≤ 4 logical cores or ≤ 4 GB RAM (Chromium only
 * exposes deviceMemory; other browsers fall back to the core count).
 */
export type DeviceTier = "low" | "high";

type Nav = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

let cached: DeviceTier | null = null;

export function deviceTier(): DeviceTier {
  if (cached) return cached;
  if (typeof window === "undefined") return "high";
  const nav = navigator as Nav;
  const low =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !!nav.connection?.saveData ||
    (nav.hardwareConcurrency > 0 && nav.hardwareConcurrency <= 4) ||
    (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4);
  cached = low ? "low" : "high";
  return cached;
}

export const isLowPower = () => deviceTier() === "low";

/** Downgrade at runtime (e.g. after a slow-frame probe) and let CSS follow via html[data-perf]. */
export function markLowPower() {
  cached = "low";
  document.documentElement.dataset.perf = "low";
}

/** Mirrors the tier onto <html data-perf> so CSS can drop costly layers. */
export function applyPerfTier() {
  document.documentElement.dataset.perf = deviceTier();
}

/**
 * Runs a rAF loop only while `el` is on screen and the tab is visible, capped at `fps`.
 * `frame(dt, now)` receives seconds since the last *rendered* frame (clamped to 0.1).
 * Returns a stop function. Nothing ticks while offscreen, so idle pages cost ~0 CPU.
 */
export function visibleLoop(el: Element, frame: (dt: number, now: number) => void, fps = 60): () => void {
  const minGap = 1000 / fps - 2; // slack so vsync jitter doesn't drop a frame
  // Below 60 fps, wait on a timer between frames instead of spinning rAF: frames we
  // skip would still make the browser run a full (empty) rendering pass each vsync.
  const idleGap = fps < 60 ? Math.max(0, 1000 / fps - 14) : 0;
  let raf = 0;
  let timer = 0;
  let onScreen = false;
  let last = 0;
  let dead = false;
  const running = () => !dead && onScreen && !document.hidden;
  const request = () => {
    raf = requestAnimationFrame(tick);
  };
  const schedule = () => {
    if (idleGap) timer = window.setTimeout(() => ((timer = 0), request()), idleGap);
    else request();
  };
  function tick(now: number) {
    raf = 0;
    if (!running()) return;
    if (last && now - last < minGap) return request();
    const dt = last ? Math.min((now - last) / 1000, 0.1) : 1 / fps;
    last = now;
    frame(dt, now);
    if (running()) schedule();
  }
  const halt = () => {
    if (raf) cancelAnimationFrame(raf);
    if (timer) clearTimeout(timer);
    raf = timer = 0;
    last = 0;
  };
  const sync = () => {
    if (!running()) halt();
    else if (!raf && !timer) request();
  };
  const io = new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting;
    sync();
  });
  io.observe(el);
  document.addEventListener("visibilitychange", sync);
  return () => {
    dead = true;
    io.disconnect();
    document.removeEventListener("visibilitychange", sync);
    halt();
  };
}

/**
 * Attaches a passive, rAF-batched scroll/resize handler only while `el` is near the
 * viewport. `update` also runs once on entering so state is correct when it appears.
 */
export function scrollWhileVisible(el: Element, update: () => void, margin = "20% 0px"): () => void {
  let raf = 0;
  let attached = false;
  const run = () => {
    raf = 0;
    update();
  };
  const on = () => {
    if (!raf) raf = requestAnimationFrame(run);
  };
  const attach = (yes: boolean) => {
    if (yes === attached) return;
    attached = yes;
    if (yes) {
      window.addEventListener("scroll", on, { passive: true });
      window.addEventListener("resize", on, { passive: true });
    } else {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    }
  };
  // Every visibility change (and the initial report) also runs one update, so the element
  // is correct on entry and settles at its edge state on exit.
  const io = new IntersectionObserver(
    ([e]) => {
      attach(e.isIntersecting);
      on();
    },
    { rootMargin: margin },
  );
  io.observe(el);
  return () => {
    io.disconnect();
    attach(false);
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };
}

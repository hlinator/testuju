"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { detectMotionEnv, shouldRunShader } from "@/lib/motion";
import { isLowPower } from "@/lib/device-tier";

const AuroraCanvas = dynamic(() => import("./AuroraCanvas"), { ssr: false });

/** Decides after idle whether to load the WebGL layer at all (never on low-power devices: the photo stays). */
export function AuroraLayer() {
  const [run, setRun] = useState(false);
  useEffect(() => {
    const start = () => setRun(!isLowPower() && shouldRunShader(detectMotionEnv()));
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(start, { timeout: 1500 });
    else setTimeout(start, 600);
  }, []);
  return run ? <AuroraCanvas /> : null;
}

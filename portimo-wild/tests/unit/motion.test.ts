import { describe, it, expect } from "vitest";
import { shouldRunShader } from "@/lib/motion";

describe("shouldRunShader", () => {
  it.each([
    [{ reducedMotion: true, webgl: true, saveData: false }, false],
    [{ reducedMotion: false, webgl: false, saveData: false }, false],
    [{ reducedMotion: false, webgl: true, saveData: true }, false],
    [{ reducedMotion: false, webgl: true, saveData: false }, true],
  ])("%o -> %s", (env, expected) => expect(shouldRunShader(env)).toBe(expected));
});

import { isSoftwareRenderer } from "@/lib/motion";
describe("isSoftwareRenderer", () => {
  it("flags CPU rasterisers", () => {
    for (const r of ["Google SwiftShader", "ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero)), SwiftShader driver)", "llvmpipe (LLVM 15.0.7, 256 bits)", "Microsoft Basic Render Driver"])
      expect(isSoftwareRenderer(r)).toBe(true);
  });
  it("accepts real GPUs and unknown names", () => {
    for (const r of ["ANGLE (NVIDIA, NVIDIA GeForce RTX 3060 Direct3D11 vs_5_0 ps_5_0, D3D11)", "Apple M2", ""]) expect(isSoftwareRenderer(r)).toBe(false);
  });
});

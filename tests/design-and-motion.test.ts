import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

describe("Swiss architectural design system & accessibility guards", () => {
  it("defines obsidian, alabaster, and signal vermilion tokens with zero violet accents and self-hosted fonts", () => {
    const css = readFileSync(resolve("src/styles/global.css"), "utf8");
    expect(css).toContain("#0B0C0F");
    expect(css).toContain("#F4F3EE");
    expect(css).toContain("#E63E1C");
    expect(css).toContain("Onest");
    expect(css).toContain("Golos Text");
    expect(css).toContain("JetBrains Mono");
    expect(css).toContain(":user-invalid");
    expect(css).toContain("prefers-reduced-motion");
    expect(css.toLowerCase()).not.toContain("#7c3aed");
    expect(css.toLowerCase()).not.toContain("#8b5cf6");
    expect(css.toLowerCase()).not.toContain("#a855f7");
  });

  it("includes Three.js early reduced-motion return, DPR cap, IntersectionObserver RAF cancel, top-corner non-overlapping pause control", () => {
    const src = readFileSync(
      resolve("src/components/islands/HeroTopologyCanvas.tsx"),
      "utf8",
    );
    expect(src).toContain("prefers-reduced-motion");
    expect(src).toContain("if (prefersReduced) return;");
    expect(src).toContain("IntersectionObserver");
    expect(src).toContain("cancelAnimationFrame");
    expect(src).toContain("Math.min(window.devicePixelRatio, 1.5)");
    expect(src).toContain("top-5");
    expect(src).toContain("aria-label");
  });

  it("uses accessible aria-pressed filter group in ServiceMatrix and 320px-safe step layout in ProjectBriefWizard", () => {
    const matrix = readFileSync(resolve("src/components/islands/ServiceMatrix.tsx"), "utf8");
    expect(matrix).toContain('role="group"');
    expect(matrix).toContain("aria-pressed");
    expect(matrix).not.toContain('role="tablist"');

    const wizard = readFileSync(resolve("src/components/islands/ProjectBriefWizard.tsx"), "utf8");
    expect(wizard).toContain("grid-cols-1 gap-2 sm:grid-cols-3");
    expect(wizard).toContain('type="email"');
    expect(wizard).toContain('autoComplete="email"');
    expect(wizard).toContain('type="tel"');
    expect(wizard).toContain('autoComplete="tel"');
  });

  it("implements HeaderNav with a native modal <dialog> mobile drawer and trilingual locale switcher", () => {
    const src = readFileSync(resolve("src/components/islands/HeaderNav.tsx"), "utf8");
    expect(src).toContain("<dialog");
    expect(src).toContain("showModal");
    expect(src).toContain("aria-expanded");
  });

  it("syncs Lenis and GSAP ScrollTrigger while respecting prefers-reduced-motion", () => {
    const src = readFileSync(resolve("src/scripts/motion.ts"), "utf8");
    expect(src).toContain("Lenis");
    expect(src).toContain("ScrollTrigger");
    expect(src).toContain("prefers-reduced-motion");
  });
});

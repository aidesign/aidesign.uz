import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface HeroTopologyCanvasProps {
  pauseLabel: string;
  playLabel: string;
}

const VERTEX_SHADER = `
  uniform float uTime;
  uniform vec2 uPointer;
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float waveA = sin(pos.x * 1.15 + uTime * 0.42) * cos(pos.y * 0.95 + uTime * 0.28) * 0.36;
    float waveB = sin((pos.x * 0.55 - pos.y * 0.72) + uTime * 0.31) * 0.22;
    float dist = length(uv - uPointer);
    float pointerLift = exp(-dist * 4.2) * 0.42;

    float elevation = waveA + waveB + pointerLift;
    pos.z += elevation;
    vElevation = elevation;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    float contour = abs(fract(vElevation * 6.5) - 0.5);
    float contourLine = 1.0 - smoothstep(0.0, 0.065, contour);

    vec2 grid = abs(fract(vUv * 18.0 - 0.5) - 0.5) / fwidth(vUv * 18.0);
    float gridLine = 1.0 - min(min(grid.x, grid.y), 1.0);

    vec3 obsidian = vec3(0.043, 0.047, 0.059);
    vec3 steel = vec3(0.24, 0.27, 0.34);
    vec3 vermilion = vec3(0.902, 0.243, 0.110);

    float ridgeMask = smoothstep(0.18, 0.62, vElevation);
    vec3 lineColor = mix(steel, vermilion, ridgeMask * 0.85);

    vec3 color = obsidian;
    color = mix(color, steel * 0.55, gridLine * 0.26);
    color = mix(color, lineColor, contourLine * 0.78);

    float edgeFade = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x)
                   * smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
    color = mix(obsidian, color, edgeFade);

    gl_FragColor = vec4(color, 0.92);
  }
`;

export default function HeroTopologyCanvas({
  pauseLabel,
  playLabel,
}: HeroTopologyCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef<boolean>(false);
  const syncLoopRef = useRef<(() => void) | null>(null);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [webglReady, setWebglReady] = useState<boolean>(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    renderer.domElement.setAttribute("aria-hidden", "true");
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      100,
    );
    camera.position.set(0, -2.5, 4.6);
    camera.lookAt(0, 0.2, 0);

    const geometry = new THREE.PlaneGeometry(11.5, 7.2, 96, 64);
    const uniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0.55, 0.5) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = -0.34;
    scene.add(mesh);

    let isVisible = true;
    let frameId: number | null = null;
    let elapsed = 0;
    let lastTs = performance.now();
    const targetPointer = new THREE.Vector2(0.55, 0.5);

    const stopLoop = () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
    };

    const animate = (now: number) => {
      if (!isVisible || document.hidden || pausedRef.current) {
        frameId = null;
        return;
      }

      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      elapsed += dt;
      uniforms.uTime.value = elapsed;
      uniforms.uPointer.value.lerp(targetPointer, 0.06);
      renderer?.render(scene, camera);
      frameId = window.requestAnimationFrame(animate);
    };

    const syncLoop = () => {
      if (isVisible && !document.hidden && !pausedRef.current) {
        if (frameId === null) {
          lastTs = performance.now();
          frameId = window.requestAnimationFrame(animate);
        }
      } else {
        stopLoop();
      }
    };

    syncLoopRef.current = syncLoop;
    renderer.render(scene, camera);
    setWebglReady(true);
    syncLoop();

    const onPointerMove = (e: PointerEvent) => {
      if (pausedRef.current) return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetPointer.set(
        THREE.MathUtils.clamp((e.clientX - rect.left) / rect.width, 0, 1),
        THREE.MathUtils.clamp(1 - (e.clientY - rect.top) / rect.height, 0, 1),
      );
    };

    const onResize = () => {
      if (!renderer || !container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    };

    const onVisibilityChange = () => {
      syncLoop();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        syncLoop();
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      syncLoopRef.current = null;
      stopLoop();
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      geometry.dispose();
      material.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const togglePause = () => {
    const next = !pausedRef.current;
    pausedRef.current = next;
    setIsPaused(next);
    syncLoopRef.current?.();
  };

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Crisp immediate SVG architectural grid fallback — always visible at 0ms */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-35"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <pattern id="archGrid" width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M 72 0 L 0 0 0 72" stroke="#262B38" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="1440" height="900" fill="url(#archGrid)" />
        <path
          d="M0 640 C 310 560, 560 720, 880 610 C 1120 530, 1280 590, 1440 520"
          stroke="#E63E1C"
          strokeOpacity="0.45"
          strokeWidth="1.25"
        />
        <path
          d="M0 710 C 360 630, 620 790, 940 680 C 1180 600, 1320 640, 1440 590"
          stroke="#3E4658"
          strokeWidth="1"
        />
      </svg>

      {/* Three.js WebGL topology mount */}
      <div
        ref={containerRef}
        className={`absolute inset-0 transition-opacity duration-500 ${webglReady ? "opacity-100" : "opacity-0"}`}
      />

      {/* Gradient readability scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0B0C0F] via-[#0B0C0F]/55 to-[#0B0C0F]/70"
      />

      {/* WCAG 2.2.2 Pause / Play ambient canvas motion control (top-right, clear of hero & bottom bar) */}
      {webglReady && (
        <div className="pointer-events-auto absolute top-5 right-5 z-20 sm:right-8">
          <button
            type="button"
            onClick={togglePause}
            aria-label={isPaused ? playLabel : pauseLabel}
            className="inline-flex min-h-11 items-center gap-2 rounded border border-[#2B303E] bg-[#0B0C0F]/85 px-3 py-2 font-mono text-xs text-[#C7CBD4] backdrop-blur-sm transition-colors hover:border-[#F4F3EE] hover:text-[#F4F3EE]"
          >
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full ${isPaused ? "bg-[#6E7482]" : "bg-[#E63E1C]"}`}
            />
            <span className="hidden sm:inline">{isPaused ? playLabel : pauseLabel}</span>
          </button>
        </div>
      )}
    </div>
  );
}

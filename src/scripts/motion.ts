import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;
let activeContext: gsap.Context | null = null;

export function destroyMotion(): void {
  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }
  if (activeLenis) {
    activeLenis.destroy();
    activeLenis = null;
  }
  if (activeContext) {
    activeContext.revert();
    activeContext = null;
  }
}

export function initMotion(): void {
  if (typeof window === "undefined") return;

  destroyMotion();

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    return;
  }

  // Smooth scrolling via Lenis synced to GSAP's RAF ticker
  activeLenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.2,
  });

  activeLenis.on("scroll", ScrollTrigger.update);

  tickerCallback = (time: number) => {
    activeLenis?.raf(time * 1000);
  };
  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  activeContext = gsap.context(() => {
    const heroEls = document.querySelectorAll<HTMLElement>("[data-hero-enter]");
    if (heroEls.length > 0) {
      gsap.from(heroEls, {
        y: 20,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }

    const revealBlocks = document.querySelectorAll<HTMLElement>("[data-reveal]");
    revealBlocks.forEach((el) => {
      gsap.from(el, {
        y: 18,
        opacity: 0,
        duration: 0.65,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    });
  });
}

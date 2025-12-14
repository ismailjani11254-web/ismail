"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { featuredItems, type FeaturedItem } from "@/content/featured";

function chunk<T>(items: readonly T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mediaQuery.matches);
    onChange();

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", onChange);
      return () => mediaQuery.removeEventListener("change", onChange);
    }

    mediaQuery.addListener(onChange);
    return () => mediaQuery.removeListener(onChange);
  }, []);

  return reduced;
}

type TiltApi = {
  rotateXTo: (value: number) => void;
  rotateYTo: (value: number) => void;
  zTo: (value: number) => void;
  scaleTo: (value: number) => void;
  glowTo: (value: number) => void;
};

function FeaturedCubeCard({ item, reducedMotion }: { item: FeaturedItem; reducedMotion: boolean }) {
  const baseRotation = useMemo(() => ({ x: -18, y: 22 }), []);

  const cubeRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const particlesRef = useRef<HTMLDivElement | null>(null);
  const tiltApiRef = useRef<TiltApi | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const cube = cubeRef.current;
    const glow = glowRef.current;
    if (!cube || !glow) return;

    gsap.set(cube, {
      rotateX: baseRotation.x,
      rotateY: baseRotation.y,
      transformPerspective: 1200,
      transformStyle: "preserve-3d",
    });

    gsap.set(glow, { opacity: 0 });

    const rotateXTo = gsap.quickTo(cube, "rotateX", {
      duration: 0.35,
      ease: "power3.out",
    });

    const rotateYTo = gsap.quickTo(cube, "rotateY", {
      duration: 0.35,
      ease: "power3.out",
    });

    const zTo = gsap.quickTo(cube, "z", {
      duration: 0.35,
      ease: "power3.out",
    });

    const scaleTo = gsap.quickTo(cube, "scale", {
      duration: 0.25,
      ease: "power3.out",
    });

    const glowTo = gsap.quickTo(glow, "opacity", {
      duration: 0.25,
      ease: "power2.out",
    });

    tiltApiRef.current = {
      rotateXTo,
      rotateYTo,
      zTo,
      scaleTo,
      glowTo,
    };

    return () => {
      tiltApiRef.current = null;
    };
  }, [baseRotation, reducedMotion]);

  const spawnParticles = (x: number, y: number) => {
    if (reducedMotion) return;

    const root = particlesRef.current;
    if (!root) return;

    const count = 10;

    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "featured-particle";
      p.style.left = `${x}px`;
      p.style.top = `${y}px`;
      p.style.background = item.accent;

      root.appendChild(p);

      const dx = gsap.utils.random(-48, 48, 1);
      const dy = gsap.utils.random(-48, 48, 1);
      const scale = gsap.utils.random(0.6, 1.1, 0.01);

      gsap.fromTo(
        p,
        { x: 0, y: 0, opacity: 1, scale },
        {
          x: dx,
          y: dy,
          opacity: 0,
          scale: 0,
          duration: 0.85,
          ease: "power2.out",
          onComplete: () => p.remove(),
        },
      );
    }
  };

  const enter = (x: number, y: number, w: number, h: number) => {
    const api = tiltApiRef.current;
    if (!api) return;

    api.scaleTo(1.04);
    api.zTo(26);
    api.glowTo(1);

    const px = x / w - 0.5;
    const py = y / h - 0.5;
    api.rotateXTo(baseRotation.x + py * -10);
    api.rotateYTo(baseRotation.y + px * 14);
  };

  const move = (clientX: number, clientY: number, rect: DOMRect) => {
    const api = tiltApiRef.current;
    if (!api) return;

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;

    api.rotateXTo(baseRotation.x + py * -14);
    api.rotateYTo(baseRotation.y + px * 18);
  };

  const leave = () => {
    const api = tiltApiRef.current;
    if (!api) return;

    api.rotateXTo(baseRotation.x);
    api.rotateYTo(baseRotation.y);
    api.zTo(0);
    api.scaleTo(1);
    api.glowTo(0);
  };

  return (
    <a
      href={item.href}
      data-featured-card
      className="group relative block outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
      style={{ "--accent": item.accent } as CSSProperties}
      onPointerEnter={(e) => {
        if (reducedMotion) return;

        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        enter(x, y, rect.width, rect.height);
        spawnParticles(x, y);
      }}
      onPointerMove={(e) => {
        if (reducedMotion) return;

        const rect = e.currentTarget.getBoundingClientRect();
        move(e.clientX, e.clientY, rect);
      }}
      onPointerLeave={() => leave()}
      onFocus={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        enter(rect.width / 2, rect.height / 2, rect.width, rect.height);
        spawnParticles(rect.width / 2, rect.height / 2);
      }}
      onBlur={() => leave()}
      aria-label={`${item.title} (${item.category})`}
    >
      <div className="featured-cube-shell">
        <div ref={cubeRef} className="featured-cube">
          <div className="featured-face featured-face-front">
            <div className="flex h-full flex-col justify-between rounded-[1.5rem] p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10">
                  <Image
                    src={item.iconSrc}
                    width={28}
                    height={28}
                    alt=""
                    className="h-7 w-7"
                  />
                </div>
                <div>
                  <div className="text-sm font-medium tracking-wide text-white/70">
                    {item.category}
                  </div>
                  <div className="text-lg font-semibold tracking-tight text-white">
                    {item.title}
                  </div>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-white/70">
                {item.summary}
              </p>
            </div>
          </div>

          <div className="featured-face featured-face-back" aria-hidden />
          <div className="featured-face featured-face-right" aria-hidden />
          <div className="featured-face featured-face-left" aria-hidden />
          <div className="featured-face featured-face-top" aria-hidden />
          <div className="featured-face featured-face-bottom" aria-hidden />

          <div ref={glowRef} className="featured-glow" aria-hidden />
          <div ref={particlesRef} className="featured-particles" aria-hidden />
        </div>
      </div>

      <span className="pointer-events-none absolute inset-0 rounded-[1.75rem] opacity-0 ring-1 ring-white/10 transition-opacity duration-300 group-hover:opacity-100" />
    </a>
  );
}

export default function FeaturedShowcase() {
  const reducedMotion = usePrefersReducedMotion();

  const sectionRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const pagesRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<Array<HTMLDivElement | null>>([]);

  const rows = useMemo(() => chunk(featuredItems, 3), []);

  useEffect(() => {
    if (reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const pin = pinRef.current;
    const pages = pagesRef.current;
    if (!section || !pin || !pages) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const pagesTween = gsap.to(pages, {
          y: () => {
            const overflow = pages.scrollHeight - pin.clientHeight;
            return overflow > 0 ? -overflow : 0;
          },
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            start: "top top",
            end: () => {
              const overflow = pages.scrollHeight - pin.clientHeight;
              return `+=${Math.max(1, overflow)}`;
            },
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        rowRefs.current.forEach((row) => {
          if (!row) return;

          const cards = row.querySelectorAll<HTMLElement>("[data-featured-card]");

          gsap.fromTo(
            cards,
            { autoAlpha: 0, y: 42, rotateX: -12, scale: 0.92 },
            {
              autoAlpha: 1,
              y: 0,
              rotateX: 0,
              scale: 1,
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.12,
              scrollTrigger: {
                trigger: row,
                start: "top 70%",
                end: "bottom 30%",
                containerAnimation: pagesTween,
                toggleActions: "play reverse play reverse",
              },
            },
          );
        });

        return () => {
          pagesTween.scrollTrigger?.kill();
          pagesTween.kill();
        };
      });

      mm.add("(max-width: 767px)", () => {
        rowRefs.current.forEach((row) => {
          if (!row) return;

          const cards = row.querySelectorAll<HTMLElement>("[data-featured-card]");

          gsap.fromTo(
            cards,
            { autoAlpha: 0, y: 24, scale: 0.98 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.7,
              ease: "power3.out",
              stagger: 0.08,
              scrollTrigger: {
                trigger: row,
                start: "top 80%",
                once: true,
              },
            },
          );
        });
      });

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, [reducedMotion, rows.length]);

  return (
    <section
      ref={sectionRef}
      aria-label="Featured apps and games"
      className="relative overflow-hidden bg-zinc-950 text-zinc-50"
    >
      <div className="pointer-events-none absolute inset-0 opacity-80">
        <div className="absolute -left-32 -top-40 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute -right-40 top-48 h-[28rem] w-[28rem] rounded-full bg-fuchsia-400/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-lime-400/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-widest text-white/60">
            FEATURED SHOWCASE
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            ISA apps & games — rendered with depth, neon edges, and scroll-driven motion
          </h2>
          <p className="mt-4 text-pretty text-sm leading-relaxed text-white/70 sm:text-base">
            Data-driven cards with 3D transforms, GSAP ScrollTrigger pinning, and
            micro-interactions tuned for performance.
          </p>
        </div>

        <div ref={pinRef} className="featured-pin mt-14">
          <div ref={pagesRef} className="featured-pages space-y-10">
            {rows.map((row, idx) => {
              const rowKey = row.map((i) => i.id).join("-");

              return (
                <div
                  key={rowKey}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  className="featured-row grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {row.map((item) => (
                    <FeaturedCubeCard
                      key={item.id}
                      item={item}
                      reducedMotion={reducedMotion}
                    />
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-3 text-xs text-white/60">
          <span className="rounded-full bg-white/5 px-3 py-1 ring-1 ring-white/10">
            Keyboard focusable
          </span>
          <span className="rounded-full bg-white/5 px-3 py-1 ring-1 ring-white/10">
            Prefers-reduced-motion aware
          </span>
          <span className="rounded-full bg-white/5 px-3 py-1 ring-1 ring-white/10">
            ScrollTrigger pin + scrub
          </span>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useLayoutEffect, useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import DeviceCanvas from "@/components/3d/DeviceCanvas";
import { ValueTag } from "@/components/ui/ValueTag";

gsap.registerPlugin(ScrollTrigger);

function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] backdrop-blur">
      <div className="text-xs font-medium tracking-wide text-white/60">
        {label}
      </div>
      <div className="mt-2 text-2xl font-semibold text-white">{value}</div>
      <div className="mt-1 text-xs text-white/50">{hint}</div>
    </div>
  );
}

export default function AboutMission() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const scroller =
        document.querySelector<HTMLElement>("[data-scroll-container]") ??
        undefined;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          scroller,
          start: "top 72%",
          toggleActions: "play none none reverse",
        },
        defaults: { ease: "power3.out" },
      });

      tl.from("[data-mission-anim='kicker']", {
        y: 12,
        opacity: 0,
        duration: 0.5,
      })
        .from(
          "[data-mission-anim='title']",
          {
            y: 18,
            opacity: 0,
            duration: 0.65,
          },
          "<0.05",
        )
        .from(
          "[data-mission-anim='copy']",
          {
            y: 14,
            opacity: 0,
            duration: 0.55,
          },
          "<0.15",
        )
        .from(
          "[data-mission-anim='tags'] > *",
          {
            y: 10,
            opacity: 0,
            stagger: 0.06,
            duration: 0.45,
          },
          "<0.05",
        )
        .from(
          "[data-mission-anim='stat']",
          {
            y: 16,
            opacity: 0,
            stagger: 0.08,
            duration: 0.55,
          },
          "<0.15",
        )
        .from(
          "[data-mission-anim='device']",
          {
            y: 18,
            opacity: 0,
            scale: 0.98,
            duration: 0.75,
          },
          "<0.1",
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-scroll-section
      className="relative overflow-hidden bg-zinc-950 py-20 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
      >
        <div className="absolute -left-24 top-12 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-6 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-8">
          <div>
            <div
              data-mission-anim="kicker"
              className="text-xs font-semibold tracking-[0.22em] text-cyan-200/80"
            >
              MISSION
            </div>
            <h2
              data-mission-anim="title"
              className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
            >
              Build immersive play that feels effortless — and belongs to everyone.
            </h2>
            <p
              data-mission-anim="copy"
              className="mt-5 max-w-xl text-base leading-relaxed text-white/70"
            >
              ISA is designed to make high‑fidelity experiences fast to learn and
              fun to master. We obsess over latency, legibility, and social
              connection so creators can ship worlds that are welcoming by
              default.
            </p>
          </div>

          <div
            data-mission-anim="tags"
            className="flex flex-wrap gap-3"
          >
            <ValueTag variant="cyan">Accessibility‑first</ValueTag>
            <ValueTag variant="violet">Performance‑obsessed</ValueTag>
            <ValueTag variant="lime">Creator tools</ValueTag>
            <ValueTag variant="magenta">Community‑powered</ValueTag>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div data-mission-anim="stat">
              <StatCard
                label="Target latency"
                value="< 20ms"
                hint="Input to action"
              />
            </div>
            <div data-mission-anim="stat">
              <StatCard
                label="Framerate"
                value="90fps"
                hint="Comfort by default"
              />
            </div>
            <div data-mission-anim="stat">
              <StatCard
                label="Community"
                value="Global"
                hint="Always on"
              />
            </div>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            data-scroll
            data-speed="1.3"
            data-scroll-speed="1.3"
            className="pointer-events-none absolute -left-10 top-10 h-16 w-16 rounded-2xl bg-gradient-to-br from-cyan-400/40 to-fuchsia-500/20 blur-[1px]"
          />
          <div
            aria-hidden="true"
            data-scroll
            data-speed="-1.15"
            data-scroll-speed="-1.15"
            className="pointer-events-none absolute -right-10 bottom-8 h-24 w-24 rounded-full bg-violet-500/20 blur-2xl"
          />

          <div
            data-mission-anim="device"
            className="relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,0.06)] backdrop-blur"
          >
            <DeviceCanvas className="cursor-grab active:cursor-grabbing" />
          </div>
          <p className="mt-4 text-xs text-white/50">
            Tip: Drag the device to explore the controls.
          </p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useLayoutEffect, useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Testimonial = {
  name: string;
  role: string;
  quote: string;
  accent: "cyan" | "magenta" | "lime" | "violet";
};

const testimonials: Testimonial[] = [
  {
    name: "Ari S.",
    role: "Indie creator",
    quote:
      "The onboarding is the first time my friends didn’t bounce. Everything feels obvious — in a good way.",
    accent: "cyan",
  },
  {
    name: "Naya K.",
    role: "Community moderator",
    quote:
      "Neon UI, readable text, and real accessibility defaults. It’s rare to see design that respects players.",
    accent: "violet",
  },
  {
    name: "Milo D.",
    role: "Prototype builder",
    quote:
      "We shipped a playable build in a weekend. The performance budget is clear and the tools don’t fight you.",
    accent: "lime",
  },
  {
    name: "Jae P.",
    role: "Motion designer",
    quote:
      "Scroll animations feel like a soundtrack. The platform’s visual language is consistent without being stiff.",
    accent: "magenta",
  },
  {
    name: "Rin T.",
    role: "Playtester",
    quote:
      "I can tell when something was tuned. Movement is smooth and the feedback makes me want to keep going.",
    accent: "cyan",
  },
  {
    name: "Omar V.",
    role: "Tournament organizer",
    quote:
      "The community tools scale. We’re finally able to run events without duct-taping five different services.",
    accent: "violet",
  },
];

const cardGlowClass: Record<Testimonial["accent"], string> = {
  cyan: "from-cyan-400/35 to-cyan-400/0",
  magenta: "from-fuchsia-400/35 to-fuchsia-400/0",
  lime: "from-lime-300/35 to-lime-300/0",
  violet: "from-violet-400/35 to-violet-400/0",
};

const avatarGradientClass: Record<Testimonial["accent"], string> = {
  cyan: "from-cyan-300/80 to-violet-500/40",
  magenta: "from-fuchsia-300/80 to-cyan-400/35",
  lime: "from-lime-200/80 to-cyan-400/35",
  violet: "from-violet-300/80 to-fuchsia-400/35",
};

const assetGradientClass: Record<Testimonial["accent"], string> = {
  cyan: "from-cyan-400/25 to-violet-500/10",
  magenta: "from-fuchsia-400/25 to-cyan-400/10",
  lime: "from-lime-300/25 to-violet-400/10",
  violet: "from-violet-400/25 to-fuchsia-400/10",
};

function Avatar({ initials, accent }: { initials: string; accent: string }) {
  return (
    <div
      aria-hidden="true"
      className={`grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br ${accent} text-xs font-semibold text-white ring-1 ring-white/15`}
    >
      {initials}
    </div>
  );
}

function ControllerAsset({ accent }: { accent: string }) {
  return (
    <div
      aria-hidden="true"
      className="relative h-10 w-20 rounded-full border border-white/15 bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] backdrop-blur"
    >
      <div
        className={`absolute inset-0 rounded-full bg-gradient-to-br ${accent} opacity-60`}
      />
      <div className="absolute left-3 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-white/70" />
      <div className="absolute right-3 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-white/70" />
    </div>
  );
}

export default function CommunityTestimonials() {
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
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        defaults: { ease: "power3.out" },
      });

      tl.from("[data-community-anim='kicker']", {
        opacity: 0,
        y: 10,
        duration: 0.5,
      })
        .from(
          "[data-community-anim='title']",
          {
            opacity: 0,
            y: 16,
            duration: 0.6,
          },
          "<0.1",
        )
        .from(
          "[data-community-anim='copy']",
          {
            opacity: 0,
            y: 12,
            duration: 0.5,
          },
          "<0.15",
        )
        .from(
          "[data-community-anim='card']",
          {
            opacity: 0,
            y: 18,
            stagger: 0.08,
            duration: 0.65,
          },
          "<0.1",
        )
        .from(
          "[data-community-anim='asset-inner']",
          {
            opacity: 0,
            scale: 0.96,
            duration: 0.7,
            stagger: 0.06,
          },
          "<0.1",
        );

      (gsap.utils.toArray("[data-community-float]") as HTMLElement[]).forEach(
        (el, i) => {
          gsap.to(el, {
            y: i % 2 === 0 ? -14 : 14,
            duration: 3.2 + i * 0.2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-scroll-section
      className="relative overflow-hidden bg-zinc-950 pb-24 pt-10 text-white sm:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
      >
        <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-500/15 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <div className="relative">
          <div
            aria-hidden="true"
            data-scroll
            data-speed="1.15"
            data-scroll-speed="1.15"
            className="pointer-events-none absolute -right-8 top-6"
          >
            <div data-community-anim="asset-inner">
              <div
                data-community-float
                className={`h-20 w-20 rounded-3xl bg-gradient-to-br ${assetGradientClass.magenta} ring-1 ring-white/10 backdrop-blur`}
              />
            </div>
          </div>
          <div
            aria-hidden="true"
            data-scroll
            data-speed="-1.25"
            data-scroll-speed="-1.25"
            className="pointer-events-none absolute -left-10 top-24"
          >
            <div data-community-anim="asset-inner">
              <div
                data-community-float
                className={`h-14 w-14 rounded-full bg-gradient-to-br ${assetGradientClass.lime} ring-1 ring-white/10 backdrop-blur`}
              />
            </div>
          </div>

          <div
            aria-hidden="true"
            data-scroll
            data-speed="0.95"
            data-scroll-speed="0.95"
            className="pointer-events-none absolute right-12 top-32"
          >
            <div data-community-anim="asset-inner">
              <div data-community-float className="scale-125">
                <Avatar initials="IS" accent={avatarGradientClass.cyan} />
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            data-scroll
            data-speed="-0.9"
            data-scroll-speed="-0.9"
            className="pointer-events-none absolute left-8 top-44"
          >
            <div data-community-anim="asset-inner">
              <div data-community-float>
                <ControllerAsset accent={assetGradientClass.violet} />
              </div>
            </div>
          </div>

          <div
            data-community-anim="kicker"
            className="text-xs font-semibold tracking-[0.22em] text-fuchsia-200/80"
          >
            COMMUNITY
          </div>
          <h2
            data-community-anim="title"
            className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
          >
            Built with creators — and the people who show up every day.
          </h2>
          <p
            data-community-anim="copy"
            className="mt-5 max-w-2xl text-base leading-relaxed text-white/70"
          >
            Quotes from builders, moderators, and players shaping the ISA
            ecosystem. Hover or focus a card to bring it forward.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <article
              key={`${t.name}-${t.role}`}
              data-community-anim="card"
              className="group relative rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.06)] backdrop-blur transition-transform duration-300 will-change-transform hover:-translate-y-1 hover:scale-[1.02] focus-within:-translate-y-1 focus-within:scale-[1.02]"
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b ${cardGlowClass[t.accent]} opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100`}
              />

              <div className="relative flex items-start gap-3">
                <Avatar
                  initials={t.name
                    .split(" ")
                    .map((p) => p[0])
                    .join("")
                    .slice(0, 2)}
                  accent={avatarGradientClass[t.accent]}
                />

                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white">
                    {t.name}
                  </div>
                  <div className="text-xs text-white/60">{t.role}</div>
                </div>
              </div>

              <p className="relative mt-4 text-sm leading-relaxed text-white/70">
                “{t.quote}”
              </p>

              <button
                type="button"
                className="relative mt-5 inline-flex text-xs font-semibold text-white/70 underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
              >
                Read the thread
              </button>
            </article>
          ))}
        </div>

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            data-scroll
            data-speed="1.4"
            data-scroll-speed="1.4"
            className="pointer-events-none absolute right-3 top-0"
          >
            <div data-community-anim="asset-inner">
              <div
                data-community-float
                className="h-10 w-16 rounded-[1.25rem] border border-white/15 bg-white/5 backdrop-blur"
              />
            </div>
          </div>
          <div
            aria-hidden="true"
            data-scroll
            data-speed="-1.35"
            data-scroll-speed="-1.35"
            className="pointer-events-none absolute left-0 -top-8"
          >
            <div data-community-anim="asset-inner">
              <div
                data-community-float
                className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${assetGradientClass.cyan} ring-1 ring-white/10 backdrop-blur`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

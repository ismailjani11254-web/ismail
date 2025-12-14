import { NeonButton } from "@/components/ui";

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-isa-hero">
      <div
        className="pointer-events-none absolute inset-0 bg-isa-grid opacity-25"
        aria-hidden="true"
      />

      <section className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center gap-10 px-6 py-24">
        <div className="max-w-3xl space-y-6">
          <p className="text-fluid-xs font-exo2 tracking-[0.35em] text-isa-muted uppercase">
            ISA Framework
          </p>

          <h1 className="text-fluid-3xl font-display leading-[0.95] text-isa-white">
            Motion-first, neon-soaked, immersive web foundations.
          </h1>

          <p className="text-fluid-base leading-relaxed text-isa-muted">
            GSAP + ScrollTrigger, Three.js, Spline, and Locomotive Scroll—wired up
            and ready for the next sections.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <NeonButton className="cursor-neon">Explore</NeonButton>
          <NeonButton variant="outline" className="cursor-neon">
            View Components
          </NeonButton>
        </div>
      </section>
    </main>
  );
}

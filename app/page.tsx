import AboutMission from "@/components/sections/AboutMission";
import CommunityTestimonials from "@/components/sections/CommunityTestimonials";
import SmoothScroll from "@/components/smooth-scroll/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll className="min-h-screen bg-zinc-950 text-white">
      <header
        data-scroll-section
        className="relative overflow-hidden border-b border-white/10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
        >
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />
          <div className="absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl" />
        </div>

        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <p className="text-xs font-semibold tracking-[0.22em] text-white/60">
            ISA / MISSION + COMMUNITY
          </p>
          <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Neon‑clear stories. Controller‑smooth interactions.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
            Scroll to see mission copy animate in, floating parallax assets driven
            by Locomotive, and testimonials that respond on hover.
          </p>
        </div>
      </header>

      <main>
        <AboutMission />
        <CommunityTestimonials />
      </main>

      <footer data-scroll-section className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-10 text-xs text-white/50">
          ISA — Mission &amp; Community demo.
        </div>
      </footer>
    </SmoothScroll>
  );
}

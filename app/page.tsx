import FeaturedShowcase from "@/components/sections/FeaturedShowcase";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <main>
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 opacity-70">
            <div className="absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
            <div className="absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-fuchsia-400/10 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-28">
            <p className="text-sm font-medium tracking-widest text-white/60">
              ISA PORTFOLIO
            </p>
            <h1 className="mt-5 max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              Featured apps & games with scroll-triggered 3D motion
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-white/70">
              A GSAP-driven showcase section built to be data-first, responsive, and
              accessible.
            </p>
          </div>
        </section>

        <FeaturedShowcase />

        <footer className="border-t border-white/10 py-10">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 text-xs text-white/60">
            <span>© {new Date().getFullYear()} ISA</span>
            <span>Built with Next.js, Tailwind, and GSAP</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

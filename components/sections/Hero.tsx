"use client";

import { AnimatedBackground } from "../ui/AnimatedBackground";

export function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      data-scroll-section
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-indigo-950 to-black overflow-hidden"
    >
      <AnimatedBackground variant="particles" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div data-scroll data-scroll-speed="2">
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-white tracking-tight mb-6">
            Welcome to the{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              ISA Universe
            </span>
          </h1>
        </div>

        <div data-scroll data-scroll-speed="1.5">
          <p className="text-xl sm:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Experience the convergence of innovation, creativity, and technology in a seamless digital ecosystem
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center" data-scroll data-scroll-speed="1">
          <button
            onClick={() => scrollToSection("#cta")}
            className="group relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/50 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-black"
          >
            <span className="relative z-10">Get Started</span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>

          <button
            onClick={() => scrollToSection("#featured")}
            className="group relative px-8 py-4 bg-transparent border-2 border-purple-500 text-purple-400 font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:bg-purple-500/10 hover:shadow-lg hover:shadow-purple-500/30 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-black"
          >
            <span className="relative z-10">Explore Features</span>
          </button>
        </div>

        <div className="mt-24" data-scroll data-scroll-speed="0.5">
          <button
            onClick={() => scrollToSection("#featured")}
            className="animate-bounce text-purple-400 hover:text-purple-300 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-black rounded-full p-2"
            aria-label="Scroll to next section"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

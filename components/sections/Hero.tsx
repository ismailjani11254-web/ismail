"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { NeonParticles } from "@/components/graphics/NeonParticles";
import { SplineScene } from "@/components/graphics/SplineScene";
import { NeonButton } from "@/components/ui/NeonButton";
import { CustomCursor } from "@/components/ui/CustomCursor";

export interface HeroProps {
  headlineId?: string;
  copyId?: string;
  ctasId?: string;
  splineId?: string;
  onExploreClick?: () => void;
  onPlayClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  headlineId = "hero-headline",
  copyId = "hero-copy",
  ctasId = "hero-ctas",
  splineId = "hero-spline",
  onExploreClick,
  onPlayClick,
}) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);
  const floatingIconsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Create GSAP timeline for hero animations
    const tl = gsap.timeline({ defaults: { duration: 0.8 } });

    // Animate headline
    if (headlineRef.current) {
      tl.from(
        headlineRef.current,
        {
          opacity: 0,
          y: 30,
          ease: "power2.out",
        },
        0
      );
    }

    // Animate copy
    if (copyRef.current) {
      tl.from(
        copyRef.current,
        {
          opacity: 0,
          y: 20,
          ease: "power2.out",
        },
        0.2
      );
    }

    // Animate CTAs
    if (ctasRef.current) {
      tl.from(
        ctasRef.current.querySelectorAll("button"),
        {
          opacity: 0,
          y: 20,
          stagger: 0.1,
          ease: "power2.out",
        },
        0.4
      );
    }

    // Animate Spline scene reveal
    const splineElement = heroRef.current?.querySelector(
      `[data-spline-id="${splineId}"]`
    );
    if (splineElement) {
      tl.from(
        splineElement,
        {
          opacity: 0,
          scale: 0.9,
          ease: "power2.out",
        },
        0.2
      );
    }

    // Floating icons bobbing animation
    if (floatingIconsRef.current) {
      const icons = floatingIconsRef.current.querySelectorAll(".floating-icon");
      icons.forEach((icon, index) => {
        gsap.to(icon, {
          y: -20,
          duration: 3 + index * 0.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.3,
        });

        gsap.to(icon, {
          rotation: 360,
          duration: 8 + index,
          repeat: -1,
          ease: "none",
        });
      });
    }
  }, [splineId]);

  const handleExplore = () => {
    if (onExploreClick) {
      onExploreClick();
    } else {
      // Default navigation
      console.log("Explore Apps clicked");
    }
  };

  const handlePlay = () => {
    if (onPlayClick) {
      onPlayClick();
    } else {
      // Default navigation
      console.log("Play Games clicked");
    }
  };

  return (
    <div
      ref={heroRef}
      className="relative w-full min-h-screen overflow-hidden bg-black"
    >
      {/* Background WebGL Canvas */}
      <div className="absolute inset-0 z-0">
        <NeonParticles particleCount={300} />
      </div>

      {/* Custom Cursor Overlay */}
      <CustomCursor isActive={true} />

      {/* Content Stack */}
      <div className="relative z-20 w-full h-screen flex flex-col items-center justify-center px-4">
        {/* Headline */}
        <h1
          ref={headlineRef}
          id={headlineId}
          className="text-6xl md:text-7xl font-bold text-center mb-6 leading-tight"
          style={{
            background: "linear-gradient(135deg, #00ffff, #ff00ff, #00ffff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            textShadow: "0 0 30px rgba(0, 255, 255, 0.5)",
          }}
        >
          Next Generation Experience
        </h1>

        {/* Copy */}
        <p
          ref={copyRef}
          id={copyId}
          className="text-xl md:text-2xl text-cyan-300 text-center max-w-2xl mb-12 font-light"
        >
          Immerse yourself in interactive 3D worlds powered by cutting-edge
          WebGL technology and neon-infused aesthetics.
        </p>

        {/* Spline Scene Container */}
        <div
          data-spline-id={splineId}
          className="relative w-full max-w-4xl h-64 md:h-80 mb-12"
          style={{
            perspective: "1000px",
          }}
        >
          <div className="absolute inset-0 rounded-2xl overflow-hidden border-2 border-cyan-400/30"
            style={{
              boxShadow:
                "0 0 30px rgba(0, 255, 255, 0.3), inset 0 0 20px rgba(0, 255, 255, 0.1)",
            }}
          >
            <SplineScene
              scene="https://prod.spline.design/8nYRbFa0ZqS15eHk/scene.splinecode"
              className="w-full h-full"
            />
          </div>
        </div>

        {/* CTA Buttons */}
        <div
          ref={ctasRef}
          id={ctasId}
          className="flex flex-col sm:flex-row gap-6 mt-8"
        >
          <NeonButton
            glowColor="cyan"
            onClick={handleExplore}
            className="px-10 py-4 text-lg font-bold"
          >
            Explore Apps
          </NeonButton>
          <NeonButton
            glowColor="purple"
            onClick={handlePlay}
            className="px-10 py-4 text-lg font-bold"
          >
            Play Games
          </NeonButton>
        </div>

        {/* Floating Icons/Mockups */}
        <div
          ref={floatingIconsRef}
          className="absolute inset-0 pointer-events-none flex items-center justify-around opacity-20"
        >
          <div className="floating-icon text-6xl">📱</div>
          <div className="floating-icon text-6xl">🎮</div>
          <div className="floating-icon text-6xl">🌐</div>
        </div>
      </div>

      {/* Gradient Orbs for Visual Enhancement */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl z-10 pointer-events-none" />
    </div>
  );
};

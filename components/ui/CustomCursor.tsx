"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export interface CustomCursorProps {
  isActive?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  element?: HTMLElement;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({
  isActive = true,
}) => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!isActive) return;

    const cursor = cursorRef.current;
    const trail = trailRef.current;

    if (!cursor || !trail) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;

      gsap.to(cursor, {
        left: e.clientX,
        top: e.clientY,
        duration: 0.1,
        ease: "power2.out",
      });

      // Create particle burst
      if (Math.random() > 0.7) {
        const particle: Particle = {
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 4,
          vy: (Math.random() - 0.5) * 4,
          life: 1,
        };

        const particleEl = document.createElement("div");
        particleEl.className =
          "fixed w-1 h-1 rounded-full pointer-events-none";
        const colors = ["bg-cyan-400", "bg-purple-400", "bg-pink-400"];
        particleEl.classList.add(colors[Math.floor(Math.random() * 3)]);
        particleEl.style.left = particle.x + "px";
        particleEl.style.top = particle.y + "px";
        particleEl.style.boxShadow = `0 0 10px ${
          colors[Math.floor(Math.random() * 3)].includes("cyan")
            ? "cyan"
            : "purple"
        }`;

        trail.appendChild(particleEl);
        particle.element = particleEl;
        particlesRef.current.push(particle);
      }
    };

    const handleMouseEnter = () => {
      gsap.to(cursor, { opacity: 1, duration: 0.3 });
    };

    const handleMouseLeave = () => {
      gsap.to(cursor, { opacity: 0, duration: 0.3 });
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);

    // Animation loop for particles
    const animateParticles = () => {
      particlesRef.current = particlesRef.current.filter((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.1; // gravity
        particle.life -= 0.02;

        if (particle.element) {
          particle.element.style.left = particle.x + "px";
          particle.element.style.top = particle.y + "px";
          particle.element.style.opacity = particle.life.toString();
        }

        if (particle.life <= 0 && particle.element) {
          trail.removeChild(particle.element);
          return false;
        }

        return true;
      });

      requestAnimationFrame(animateParticles);
    };

    animateParticles();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isActive]);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed w-6 h-6 pointer-events-none z-50 opacity-0"
        style={{
          transform: "translate(-50%, -50%)",
        }}
      >
        <div className="w-full h-full border-2 border-cyan-400 rounded-full shadow-lg"
          style={{
            boxShadow: "0 0 15px rgba(0, 255, 255, 0.8), inset 0 0 10px rgba(0, 255, 255, 0.3)",
          }}
        />
        <div className="absolute inset-2 border border-purple-400 rounded-full"
          style={{
            boxShadow: "0 0 10px rgba(255, 0, 255, 0.6)",
          }}
        />
      </div>
      <div ref={trailRef} className="fixed inset-0 pointer-events-none z-40" />
    </>
  );
};

"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

import type LocomotiveScroll from "locomotive-scroll";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let loco: LocomotiveScroll | null = null;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let refreshListener: (() => void) | null = null;
    let killed = false;

    (async () => {
      const LocomotiveScroll = (await import("locomotive-scroll")).default;
      if (killed) return;

      const locoInstance = new LocomotiveScroll({
        el: container,
        smooth: !prefersReducedMotion,
        lerp: 0.08,
        smartphone: { smooth: !prefersReducedMotion },
        tablet: { smooth: !prefersReducedMotion },
      });
      loco = locoInstance;

      locoInstance.on("scroll", ScrollTrigger.update);

      const getScrollY = () => locoInstance.scroll.instance.scroll.y;

      ScrollTrigger.scrollerProxy(container, {
        scrollTop(value) {
          if (typeof value === "number") {
            locoInstance.scrollTo(value, { duration: 0, disableLerp: true });
          }

          return getScrollY();
        },
        getBoundingClientRect() {
          return {
            top: 0,
            left: 0,
            width: window.innerWidth,
            height: window.innerHeight,
          };
        },
        pinType: prefersReducedMotion ? "fixed" : "transform",
      });

      ScrollTrigger.defaults({ scroller: container });

      refreshListener = () => locoInstance.update();
      ScrollTrigger.addEventListener("refresh", refreshListener);

      ScrollTrigger.refresh();
    })();

    return () => {
      killed = true;
      if (refreshListener) {
        ScrollTrigger.removeEventListener("refresh", refreshListener);
      }
      loco?.destroy();
    };
  }, []);

  return (
    <div ref={containerRef} data-scroll-container className={className}>
      {children}
    </div>
  );
}

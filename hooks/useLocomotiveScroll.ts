"use client";

import { useEffect, useRef } from "react";
import type LocomotiveScroll from "locomotive-scroll";

export function useLocomotiveScroll(start: boolean = true) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const locomotiveScrollRef = useRef<LocomotiveScroll | null>(null);

  useEffect(() => {
    if (!start || !scrollRef.current) return;

    let scrollInstance: LocomotiveScroll | null = null;

    (async () => {
      try {
        const LocomotiveScrollModule = (await import("locomotive-scroll")).default;

        scrollInstance = new LocomotiveScrollModule({
          el: scrollRef.current!,
          smooth: true,
          multiplier: 1,
          lerp: 0.1,
          smartphone: {
            smooth: true,
          },
          tablet: {
            smooth: true,
            breakpoint: 768,
          },
        });

        locomotiveScrollRef.current = scrollInstance;

        // Refresh GSAP ScrollTrigger after Locomotive loads
        if (typeof window !== "undefined" && window.gsap) {
          const { ScrollTrigger } = await import("gsap/ScrollTrigger");
          scrollInstance.on("scroll", ScrollTrigger.update);

          ScrollTrigger.scrollerProxy(scrollRef.current!, {
            scrollTop(value) {
              if (arguments.length && scrollInstance) {
                scrollInstance.scrollTo(value as number, { duration: 0, disableLerp: true });
              }
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              return scrollInstance ? (scrollInstance as any).scroll.instance.scroll.y : 0;
            },
            getBoundingClientRect() {
              return {
                top: 0,
                left: 0,
                width: window.innerWidth,
                height: window.innerHeight,
              };
            },
            pinType: scrollRef.current!.style.transform ? "transform" : "fixed",
          });

          ScrollTrigger.addEventListener("refresh", () => {
            if (scrollInstance) scrollInstance.update();
          });
          ScrollTrigger.refresh();
        }
      } catch (error) {
        console.error("Failed to initialize Locomotive Scroll:", error);
      }
    })();

    return () => {
      if (scrollInstance) {
        scrollInstance.destroy();
        locomotiveScrollRef.current = null;
      }
    };
  }, [start]);

  return { scrollRef, locomotiveScroll: locomotiveScrollRef.current };
}

"use client";

import { useEffect, useRef } from "react";

export function SmoothScrollWrapper({ children }: { children: React.ReactNode }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let locomotiveScroll: any = null;

    const initScroll = async () => {
      try {
        if (!scrollRef.current) return;

        const LocomotiveScroll = (await import("locomotive-scroll")).default;
        const gsap = (await import("gsap")).default;
        const { ScrollTrigger } = await import("gsap/ScrollTrigger");

        gsap.registerPlugin(ScrollTrigger);

        locomotiveScroll = new LocomotiveScroll({
          el: scrollRef.current,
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

        locomotiveScroll.on("scroll", ScrollTrigger.update);

        ScrollTrigger.scrollerProxy(scrollRef.current, {
          scrollTop(value?: number) {
            if (locomotiveScroll) {
              return arguments.length
                ? locomotiveScroll.scrollTo(value, { duration: 0, disableLerp: true })
                : locomotiveScroll.scroll.instance.scroll.y;
            }
            return 0;
          },
          getBoundingClientRect() {
            return {
              top: 0,
              left: 0,
              width: window.innerWidth,
              height: window.innerHeight,
            };
          },
          pinType: scrollRef.current?.style.transform ? "transform" : "fixed",
        });

        ScrollTrigger.addEventListener("refresh", () => {
          if (locomotiveScroll) locomotiveScroll.update();
        });
        ScrollTrigger.refresh();
      } catch (error) {
        console.error("Failed to initialize Locomotive Scroll:", error);
      }
    };

    const timeoutId = setTimeout(initScroll, 100);

    return () => {
      clearTimeout(timeoutId);
      if (locomotiveScroll) {
        locomotiveScroll.destroy();
      }
    };
  }, []);

  return (
    <div ref={scrollRef} data-scroll-container>
      {children}
    </div>
  );
}

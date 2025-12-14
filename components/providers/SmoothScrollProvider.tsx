"use client";

import type LocomotiveScroll from "locomotive-scroll";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

type SmoothScrollProviderProps = {
  children: ReactNode;
};

export function SmoothScrollProvider({
  children,
}: SmoothScrollProviderProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const locomotiveRef = useRef<LocomotiveScroll | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");

    const destroy = () => {
      document.documentElement.classList.remove("has-smooth-scroll");

      locomotiveRef.current?.destroy();
      locomotiveRef.current = null;

      ScrollTrigger.defaults({ scroller: document.documentElement });
      ScrollTrigger.refresh();
    };

    const init = async () => {
      if (mql.matches) {
        destroy();
        return;
      }

      if (locomotiveRef.current) return;

      document.documentElement.classList.add("has-smooth-scroll");

      const { default: LocomotiveScrollCtor } = await import(
        "locomotive-scroll"
      );

      const locomotive = new LocomotiveScrollCtor({
        el: container,
        smooth: true,
        smartphone: {
          smooth: true,
        },
        tablet: {
          smooth: true,
          breakpoint: 1024,
        },
      });

      locomotiveRef.current = locomotive;

      locomotive.on("scroll", ScrollTrigger.update);

      const getScrollY = () => {
        const anyLocomotive = locomotive as unknown as {
          scroll?: {
            instance?: {
              scroll?: {
                y?: number;
              };
            };
          };
        };

        return anyLocomotive.scroll?.instance?.scroll?.y ?? 0;
      };

      ScrollTrigger.scrollerProxy(container, {
        scrollTop(value) {
          if (typeof value === "number") {
            locomotive.scrollTo(value, { duration: 0, disableLerp: true });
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
        pinType: container.style.transform ? "transform" : "fixed",
      });

      const onRefresh = () => {
        locomotive.update();
      };
      ScrollTrigger.addEventListener("refresh", onRefresh);

      ScrollTrigger.defaults({ scroller: container });
      ScrollTrigger.refresh();

      return () => {
        ScrollTrigger.removeEventListener("refresh", onRefresh);
      };
    };

    let cleanupRefreshListener: (() => void) | undefined;
    let cancelled = false;

    const setup = async () => {
      if (cancelled) return;

      if (mql.matches) {
        destroy();
        return;
      }

      const cleanup = await init();
      cleanupRefreshListener = cleanup;
    };

    const onMotionPreferenceChange = () => {
      cleanupRefreshListener?.();
      cleanupRefreshListener = undefined;

      destroy();
      setup();
    };

    setup();

    if (mql.addEventListener) {
      mql.addEventListener("change", onMotionPreferenceChange);
    } else {
      mql.addListener(onMotionPreferenceChange);
    }

    return () => {
      cancelled = true;
      cleanupRefreshListener?.();

      if (mql.removeEventListener) {
        mql.removeEventListener("change", onMotionPreferenceChange);
      } else {
        mql.removeListener(onMotionPreferenceChange);
      }

      destroy();
    };
  }, []);

  return (
    <div ref={containerRef} data-scroll-container>
      {children}
    </div>
  );
}

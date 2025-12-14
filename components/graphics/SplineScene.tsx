"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export interface SplineSceneProps {
  scene?: string;
  className?: string;
}

export const SplineScene: React.FC<SplineSceneProps> = ({
  scene = "https://prod.spline.design/8nYRbFa0ZqS15eHk/scene.splinecode",
  className = "",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (!iframeRef.current || !containerRef.current) return;

    // Fade in the iframe when it's loaded
    gsap.from(iframeRef.current, {
      opacity: 0,
      duration: 0.5,
      ease: "power2.out",
    });

    return () => {
      // Cleanup if needed
    };
  }, [scene]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full ${className}`}
    >
      <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur z-10 pointer-events-none">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400 mb-4"></div>
          <p className="text-cyan-400 font-semibold">Loading 3D Scene...</p>
        </div>
      </div>
      <iframe
        ref={iframeRef}
        src={scene}
        className="w-full h-full border-0"
        title="Spline 3D Scene"
        allow="autoplay"
        onLoad={() => {
          if (containerRef.current) {
            const loader = containerRef.current.querySelector('[data-loading-overlay]');
            if (loader) {
              gsap.to(loader, {
                opacity: 0,
                pointerEvents: "none",
                duration: 0.3,
              });
            }
          }
        }}
      />
    </div>
  );
};

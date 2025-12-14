"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export interface NeonButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  glowColor?: "cyan" | "purple" | "pink" | "blue";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export const NeonButton: React.FC<NeonButtonProps> = ({
  children,
  glowColor = "cyan",
  className = "",
  onClick,
  ...props
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const glowColors = {
    cyan: "#00ffff",
    purple: "#ff00ff",
    pink: "#ff006e",
    blue: "#0066ff",
  };

  const selectedColor = glowColors[glowColor];

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const handleMouseEnter = () => {
      gsap.to(button, {
        scale: 1.05,
        duration: 0.3,
        ease: "power2.out",
      });
      gsap.to(button, {
        textShadow: `0 0 20px ${selectedColor}, 0 0 40px ${selectedColor}`,
        boxShadow: `0 0 20px ${selectedColor}, inset 0 0 10px ${selectedColor}`,
        duration: 0.3,
      });
    };

    const handleMouseLeave = () => {
      gsap.to(button, {
        scale: 1,
        duration: 0.3,
        ease: "power2.out",
      });
      gsap.to(button, {
        textShadow: `0 0 10px ${selectedColor}`,
        boxShadow: `0 0 10px ${selectedColor}, inset 0 0 5px ${selectedColor}`,
        duration: 0.3,
      });
    };

    button.addEventListener("mouseenter", handleMouseEnter);
    button.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      button.removeEventListener("mouseenter", handleMouseEnter);
      button.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [selectedColor]);

  const baseClasses = `
    relative px-8 py-3 font-bold text-lg
    border-2 rounded-lg
    transition-all duration-300
    cursor-pointer
    active:scale-95
  `;

  const borderColor = {
    cyan: "border-cyan-400",
    purple: "border-purple-500",
    pink: "border-pink-500",
    blue: "border-blue-500",
  }[glowColor];

  const textColor = {
    cyan: "text-cyan-400",
    purple: "text-purple-400",
    pink: "text-pink-400",
    blue: "text-blue-400",
  }[glowColor];

  return (
    <button
      ref={buttonRef}
      className={`${baseClasses} ${borderColor} ${textColor} bg-black/30 backdrop-blur-sm ${className}`}
      style={{
        textShadow: `0 0 10px ${selectedColor}`,
        boxShadow: `0 0 10px ${selectedColor}, inset 0 0 5px ${selectedColor}`,
      }}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export interface NeonParticlesProps {
  width?: number;
  height?: number;
  particleCount?: number;
}

export const NeonParticles: React.FC<NeonParticlesProps> = ({
  width = typeof window !== "undefined" ? window.innerWidth : 1920,
  height = typeof window !== "undefined" ? window.innerHeight : 1080,
  particleCount = 500,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const animationIdRef = useRef<number | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const currentWidth = width || container.clientWidth;
    const currentHeight = height || container.clientHeight;
    const devicePixelRatio = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      currentWidth / currentHeight,
      0.1,
      10000
    );
    camera.position.z = 150;
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(currentWidth, currentHeight);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0.1);
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Create particle geometry
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      // Positions - spread across viewport
      positions[i3] = (Math.random() - 0.5) * 400;
      positions[i3 + 1] = (Math.random() - 0.5) * 300;
      positions[i3 + 2] = (Math.random() - 0.5) * 200;

      // Velocities - random movement
      velocities[i3] = (Math.random() - 0.5) * 0.5;
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.5;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.5;

      // Colors - neon glow (cyan/blue/purple)
      const colorChoice = Math.floor(Math.random() * 3);
      if (colorChoice === 0) {
        // Cyan
        colors[i3] = 0;
        colors[i3 + 1] = 1;
        colors[i3 + 2] = 1;
      } else if (colorChoice === 1) {
        // Blue
        colors[i3] = 0;
        colors[i3 + 1] = 0.5;
        colors[i3 + 2] = 1;
      } else {
        // Purple
        colors[i3] = 0.8;
        colors[i3 + 1] = 0;
        colors[i3 + 2] = 1;
      }
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Create material with custom shader for glowing effect
    const material = new THREE.PointsMaterial({
      size: 2,
      vertexColors: true,
      transparent: true,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);
    particlesRef.current = particles;

    // Mouse move handler
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / currentWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / currentHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Animation loop
    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate);

      if (particles) {
        particles.rotation.x += 0.0001;
        particles.rotation.y += 0.0003;

        // Update particle positions
        const posArray = geometry.attributes.position.array as Float32Array;
        const colArray = geometry.attributes.color.array as Float32Array;

        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3;

          // Update position with velocity
          posArray[i3] += velocities[i3];
          posArray[i3 + 1] += velocities[i3 + 1];
          posArray[i3 + 2] += velocities[i3 + 2];

          // Wrap around if out of bounds
          if (Math.abs(posArray[i3]) > 200) velocities[i3] *= -1;
          if (Math.abs(posArray[i3 + 1]) > 150) velocities[i3 + 1] *= -1;
          if (Math.abs(posArray[i3 + 2]) > 100) velocities[i3 + 2] *= -1;

          // Pulsing opacity based on distance to mouse
          const dx = posArray[i3] - mouseRef.current.x * 200;
          const dy = posArray[i3 + 1] - mouseRef.current.y * 150;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const influence = Math.max(0, 1 - distance / 100);

          // Boost color intensity near mouse
          colArray[i3] = Math.min(1, colArray[i3] + influence * 0.3);
          colArray[i3 + 1] = Math.min(1, colArray[i3 + 1] + influence * 0.3);
          colArray[i3 + 2] = Math.min(1, colArray[i3 + 2] + influence * 0.3);
        }

        geometry.attributes.position.needsUpdate = true;
        geometry.attributes.color.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      container.removeChild(renderer.domElement);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [width, height, particleCount]);

  return <div ref={containerRef} className="absolute inset-0 w-full h-full" />;
};

"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface AnimatedBackgroundProps {
  variant?: "particles" | "ribbons";
}

export function AnimatedBackground({ variant = "ribbons" }: AnimatedBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });

    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    camera.position.z = 5;

    if (variant === "ribbons") {
      // Create flowing gradient ribbons
      const ribbonCount = 3;
      const ribbons: THREE.Mesh[] = [];

      for (let i = 0; i < ribbonCount; i++) {
        const geometry = new THREE.PlaneGeometry(8, 0.5, 64, 1);
        const material = new THREE.ShaderMaterial({
          transparent: true,
          uniforms: {
            time: { value: 0 },
            offset: { value: i * 2 },
            colorStart: { value: new THREE.Color(0x6366f1) },
            colorEnd: { value: new THREE.Color(0x8b5cf6) },
          },
          vertexShader: `
            uniform float time;
            uniform float offset;
            varying vec2 vUv;
            
            void main() {
              vUv = uv;
              vec3 pos = position;
              pos.y += sin(pos.x * 2.0 + time + offset) * 0.3;
              pos.z += cos(pos.x * 1.5 + time * 0.5 + offset) * 0.2;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
            }
          `,
          fragmentShader: `
            uniform vec3 colorStart;
            uniform vec3 colorEnd;
            varying vec2 vUv;
            
            void main() {
              vec3 color = mix(colorStart, colorEnd, vUv.x);
              float alpha = 0.3 * (1.0 - abs(vUv.y - 0.5) * 2.0);
              gl_FragColor = vec4(color, alpha);
            }
          `,
        });

        const ribbon = new THREE.Mesh(geometry, material);
        ribbon.position.y = (i - ribbonCount / 2) * 1.5;
        ribbons.push(ribbon);
        scene.add(ribbon);
      }

      const animate = () => {
        const time = performance.now() * 0.001;
        
        ribbons.forEach((ribbon) => {
          const material = ribbon.material as THREE.ShaderMaterial;
          material.uniforms.time.value = time;
        });

        renderer.render(scene, camera);
        requestAnimationFrame(animate);
      };

      animate();
    } else {
      // Create particle field
      const particleCount = 1000;
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const velocities = new Float32Array(particleCount * 3);

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 20;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

        velocities[i * 3] = (Math.random() - 0.5) * 0.02;
        velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.02;
        velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
      }

      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      const material = new THREE.PointsMaterial({
        color: 0x6366f1,
        size: 0.05,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending,
      });

      const particles = new THREE.Points(geometry, material);
      scene.add(particles);

      const animate = () => {
        const positionAttribute = geometry.getAttribute("position");
        
        for (let i = 0; i < particleCount; i++) {
          positionAttribute.setX(i, positionAttribute.getX(i) + velocities[i * 3]);
          positionAttribute.setY(i, positionAttribute.getY(i) + velocities[i * 3 + 1]);
          positionAttribute.setZ(i, positionAttribute.getZ(i) + velocities[i * 3 + 2]);

          // Wrap particles
          if (Math.abs(positionAttribute.getX(i)) > 10) positionAttribute.setX(i, -positionAttribute.getX(i));
          if (Math.abs(positionAttribute.getY(i)) > 10) positionAttribute.setY(i, -positionAttribute.getY(i));
          if (Math.abs(positionAttribute.getZ(i)) > 5) positionAttribute.setZ(i, -positionAttribute.getZ(i));
        }

        positionAttribute.needsUpdate = true;
        particles.rotation.y += 0.001;

        renderer.render(scene, camera);
        requestAnimationFrame(animate);
      };

      animate();
    }

    const handleResize = () => {
      if (!canvasRef.current) return;
      camera.aspect = canvasRef.current.clientWidth / canvasRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(canvasRef.current.clientWidth, canvasRef.current.clientHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

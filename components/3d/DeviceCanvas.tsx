"use client";

import { useEffect, useRef } from "react";
import {
  AmbientLight,
  BoxGeometry,
  Color,
  DirectionalLight,
  Group,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  Vector2,
  WebGLRenderer,
} from "three";

export default function DeviceCanvas({
  className = "",
}: {
  className?: string;
}) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    const scene = new Scene();
    const camera = new PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0.2, 4);

    const deviceGroup = new Group();
    scene.add(deviceGroup);

    const bodyMaterial = new MeshStandardMaterial({
      color: new Color("#0b0b13"),
      metalness: 0.85,
      roughness: 0.28,
    });

    const screenMaterial = new MeshStandardMaterial({
      color: new Color("#05050a"),
      emissive: new Color("#22d3ee"),
      emissiveIntensity: 0.75,
      roughness: 0.4,
      metalness: 0.1,
    });

    const body = new Mesh(new BoxGeometry(2.4, 1.55, 0.18), bodyMaterial);
    deviceGroup.add(body);

    const screen = new Mesh(new PlaneGeometry(2.18, 1.34), screenMaterial);
    screen.position.z = 0.095;
    deviceGroup.add(screen);

    const leftGrip = new Mesh(new BoxGeometry(0.55, 1.1, 0.22), bodyMaterial);
    leftGrip.position.set(-1.55, -0.05, -0.03);
    deviceGroup.add(leftGrip);

    const rightGrip = new Mesh(new BoxGeometry(0.55, 1.1, 0.22), bodyMaterial);
    rightGrip.position.set(1.55, -0.05, -0.03);
    deviceGroup.add(rightGrip);

    const ambient = new AmbientLight(0xffffff, 0.65);
    scene.add(ambient);

    const key = new DirectionalLight(0xffffff, 1.0);
    key.position.set(2.5, 2, 5);
    scene.add(key);

    const fill = new DirectionalLight(0x7c3aed, 0.5);
    fill.position.set(-3, -1, 4);
    scene.add(fill);

    mount.appendChild(renderer.domElement);

    const resize = () => {
      const { width, height } = mount.getBoundingClientRect();
      const w = Math.max(1, width);
      const h = Math.max(1, height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    let raf = 0;
    const targetRotation = new Vector2(0.1, 0.45);
    const currentRotation = new Vector2(0.1, 0.45);

    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      mount.setPointerCapture?.(e.pointerId);
    };

    const onPointerUp = () => {
      dragging = false;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        targetRotation.y += dx * 0.008;
        targetRotation.x += dy * 0.008;
        return;
      }

      targetRotation.y = nx * 0.75;
      targetRotation.x = -ny * 0.45;
    };

    mount.addEventListener("pointerdown", onPointerDown);
    mount.addEventListener("pointerup", onPointerUp);
    mount.addEventListener("pointerleave", onPointerUp);
    mount.addEventListener("pointermove", onPointerMove);

    const tick = (t: number) => {
      raf = window.requestAnimationFrame(tick);

      currentRotation.x += (targetRotation.x - currentRotation.x) * 0.08;
      currentRotation.y += (targetRotation.y - currentRotation.y) * 0.08;

      deviceGroup.rotation.x = currentRotation.x;
      deviceGroup.rotation.y = currentRotation.y;

      deviceGroup.position.y = Math.sin(t * 0.001) * 0.06;
      deviceGroup.position.x = Math.cos(t * 0.0009) * 0.03;

      renderer.render(scene, camera);
    };

    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();

      mount.removeEventListener("pointerdown", onPointerDown);
      mount.removeEventListener("pointerup", onPointerUp);
      mount.removeEventListener("pointerleave", onPointerUp);
      mount.removeEventListener("pointermove", onPointerMove);

      mount.removeChild(renderer.domElement);
      renderer.dispose();

      const meshes: Mesh[] = [];
      deviceGroup.traverse((obj) => {
        if (obj instanceof Mesh) meshes.push(obj);
      });

      for (const m of meshes) {
        (m.geometry as BoxGeometry | PlaneGeometry).dispose();
        const mat = m.material as MeshStandardMaterial;
        mat.dispose();
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`h-full w-full touch-none select-none ${className}`}
      role="img"
      aria-label="Interactive 3D device model. Drag to rotate."
    />
  );
}

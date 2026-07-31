"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type HeroSystemsCoreCanvasProps = {
  enablePointer: boolean;
  nodeCount: number;
};

export function HeroSystemsCoreCanvas({ enablePointer, nodeCount }: HeroSystemsCoreCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    let raf = 0;
    const pointer = { x: 0, y: 0 };
    const targetTilt = { x: 0, y: 0 };

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.15, 4.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const root = new THREE.Group();
    scene.add(root);

    const ringMaterial = (color: number, opacity: number) =>
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity,
        side: THREE.DoubleSide,
        depthWrite: false,
      });

    const rings = [
      { radius: 1.55, color: 0x5c82ff, opacity: 0.35, z: 0 },
      { radius: 1.2, color: 0x54d6c6, opacity: 0.28, z: 0.08 },
      { radius: 0.85, color: 0xffffff, opacity: 0.16, z: -0.06 },
      { radius: 0.5, color: 0xe86a33, opacity: 0.4, z: 0.04 },
    ];

    const ringMeshes: THREE.Mesh[] = [];
    rings.forEach((ring) => {
      const geo = new THREE.RingGeometry(ring.radius - 0.015, ring.radius, 96);
      const mesh = new THREE.Mesh(geo, ringMaterial(ring.color, ring.opacity));
      mesh.position.z = ring.z;
      root.add(mesh);
      ringMeshes.push(mesh);
    });

    const core = new THREE.Mesh(
      new THREE.CircleGeometry(0.28, 48),
      new THREE.MeshBasicMaterial({
        color: 0x122a60,
        transparent: true,
        opacity: 0.9,
      }),
    );
    root.add(core);

    const nodes = new THREE.Group();
    root.add(nodes);

    Array.from({ length: nodeCount }).forEach((_, index) => {
      const angle = (index / nodeCount) * Math.PI * 2 - Math.PI / 2;
      const radius = 1.15;
      const node = new THREE.Mesh(
        new THREE.CircleGeometry(0.045, 20),
        new THREE.MeshBasicMaterial({ color: 0x54d6c6 }),
      );
      node.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0.1);
      nodes.add(node);

      const spoke = new THREE.Mesh(
        new THREE.PlaneGeometry(radius - 0.35, 0.008),
        new THREE.MeshBasicMaterial({
          color: 0x5c82ff,
          transparent: true,
          opacity: 0.22,
          side: THREE.DoubleSide,
        }),
      );
      spoke.position.set(
        Math.cos(angle) * (radius * 0.52),
        Math.sin(angle) * (radius * 0.52),
        0.02,
      );
      spoke.rotation.z = angle;
      root.add(spoke);
    });

    const modules = new THREE.Group();
    root.add(modules);
    for (let i = 0; i < 6; i += 1) {
      const angle = (i / 6) * Math.PI * 2;
      const panel = new THREE.Mesh(
        new THREE.PlaneGeometry(0.32, 0.18),
        new THREE.MeshBasicMaterial({
          color: 0x1a2744,
          transparent: true,
          opacity: 0.55,
          side: THREE.DoubleSide,
        }),
      );
      panel.position.set(Math.cos(angle) * 0.72, Math.sin(angle) * 0.72, -0.12);
      panel.rotation.z = angle + Math.PI / 2;
      modules.add(panel);
    }

    const resize = () => {
      if (!mount || disposed) return;
      const { clientWidth: w, clientHeight: h } = mount;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    };
    resize();

    const onPointerMove = (event: PointerEvent) => {
      if (!enablePointer || !mount) return;
      const rect = mount.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      pointer.x = nx;
      pointer.y = ny;
    };

    const onScroll = () => {
      const progress = Math.min(window.scrollY / 520, 1);
      ringMeshes.forEach((mesh, i) => {
        mesh.position.z = rings[i].z + progress * (0.08 + i * 0.03);
      });
      modules.position.z = -0.12 - progress * 0.12;
    };

    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else animate();
    };

    if (enablePointer) {
      mount.addEventListener("pointermove", onPointerMove);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    const timer = new THREE.Timer();
    timer.connect(document);

    const animate = () => {
      if (disposed) return;
      raf = requestAnimationFrame(animate);
      timer.update();
      const t = timer.getElapsed();

      targetTilt.x = enablePointer ? pointer.y * 0.05 : 0;
      targetTilt.y = enablePointer ? pointer.x * 0.05 : 0;
      root.rotation.x += (targetTilt.x - root.rotation.x) * 0.06;
      root.rotation.y += (targetTilt.y - root.rotation.y) * 0.06;
      root.rotation.z = Math.sin(t * 0.35) * 0.04;
      nodes.rotation.z = t * 0.08;
      modules.rotation.z = -t * 0.05;

      renderer.render(scene, camera);
    };
    animate();
    onScroll();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      if (enablePointer) {
        mount.removeEventListener("pointermove", onPointerMove);
      }
      timer.dispose();
      renderer.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mat = obj.material;
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
          else mat.dispose();
        }
      });
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [enablePointer, nodeCount]);

  return <div ref={mountRef} className="absolute inset-0" />;
}

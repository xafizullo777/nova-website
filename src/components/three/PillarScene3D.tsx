"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { SubjectSlug } from "@/types";
import { SubjectArt } from "@/components/subjects/SubjectArt";

interface PillarScene3DProps {
  slug: SubjectSlug;
  compact?: boolean;
}

export function PillarScene3D({ slug, compact = false }: PillarScene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [useStaticFallback, setUseStaticFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setUseStaticFallback(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      setUseStaticFallback(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0, compact ? 4.8 : 4.2);

    scene.add(new THREE.AmbientLight(0x93c5fd, 0.9));
    const goldLight = new THREE.PointLight(0xd6ad55, 14, 18);
    goldLight.position.set(3, 3, 4);
    scene.add(goldLight);
    const blueLight = new THREE.PointLight(0x22d3ee, 10, 18);
    blueLight.position.set(-3, -2, 3);
    scene.add(blueLight);

    const group = new THREE.Group();
    scene.add(group);
    const disposables: Array<{ dispose: () => void }> = [];

    if (slug === "mathematics") {
      // Mathematical torus knot + nested golden polyhedron wireframe
      const knotGeo = new THREE.TorusKnotGeometry(0.95, 0.24, 96, 16, 2, 3);
      const knotMat = new THREE.MeshStandardMaterial({
        color: 0xd6ad55,
        metalness: 0.78,
        roughness: 0.22,
        wireframe: false,
      });
      const knot = new THREE.Mesh(knotGeo, knotMat);
      group.add(knot);

      const cageGeo = new THREE.IcosahedronGeometry(1.55, 0);
      const cageMat = new THREE.MeshBasicMaterial({
        color: 0x60a5fa,
        wireframe: true,
        transparent: true,
        opacity: 0.4,
      });
      group.add(new THREE.Mesh(cageGeo, cageMat));
      disposables.push(knotGeo, knotMat, cageGeo, cageMat);
    } else if (slug === "physics") {
      // Multi-axis atomic orbital & wave ring model
      const coreGeo = new THREE.SphereGeometry(0.45, 24, 24);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x3156a3,
        emissive: 0x1d4ed8,
        emissiveIntensity: 0.65,
        metalness: 0.5,
        roughness: 0.2,
      });
      group.add(new THREE.Mesh(coreGeo, coreMat));
      disposables.push(coreGeo, coreMat);

      const angles = [
        [1.1, 0.2, 0],
        [-1.1, 0.5, 0.6],
        [0.2, 1.2, -0.7],
      ];
      angles.forEach(([rx, ry, rz], idx) => {
        const ringGeo = new THREE.TorusGeometry(1.35, 0.025, 12, 72);
        const ringMat = new THREE.MeshStandardMaterial({
          color: idx === 0 ? 0xd6ad55 : 0x22d3ee,
          emissive: idx === 0 ? 0xd6ad55 : 0x22d3ee,
          emissiveIntensity: 0.4,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.set(rx, ry, rz);

        const electronGeo = new THREE.SphereGeometry(0.09, 12, 12);
        const electronMat = new THREE.MeshBasicMaterial({
          color: idx === 0 ? 0xe8ca86 : 0xf5f6fa,
        });
        const electron = new THREE.Mesh(electronGeo, electronMat);
        electron.position.set(1.35, 0, 0);
        ring.add(electron);
        group.add(ring);
        disposables.push(ringGeo, ringMat, electronGeo, electronMat);
      });
    } else if (slug === "english") {
      // Illuminated linguistic globe & kinetic meridian rings
      const sphereGeo = new THREE.SphereGeometry(1.05, 20, 14);
      const sphereMat = new THREE.MeshBasicMaterial({
        color: 0xd6ad55,
        wireframe: true,
        transparent: true,
        opacity: 0.45,
      });
      group.add(new THREE.Mesh(sphereGeo, sphereMat));

      const innerGeo = new THREE.OctahedronGeometry(0.62, 0);
      const innerMat = new THREE.MeshStandardMaterial({
        color: 0x3156a3,
        emissive: 0x3b82f6,
        emissiveIntensity: 0.35,
        metalness: 0.6,
        roughness: 0.25,
      });
      group.add(new THREE.Mesh(innerGeo, innerMat));

      const haloGeo = new THREE.TorusGeometry(1.48, 0.02, 12, 80);
      const haloMat = new THREE.MeshBasicMaterial({
        color: 0xe8ca86,
        transparent: true,
        opacity: 0.75,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.rotation.set(1.25, 0.3, 0);
      group.add(halo);
      disposables.push(sphereGeo, sphereMat, innerGeo, innerMat, haloGeo, haloMat);
    } else {
      // Programming: 3D digital node lattice & architectural cube graph
      const boxGeo = new THREE.BoxGeometry(1.45, 1.45, 1.45, 2, 2, 2);
      const boxMat = new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        wireframe: true,
        transparent: true,
        opacity: 0.5,
      });
      group.add(new THREE.Mesh(boxGeo, boxMat));

      const nodeGeo = new THREE.SphereGeometry(0.11, 12, 12);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: 0xd6ad55,
        emissive: 0xd6ad55,
        emissiveIntensity: 0.5,
      });
      const coords = [
        [-0.72, -0.72, -0.72],
        [0.72, -0.72, -0.72],
        [-0.72, 0.72, -0.72],
        [0.72, 0.72, -0.72],
        [-0.72, -0.72, 0.72],
        [0.72, -0.72, 0.72],
        [-0.72, 0.72, 0.72],
        [0.72, 0.72, 0.72],
        [0, 0, 0],
      ];
      coords.forEach(([x, y, z]) => {
        const node = new THREE.Mesh(nodeGeo, nodeMat);
        node.position.set(x, y, z);
        group.add(node);
      });
      disposables.push(boxGeo, boxMat, nodeGeo, nodeMat);
    }

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const ro = new ResizeObserver(() => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(container.clientHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    });
    ro.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;
      const t = clock.getElapsedTime();
      group.rotation.y = t * 0.45;
      group.rotation.x = Math.sin(t * 0.35) * 0.25;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [slug, compact]);

  if (useStaticFallback) {
    return (
      <div className="h-full w-full flex items-center justify-center p-2">
        <SubjectArt slug={slug} />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label={`${slug} 3D scientific visualization`}
      className="h-full w-full"
    />
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export function NovaHero3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setFallbackMode(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0.25, isMobile ? 7.6 : 6.4);

    // Lighting — atmospheric Navy/Blue/Gold scientific illumination
    const ambientLight = new THREE.AmbientLight(0x88a8e8, 0.75);
    scene.add(ambientLight);

    const keyLight = new THREE.PointLight(0xd6ad55, 18, 25);
    keyLight.position.set(4, 3.5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x3b82f6, 16, 25);
    rimLight.position.set(-5, -2.5, 4);
    scene.add(rimLight);

    const cyanAccentLight = new THREE.PointLight(0x22d3ee, 10, 20);
    cyanAccentLight.position.set(0, 4, -3);
    scene.add(cyanAccentLight);

    // Root orbital group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Inner golden nucleus
    const nucleusGeo = new THREE.OctahedronGeometry(0.42, 1);
    const nucleusMat = new THREE.MeshStandardMaterial({
      color: 0xd6ad55,
      emissive: 0xb38a35,
      emissiveIntensity: 0.7,
      metalness: 0.85,
      roughness: 0.2,
    });
    const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
    rootGroup.add(nucleus);

    // 2. Faceted crystalline sapphire core
    const coreGeo = new THREE.IcosahedronGeometry(1.02, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x3156a3,
      emissive: 0x162b5a,
      emissiveIntensity: 0.45,
      metalness: 0.25,
      roughness: 0.15,
      transparent: true,
      opacity: 0.68,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    const coreWireGeo = new THREE.IcosahedronGeometry(1.06, 1);
    const coreWireMat = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const coreWire = new THREE.Mesh(coreWireGeo, coreWireMat);
    rootGroup.add(coreWire);

    // 3. Three counter-rotating gyroscopic orbital rings
    const ringConfigs = [
      { radius: 1.72, tube: 0.022, color: 0xd6ad55, rx: 1.12, ry: 0.35, opacity: 0.92 },
      { radius: 2.18, tube: 0.014, color: 0x22d3ee, rx: -0.78, ry: 0.85, opacity: 0.58 },
      { radius: 2.62, tube: 0.026, color: 0xd6ad55, rx: 0.42, ry: -1.05, opacity: 0.72 },
    ];

    const ringMeshes: THREE.Mesh[] = [];
    const disposables: Array<{ dispose: () => void }> = [
      nucleusGeo,
      nucleusMat,
      coreGeo,
      coreMat,
      coreWireGeo,
      coreWireMat,
    ];

    ringConfigs.forEach((cfg) => {
      const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, isMobile ? 72 : 120);
      const mat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        emissive: cfg.color,
        emissiveIntensity: 0.35,
        metalness: 0.8,
        roughness: 0.22,
        transparent: true,
        opacity: cfg.opacity,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.set(cfg.rx, cfg.ry, 0);
      rootGroup.add(mesh);
      ringMeshes.push(mesh);
      disposables.push(geo, mat);
    });

    // 4. Orbiting satellite nodes on rings
    const satGeo = new THREE.SphereGeometry(0.065, 16, 16);
    const satGoldMat = new THREE.MeshBasicMaterial({ color: 0xe8ca86 });
    const satCyanMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    disposables.push(satGeo, satGoldMat, satCyanMat);

    const sat1 = new THREE.Mesh(satGeo, satGoldMat);
    sat1.position.set(1.72, 0, 0);
    ringMeshes[0].add(sat1);

    const sat2 = new THREE.Mesh(satGeo, satCyanMat);
    sat2.position.set(-2.18, 0, 0);
    ringMeshes[1].add(sat2);

    const sat3 = new THREE.Mesh(satGeo, satGoldMat);
    sat3.position.set(0, 2.62, 0);
    ringMeshes[2].add(sat3);

    // 5. Fine scientific particle constellation
    const particleCount = isMobile ? 160 : 320;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0xd6ad55),
      new THREE.Color(0x60a5fa),
      new THREE.Color(0x22d3ee),
      new THREE.Color(0xf5f6fa),
    ];

    for (let i = 0; i < particleCount; i++) {
      const r = 2.4 + Math.random() * 4.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: isMobile ? 0.045 : 0.038,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);
    disposables.push(particlesGeo, particlesMat);

    // Mouse parallax state (desktop)
    let targetX = 0;
    let targetY = 0;
    const handlePointerMove = (e: PointerEvent) => {
      if (isMobile) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      targetX = nx * 0.45;
      targetY = ny * 0.32;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Visibility pause for performance & battery
    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();

      nucleus.rotation.y = t * 0.65;
      nucleus.rotation.x = t * 0.4;

      coreMesh.rotation.y = -t * 0.22;
      coreMesh.rotation.z = t * 0.14;
      coreWire.rotation.y = -t * 0.22;
      coreWire.rotation.z = t * 0.14;

      ringMeshes[0].rotation.z = t * 0.36;
      ringMeshes[1].rotation.z = -t * 0.28;
      ringMeshes[2].rotation.z = t * 0.19;

      particles.rotation.y = t * 0.04;
      particles.rotation.x = Math.sin(t * 0.15) * 0.06;

      // Smooth damped camera parallax
      camera.position.x += (targetX - camera.position.x) * 0.045;
      camera.position.y += (targetY + 0.2 - camera.position.y) * 0.045;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallbackMode) {
    return (
      <div className="relative flex h-full w-full items-center justify-center">
        <svg
          viewBox="0 0 360 360"
          fill="none"
          aria-hidden="true"
          className="h-72 w-72 sm:h-96 sm:w-96 opacity-90"
        >
          <circle cx="180" cy="180" r="145" stroke="#D6AD55" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="4 8" />
          <ellipse cx="180" cy="180" rx="140" ry="52" transform="rotate(-28 180 180)" stroke="#D6AD55" strokeWidth="2" />
          <ellipse cx="180" cy="180" rx="125" ry="48" transform="rotate(32 180 180)" stroke="#22D3EE" strokeOpacity="0.7" strokeWidth="1.5" />
          <circle cx="180" cy="180" r="46" fill="#3156A3" fillOpacity="0.55" stroke="#60A5FA" strokeWidth="1.5" />
          <path d="M180 152L187 173L208 180L187 187L180 208L173 187L152 180L173 173L180 152Z" fill="#D6AD55" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D NOVA scientific orbital visualization"
      className="h-full w-full min-h-[300px] sm:min-h-[420px] lg:min-h-[500px]"
    />
  );
}

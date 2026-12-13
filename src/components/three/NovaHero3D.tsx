"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * NOVA Armillary Orbital Centerpiece
 * Single restrained, architectural 3D centerpiece for the Homepage Hero.
 * Strict official palette: Deep Navy (#101B32), Academic Blue (#3156A3),
 * Academic Gold (#D6AD55), and Off-White (#F5F6FA).
 * Zero edge clipping, DPR capped, IntersectionObserver paused, full WebGL disposal.
 */
export function NovaHero3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReducedMotion(true);
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setReducedMotion(true);
      return;
    }

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 460;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    // Pulled-back camera so the full armillary sphere sits comfortably inside frame with zero clipping
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.2);

    const root = new THREE.Group();
    scene.add(root);

    // Refined studio lighting (warm gold key + academic blue rim)
    const ambientLight = new THREE.AmbientLight(0xf5f6fa, 0.65);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xf5e2b8, 2.2);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x3156a3, 4.5, 20);
    rimLight.position.set(-5, -3, 4);
    scene.add(rimLight);

    const goldLight = new THREE.PointLight(0xd6ad55, 2.6, 14);
    goldLight.position.set(3, -4, 4);
    scene.add(goldLight);

    // Soft radial atmospheric halo sprite (pure navy-blue + warm gold, zero neon)
    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = 256;
    glowCanvas.height = 256;
    const gctx = glowCanvas.getContext("2d");
    if (gctx) {
      const grad = gctx.createRadialGradient(128, 128, 10, 128, 128, 128);
      grad.addColorStop(0, "rgba(214, 173, 85, 0.30)");
      grad.addColorStop(0.38, "rgba(49, 86, 163, 0.22)");
      grad.addColorStop(1, "rgba(16, 27, 50, 0)");
      gctx.fillStyle = grad;
      gctx.fillRect(0, 0, 256, 256);
    }
    const glowTex = new THREE.CanvasTexture(glowCanvas);
    const glowMat = new THREE.SpriteMaterial({
      map: glowTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const glowSprite = new THREE.Sprite(glowMat);
    glowSprite.scale.set(5.4, 5.4, 1);
    root.add(glowSprite);

    // Core: faceted sapphire-blue geodesic shell + golden octahedral star nucleus
    const coreGeo = new THREE.IcosahedronGeometry(0.95, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e3a73,
      emissive: 0x101b32,
      emissiveIntensity: 0.4,
      metalness: 0.25,
      roughness: 0.2,
      transparent: true,
      opacity: 0.86,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    root.add(coreMesh);

    const wireGeo = new THREE.EdgesGeometry(coreGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xd6ad55,
      transparent: true,
      opacity: 0.45,
    });
    const wireMesh = new THREE.LineSegments(wireGeo, wireMat);
    wireMesh.scale.setScalar(1.015);
    coreMesh.add(wireMesh);

    const innerStarGeo = new THREE.OctahedronGeometry(0.42, 0);
    const innerStarMat = new THREE.MeshStandardMaterial({
      color: 0xd6ad55,
      emissive: 0xd6ad55,
      emissiveIntensity: 0.55,
      metalness: 0.85,
      roughness: 0.2,
    });
    const innerStar = new THREE.Mesh(innerStarGeo, innerStarMat);
    root.add(innerStar);

    // Three calibrated armillary rings (guaranteed to stay inside camera frustum)
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd6ad55,
      metalness: 0.85,
      roughness: 0.26,
    });
    const blueRingMat = new THREE.MeshStandardMaterial({
      color: 0x4670c7,
      metalness: 0.65,
      roughness: 0.3,
      transparent: true,
      opacity: 0.85,
    });
    const whiteRingMat = new THREE.MeshBasicMaterial({
      color: 0xf5f6fa,
      transparent: true,
      opacity: 0.28,
    });

    const ring1Geo = new THREE.TorusGeometry(1.55, 0.022, 16, 100);
    const ring1 = new THREE.Mesh(ring1Geo, goldMat);
    ring1.rotation.set(Math.PI * 0.34, Math.PI * 0.14, 0);
    root.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(1.92, 0.018, 16, 110);
    const ring2 = new THREE.Mesh(ring2Geo, blueRingMat);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.42, 0.2);
    root.add(ring2);

    const ring3Geo = new THREE.TorusGeometry(2.22, 0.012, 12, 120);
    const ring3 = new THREE.Mesh(ring3Geo, whiteRingMat);
    ring3.rotation.set(Math.PI * 0.14, -Math.PI * 0.24, 0.4);
    root.add(ring3);

    // Orbiting precision satellites
    const satGeo = new THREE.SphereGeometry(0.065, 16, 16);
    const satGoldMat = new THREE.MeshStandardMaterial({
      color: 0xe8ca86,
      emissive: 0xd6ad55,
      emissiveIntensity: 0.4,
      metalness: 0.8,
      roughness: 0.2,
    });
    const satWhiteMat = new THREE.MeshStandardMaterial({
      color: 0xf5f6fa,
      emissive: 0x4670c7,
      emissiveIntensity: 0.35,
      metalness: 0.5,
      roughness: 0.3,
    });

    const sat1 = new THREE.Mesh(satGeo, satGoldMat);
    sat1.position.set(1.55, 0, 0);
    ring1.add(sat1);

    const sat2 = new THREE.Mesh(satGeo, satWhiteMat);
    sat2.position.set(-1.92, 0, 0);
    ring2.add(sat2);

    const sat3 = new THREE.Mesh(satGeo, satGoldMat);
    sat3.position.set(0, 2.22, 0);
    ring3.add(sat3);

    // Sparse, calm astronomical starfield
    const particleCount = 110;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.6 + Math.random() * 1.9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi) * 0.6;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xf5f6fa,
      size: 0.035,
      transparent: true,
      opacity: 0.48,
    });
    const particles = new THREE.Points(pGeo, pMat);
    root.add(particles);

    // Gentle desktop mouse parallax
    let targetX = 0;
    let targetY = 0;
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetX = Math.max(-1, Math.min(1, nx)) * 0.22;
      targetY = Math.max(-1, Math.min(1, ny)) * 0.18;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleResize = () => {
      if (!renderer || !container) return;
      const w = container.clientWidth || 400;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || !renderer) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      coreMesh.rotation.y += dt * 0.16;
      coreMesh.rotation.x += dt * 0.07;
      innerStar.rotation.y -= dt * 0.35;
      innerStar.rotation.z += dt * 0.2;

      ring1.rotation.z += dt * 0.22;
      ring2.rotation.z -= dt * 0.16;
      ring3.rotation.z += dt * 0.11;
      particles.rotation.y += dt * 0.03;

      root.rotation.y += (targetX - root.rotation.y) * 0.04;
      root.rotation.x += (targetY - root.rotation.x) * 0.04;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      observer.disconnect();
      resizeObserver.disconnect();

      [
        coreGeo,
        wireGeo,
        innerStarGeo,
        ring1Geo,
        ring2Geo,
        ring3Geo,
        satGeo,
        pGeo,
      ].forEach((g) => g.dispose());
      [
        glowMat,
        coreMat,
        wireMat,
        innerStarMat,
        goldMat,
        blueRingMat,
        whiteRingMat,
        satGoldMat,
        satWhiteMat,
        pMat,
      ].forEach((m) => m.dispose());
      glowTex.dispose();

      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  if (reducedMotion) {
    return (
      <div className="flex h-[260px] sm:h-[400px] lg:h-[460px] w-full items-center justify-center">
        <svg
          viewBox="0 0 320 320"
          className="h-64 w-64 sm:h-80 sm:w-80"
          fill="none"
          aria-label="NOVA Armillary Emblem"
        >
          <circle
            cx="160"
            cy="160"
            r="118"
            stroke="#D6AD55"
            strokeOpacity="0.5"
            strokeWidth="1.5"
          />
          <ellipse
            cx="160"
            cy="160"
            rx="112"
            ry="44"
            transform="rotate(-26 160 160)"
            stroke="#3156A3"
            strokeWidth="2"
          />
          <ellipse
            cx="160"
            cy="160"
            rx="112"
            ry="44"
            transform="rotate(28 160 160)"
            stroke="#D6AD55"
            strokeWidth="1.6"
          />
          <polygon
            points="160,118 196,139 196,181 160,202 124,181 124,139"
            fill="#101B32"
            stroke="#D6AD55"
            strokeWidth="1.6"
          />
          <circle cx="160" cy="160" r="14" fill="#D6AD55" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative h-[260px] sm:h-[400px] lg:h-[460px] w-full"
      aria-label="Interactive 3D NOVA Scientific Armillary Sphere"
    />
  );
}

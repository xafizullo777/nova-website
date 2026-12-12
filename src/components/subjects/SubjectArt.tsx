import React from "react";
import type { SubjectSlug } from "@/types";

export function SubjectArt({ slug }: { slug: SubjectSlug }) {
  if (slug === "mathematics") {
    return (
      <svg
        viewBox="0 0 320 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-full h-full"
      >
        <rect
          x="24"
          y="24"
          width="272"
          height="172"
          rx="16"
          className="stroke-nova-gold/30"
          strokeWidth="1.2"
        />
        <line
          x1="192"
          y1="24"
          x2="192"
          y2="196"
          className="stroke-nova-blue-light/40"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <line
          x1="192"
          y1="130"
          x2="296"
          y2="130"
          className="stroke-nova-blue-light/40"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <path
          d="M24 196 A168 168 0 0 1 192 28 A104 104 0 0 1 296 132 A64 64 0 0 1 232 196"
          className="stroke-nova-gold"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <polygon
          points="110,60 175,168 45,168"
          className="stroke-white/40 fill-nova-blue/15"
          strokeWidth="1.4"
        />
        <circle cx="110" cy="132" r="36" className="stroke-nova-gold/60" strokeWidth="1.2" />
        <circle cx="192" cy="130" r="4" className="fill-nova-gold" />
      </svg>
    );
  }

  if (slug === "physics") {
    return (
      <svg
        viewBox="0 0 320 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-full h-full"
      >
        <ellipse
          cx="160"
          cy="110"
          rx="116"
          ry="42"
          transform="rotate(-22 160 110)"
          className="stroke-nova-gold/65"
          strokeWidth="1.5"
        />
        <ellipse
          cx="160"
          cy="110"
          rx="116"
          ry="42"
          transform="rotate(22 160 110)"
          className="stroke-nova-blue-light/70"
          strokeWidth="1.5"
        />
        <path
          d="M24 110 Q58 55 92 110 T160 110 T228 110 T296 110"
          className="stroke-white/55"
          strokeWidth="1.6"
          strokeDasharray="5 4"
        />
        <circle cx="160" cy="110" r="14" className="fill-nova-gold/25 stroke-nova-gold" strokeWidth="1.8" />
        <circle cx="160" cy="110" r="4.5" className="fill-nova-gold" />
        <circle cx="248" cy="76" r="4" className="fill-white" />
        <circle cx="72" cy="144" r="4" className="fill-nova-blue-light" />
      </svg>
    );
  }

  if (slug === "english") {
    return (
      <svg
        viewBox="0 0 320 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-full h-full"
      >
        <rect
          x="44"
          y="28"
          width="232"
          height="164"
          rx="14"
          className="stroke-white/25 fill-white/[0.03]"
          strokeWidth="1.3"
        />
        <line x1="160" y1="28" x2="160" y2="192" className="stroke-nova-gold/45" strokeWidth="1.2" />
        <line x1="68" y1="64" x2="140" y2="64" className="stroke-nova-gold" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="68" y1="86" x2="132" y2="86" className="stroke-white/40" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="68" y1="106" x2="136" y2="106" className="stroke-white/40" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="68" y1="126" x2="120" y2="126" className="stroke-white/40" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="218" cy="96" r="32" className="stroke-nova-gold/60" strokeWidth="1.4" />
        <path
          d="M218 72 L223 91 L242 96 L223 101 L218 120 L213 101 L194 96 L213 91 Z"
          className="fill-nova-gold/80"
        />
        <line x1="184" y1="152" x2="252" y2="152" className="stroke-nova-blue-light/60" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-full h-full"
    >
      <line x1="70" y1="110" x2="145" y2="55" className="stroke-nova-gold/60" strokeWidth="1.5" />
      <line x1="70" y1="110" x2="145" y2="165" className="stroke-nova-blue-light/70" strokeWidth="1.5" />
      <line x1="145" y1="55" x2="245" y2="75" className="stroke-white/45" strokeWidth="1.5" />
      <line x1="145" y1="165" x2="245" y2="145" className="stroke-white/45" strokeWidth="1.5" />
      <line x1="145" y1="55" x2="145" y2="165" className="stroke-nova-gold/40" strokeWidth="1.2" strokeDasharray="4 4" />
      <line x1="245" y1="75" x2="245" y2="145" className="stroke-nova-blue-light/60" strokeWidth="1.5" />
      {[
        { cx: 70, cy: 110, gold: true },
        { cx: 145, cy: 55, gold: false },
        { cx: 145, cy: 165, gold: false },
        { cx: 245, cy: 75, gold: true },
        { cx: 245, cy: 145, gold: false },
      ].map((node, idx) => (
        <g key={idx}>
          <circle
            cx={node.cx}
            cy={node.cy}
            r="14"
            className={
              node.gold
                ? "fill-nova-navy stroke-nova-gold"
                : "fill-nova-navy stroke-nova-blue-light"
            }
            strokeWidth="1.8"
          />
          <circle
            cx={node.cx}
            cy={node.cy}
            r="4"
            className={node.gold ? "fill-nova-gold" : "fill-white"}
          />
        </g>
      ))}
    </svg>
  );
}

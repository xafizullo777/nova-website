import React from "react";
import type { SubjectSlug } from "@/types";

interface SubjectArtProps {
  slug: SubjectSlug;
  compact?: boolean;
}

export function SubjectArt({ slug, compact = false }: SubjectArtProps) {
  const heightClass = compact ? "h-44" : "h-64 sm:h-72";

  return (
    <div
      className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-white/10 bg-[#0B1324] flex items-center justify-center`}
      aria-hidden="true"
    >
      {/* Subtle architectural coordinate grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(245,246,250,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,246,250,0.08) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {slug === "mathematics" && (
        <svg
          viewBox="0 0 360 220"
          className="relative h-full w-full max-w-[360px]"
          fill="none"
        >
          {/* Coordinate axes */}
          <line
            x1="36"
            y1="110"
            x2="324"
            y2="110"
            stroke="#F5F6FA"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <line
            x1="180"
            y1="22"
            x2="180"
            y2="198"
            stroke="#F5F6FA"
            strokeOpacity="0.14"
            strokeWidth="1"
          />

          {/* Circumscribed & inscribed geometric circles */}
          <circle
            cx="180"
            cy="110"
            r="72"
            stroke="#3156A3"
            strokeWidth="1.25"
            strokeDasharray="4 4"
            className="nova-svg-flow"
          />
          <circle
            cx="180"
            cy="110"
            r="46"
            stroke="#D6AD55"
            strokeOpacity="0.45"
            strokeWidth="1"
          />

          {/* Inscribed regular hexagon + internal proof chords */}
          <polygon
            points="180,38 242,74 242,146 180,182 118,146 118,74"
            stroke="#D6AD55"
            strokeWidth="1.5"
            fill="#3156A3"
            fillOpacity="0.12"
          />
          <polygon
            points="180,38 242,146 118,146"
            stroke="#F5F6FA"
            strokeOpacity="0.55"
            strokeWidth="1"
            fill="none"
          />
          <line
            x1="118"
            y1="74"
            x2="242"
            y2="146"
            stroke="#3156A3"
            strokeWidth="1"
            strokeOpacity="0.7"
          />

          {/* Golden-ratio arc */}
          <path
            d="M 180 110 A 26 26 0 0 1 206 84 A 42 42 0 0 1 248 126"
            stroke="#D6AD55"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Vertices */}
          {[
            [180, 38],
            [242, 74],
            [242, 146],
            [180, 182],
            [118, 146],
            [118, 74],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r="3.2"
              fill={idx % 2 === 0 ? "#D6AD55" : "#F5F6FA"}
              className={idx === 0 ? "nova-svg-pulse" : undefined}
            />
          ))}

          {/* Editorial mathematical notation */}
          <text
            x="44"
            y="42"
            fill="#D6AD55"
            fillOpacity="0.85"
            fontSize="11"
            fontFamily="ui-monospace, monospace"
          >
            Σ aₙ = L
          </text>
          <text
            x="276"
            y="188"
            fill="#F5F6FA"
            fillOpacity="0.55"
            fontSize="11"
            fontFamily="ui-monospace, monospace"
          >
            Δ · π · φ
          </text>
        </svg>
      )}

      {slug === "physics" && (
        <svg
          viewBox="0 0 360 220"
          className="relative h-full w-full max-w-[360px]"
          fill="none"
        >
          {/* Equilibrium axis */}
          <line
            x1="28"
            y1="110"
            x2="332"
            y2="110"
            stroke="#F5F6FA"
            strokeOpacity="0.16"
            strokeWidth="1"
          />

          {/* Primary standing wave */}
          <path
            d="M 32 110 Q 72 34, 112 110 T 192 110 T 272 110 T 332 110"
            stroke="#3156A3"
            strokeWidth="2.2"
            fill="none"
          />

          {/* Secondary harmonic phase wave */}
          <path
            d="M 32 110 Q 72 168, 112 110 T 192 110 T 272 110 T 332 110"
            stroke="#D6AD55"
            strokeWidth="1.5"
            strokeDasharray="5 4"
            className="nova-svg-flow"
            fill="none"
          />

          {/* Central orbital potential well */}
          <ellipse
            cx="180"
            cy="110"
            rx="62"
            ry="26"
            transform="rotate(-22 180 110)"
            stroke="#F5F6FA"
            strokeOpacity="0.32"
            strokeWidth="1.1"
          />
          <ellipse
            cx="180"
            cy="110"
            rx="62"
            ry="26"
            transform="rotate(22 180 110)"
            stroke="#D6AD55"
            strokeOpacity="0.55"
            strokeWidth="1.1"
          />

          {/* Nucleus & orbital nodes */}
          <circle
            cx="180"
            cy="110"
            r="10"
            fill="#3156A3"
            stroke="#D6AD55"
            strokeWidth="1.5"
          />
          <circle cx="180" cy="110" r="3.5" fill="#D6AD55" />
          <circle
            cx="112"
            cy="110"
            r="4"
            fill="#F5F6FA"
            className="nova-svg-pulse"
          />
          <circle
            cx="248"
            cy="110"
            r="4"
            fill="#D6AD55"
            className="nova-svg-pulse"
          />

          {/* Notation */}
          <text
            x="40"
            y="42"
            fill="#D6AD55"
            fillOpacity="0.85"
            fontSize="11"
            fontFamily="ui-monospace, monospace"
          >
            ψ(x,t) = A·sin(kx−ωt)
          </text>
          <text
            x="278"
            y="188"
            fill="#F5F6FA"
            fillOpacity="0.55"
            fontSize="11"
            fontFamily="ui-monospace, monospace"
          >
            F = dp/dt
          </text>
        </svg>
      )}

      {slug === "english" && (
        <svg
          viewBox="0 0 360 220"
          className="relative h-full w-full max-w-[360px]"
          fill="none"
        >
          {/* Editorial manuscript frame */}
          <rect
            x="48"
            y="30"
            width="264"
            height="160"
            rx="12"
            fill="#101B32"
            fillOpacity="0.7"
            stroke="#F5F6FA"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          {/* Left margin rule */}
          <line
            x1="158"
            y1="48"
            x2="158"
            y2="172"
            stroke="#D6AD55"
            strokeOpacity="0.35"
            strokeWidth="1"
          />

          {/* Classical serif monograph "Aa" */}
          <text
            x="72"
            y="128"
            fill="#F5F6FA"
            fontSize="56"
            fontWeight="700"
            fontFamily="Georgia, serif"
          >
            Aa
          </text>
          <text
            x="74"
            y="156"
            fill="#D6AD55"
            fontSize="10"
            letterSpacing="2.4"
            fontFamily="ui-monospace, monospace"
          >
            RHETORIC · §01
          </text>

          {/* Structured academic discourse lines */}
          <rect
            x="176"
            y="62"
            width="108"
            height="6"
            rx="3"
            fill="#D6AD55"
            fillOpacity="0.85"
          />
          <rect
            x="176"
            y="80"
            width="116"
            height="4"
            rx="2"
            fill="#F5F6FA"
            fillOpacity="0.45"
          />
          <rect
            x="176"
            y="94"
            width="98"
            height="4"
            rx="2"
            fill="#F5F6FA"
            fillOpacity="0.35"
          />
          <rect
            x="176"
            y="108"
            width="112"
            height="4"
            rx="2"
            fill="#3156A3"
            fillOpacity="0.85"
            className="nova-svg-pulse"
          />
          <rect
            x="176"
            y="126"
            width="86"
            height="4"
            rx="2"
            fill="#F5F6FA"
            fillOpacity="0.3"
          />
          <rect
            x="176"
            y="140"
            width="104"
            height="4"
            rx="2"
            fill="#F5F6FA"
            fillOpacity="0.25"
          />

          {/* Quotation mark ornament */}
          <text
            x="278"
            y="174"
            fill="#D6AD55"
            fillOpacity="0.55"
            fontSize="26"
            fontFamily="Georgia, serif"
          >
            ”
          </text>
        </svg>
      )}

      {slug === "programming" && (
        <svg
          viewBox="0 0 360 220"
          className="relative h-full w-full max-w-[360px]"
          fill="none"
        >
          {/* Directed acyclic graph / binary tree edges */}
          <g
            stroke="#3156A3"
            strokeWidth="1.6"
            strokeDasharray="4 4"
            className="nova-svg-flow"
          >
            <line x1="180" y1="46" x2="112" y2="104" />
            <line x1="180" y1="46" x2="248" y2="104" />
            <line x1="112" y1="104" x2="78" y2="162" />
            <line x1="112" y1="104" x2="146" y2="162" />
            <line x1="248" y1="104" x2="214" y2="162" />
            <line x1="248" y1="104" x2="282" y2="162" />
            <line
              x1="146"
              y1="162"
              x2="214"
              y2="162"
              stroke="#D6AD55"
              strokeOpacity="0.55"
            />
          </g>

          {/* Root node */}
          <circle
            cx="180"
            cy="46"
            r="13"
            fill="#101B32"
            stroke="#D6AD55"
            strokeWidth="2"
          />
          <circle cx="180" cy="46" r="4.5" fill="#D6AD55" className="nova-svg-pulse" />

          {/* Intermediate nodes */}
          {[
            [112, 104],
            [248, 104],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle
                cx={cx}
                cy={cy}
                r="10"
                fill="#101B32"
                stroke="#3156A3"
                strokeWidth="1.8"
              />
              <circle cx={cx} cy={cy} r="3.5" fill="#F5F6FA" />
            </g>
          ))}

          {/* Leaf nodes */}
          {[
            [78, 162],
            [146, 162],
            [214, 162],
            [282, 162],
          ].map(([cx, cy], idx) => (
            <rect
              key={idx}
              x={cx - 8}
              y={cy - 8}
              width="16"
              height="16"
              rx="4"
              fill="#101B32"
              stroke={idx === 1 || idx === 2 ? "#D6AD55" : "#F5F6FA"}
              strokeOpacity="0.7"
              strokeWidth="1.4"
            />
          ))}

          {/* Monospace architecture markers */}
          <text
            x="38"
            y="42"
            fill="#D6AD55"
            fillOpacity="0.85"
            fontSize="11"
            fontFamily="ui-monospace, monospace"
          >
            {"{ DAG · AST }"}
          </text>
          <text
            x="258"
            y="42"
            fill="#F5F6FA"
            fillOpacity="0.55"
            fontSize="11"
            fontFamily="ui-monospace, monospace"
          >
            O(n log n)
          </text>
        </svg>
      )}
    </div>
  );
}

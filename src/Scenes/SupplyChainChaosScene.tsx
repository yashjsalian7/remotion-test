import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

// Scene 1: Supply Chain Chaos (0-3s)
export const SupplyChainChaosScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Network nodes representing the supply chain
  const nodes = [
    { label: "Brand", x: 200, y: 300, color: "#ef4136" },
    { label: "Suppliers", x: 400, y: 200, color: "#ef7f18" },
    { label: "Brokers", x: 600, y: 350, color: "#009999" },
    { label: "Agents", x: 800, y: 250, color: "#99cc33" },
    { label: "Distributors", x: 1000, y: 400, color: "#ef4136" },
    { label: "Product", x: 1600, y: 300, color: "#ef7f18" },
  ];

  // Complex tangled connections
  const connections = [
    { from: 0, to: 1 },
    { from: 1, to: 2 },
    { from: 2, to: 3 },
    { from: 3, to: 4 },
    { from: 1, to: 3 }, // Cross connection
    { from: 2, to: 4 }, // Cross connection
    { from: 0, to: 2 }, // Loop back
    { from: 4, to: 5 },
    { from: 3, to: 5 },
  ];

  // Animate lines appearing with subtle motion
  const lineProgress = interpolate(frame, [0, 45], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Floating animation for the tangled effect
  const floatOffset = Math.sin(frame * 0.05) * 8;

  // Text fade in
  const textOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateRight: "clamp",
  });

  const textY = spring({
    frame: frame - 30,
    fps,
    from: 20,
    to: 0,
    config: {
      damping: 200,
      mass: 2,
    },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#fcfcfc",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* SVG for network visualization */}
      <svg
        width="1920"
        height="1080"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
        }}
      >
        {/* Draw connections first (behind nodes) */}
        {connections.map((conn, i) => {
          const from = nodes[conn.from];
          const to = nodes[conn.to];

          // Add subtle curve and animation
          const curveOffset = (i % 2 === 0 ? 1 : -1) * 50 + floatOffset;
          const midX = (from.x + to.x) / 2;
          const midY = (from.y + to.y) / 2 + curveOffset;

          const pathLength = Math.sqrt(
            Math.pow(to.x - from.x, 2) + Math.pow(to.y - from.y, 2)
          );

          return (
            <path
              key={`connection-${i}`}
              d={`M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`}
              fill="none"
              stroke="#2a2522"
              strokeWidth="3"
              opacity={0.4}
              strokeDasharray={pathLength}
              strokeDashoffset={pathLength * (1 - lineProgress)}
              style={{
                transition: "all 0.3s ease",
              }}
            />
          );
        })}

        {/* Draw nodes */}
        {nodes.map((node, i) => {
          const nodeOpacity = interpolate(
            frame,
            [i * 8, i * 8 + 15],
            [0, 1],
            { extrapolateRight: "clamp" }
          );

          const nodeScale = spring({
            frame: frame - i * 8,
            fps,
            from: 0,
            to: 1,
            config: {
              damping: 200,
              mass: 1.5,
            },
          });

          return (
            <g key={`node-${i}`} opacity={nodeOpacity}>
              {/* Node circle */}
              <circle
                cx={node.x}
                cy={node.y}
                r={35 * nodeScale}
                fill={node.color}
                opacity={0.2}
              />
              <circle
                cx={node.x}
                cy={node.y}
                r={25 * nodeScale}
                fill={node.color}
              />

              {/* Node label */}
              <text
                x={node.x}
                y={node.y + 60}
                fill="#2a2522"
                fontSize="20"
                fontWeight="600"
                textAnchor="middle"
                fontFamily="Archivo, sans-serif"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Overlay text */}
      <div
        style={{
          position: "absolute",
          bottom: 150,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: textOpacity,
          transform: `translateY(${textY}px)`,
        }}
      >
        <h1
          style={{
            fontFamily: "Archivo, sans-serif",
            fontSize: 68,
            fontWeight: 700,
            color: "#2a2522",
            margin: 0,
            padding: "0 100px",
          }}
        >
          Buying chemicals shouldn't
          <br />
          feel this hard.
        </h1>
      </div>
    </AbsoluteFill>
  );
};

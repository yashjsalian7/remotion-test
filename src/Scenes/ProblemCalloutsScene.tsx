import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

// Scene 2: Problem Callouts (3-6s)
export const ProblemCalloutsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Same network structure but with problems highlighted
  const nodes = [
    { label: "Brand", x: 200, y: 300 },
    { label: "Suppliers", x: 400, y: 200 },
    { label: "Brokers", x: 600, y: 350 },
    { label: "Agents", x: 800, y: 250 },
    { label: "Distributors", x: 1000, y: 400 },
    { label: "Product", x: 1600, y: 300 },
  ];

  const connections = [
    { from: 0, to: 1 },
    { from: 1, to: 2 },
    { from: 2, to: 3 },
    { from: 3, to: 4 },
    { from: 1, to: 3 },
    { from: 2, to: 4 },
    { from: 0, to: 2 },
    { from: 4, to: 5 },
    { from: 3, to: 5 },
  ];

  // Problem callouts
  const problems = [
    { text: "• Risky", x: 350, y: 500, color: "#ef4136" },
    { text: "• Too complex", x: 700, y: 150, color: "#ef7f18" },
    { text: "• Compliance-heavy", x: 1050, y: 550, color: "#009999" },
    { text: "• Unreliable", x: 1400, y: 250, color: "#ef4136" },
  ];

  // Camera drift effect - slow pan across the network
  const cameraPan = interpolate(frame, [0, 90], [0, 150], {
    extrapolateRight: "clamp",
  });

  // Floating animation
  const floatOffset = Math.sin(frame * 0.05) * 8;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#fcfcfc",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          transform: `translateX(-${cameraPan}px)`,
          width: "100%",
          height: "100%",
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
          {/* Draw connections - now dimmer and heavier */}
          {connections.map((conn, i) => {
            const from = nodes[conn.from];
            const to = nodes[conn.to];

            const curveOffset = (i % 2 === 0 ? 1 : -1) * 50 + floatOffset;
            const midX = (from.x + to.x) / 2;
            const midY = (from.y + to.y) / 2 + curveOffset;

            return (
              <path
                key={`connection-${i}`}
                d={`M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`}
                fill="none"
                stroke="#2a2522"
                strokeWidth="4"
                opacity={0.5}
              />
            );
          })}

          {/* Draw nodes - slightly dimmed */}
          {nodes.map((node, i) => (
            <g key={`node-${i}`} opacity={0.7}>
              <circle
                cx={node.x}
                cy={node.y}
                r={35}
                fill="#2a2522"
                opacity={0.15}
              />
              <circle
                cx={node.x}
                cy={node.y}
                r={25}
                fill="#2a2522"
                opacity={0.4}
              />
              <text
                x={node.x}
                y={node.y + 60}
                fill="#2a2522"
                fontSize="20"
                fontWeight="600"
                textAnchor="middle"
                fontFamily="Archivo, sans-serif"
                opacity={0.6}
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>

        {/* Problem callouts */}
        {problems.map((problem, i) => {
          const calloutOpacity = interpolate(
            frame,
            [i * 15 + 10, i * 15 + 30],
            [0, 1],
            { extrapolateRight: "clamp" }
          );

          const calloutY = spring({
            frame: frame - (i * 15 + 10),
            fps,
            from: 30,
            to: 0,
            config: {
              damping: 200,
              mass: 2,
            },
          });

          const calloutScale = spring({
            frame: frame - (i * 15 + 10),
            fps,
            from: 0.8,
            to: 1,
            config: {
              damping: 200,
              mass: 1.5,
            },
          });

          return (
            <div
              key={`problem-${i}`}
              style={{
                position: "absolute",
                left: problem.x,
                top: problem.y,
                opacity: calloutOpacity,
                transform: `translateY(${calloutY}px) scale(${calloutScale})`,
              }}
            >
              <div
                style={{
                  backgroundColor: problem.color,
                  color: "white",
                  padding: "12px 24px",
                  borderRadius: "8px",
                  fontFamily: "Archivo, sans-serif",
                  fontSize: 24,
                  fontWeight: 700,
                  boxShadow: "0 8px 24px rgba(42, 37, 34, 0.2)",
                }}
              >
                {problem.text}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

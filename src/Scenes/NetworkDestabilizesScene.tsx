import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

// Scene 3: Network Destabilizes (6-10s)
export const NetworkDestabilizesScene: React.FC = () => {
  const frame = useCurrentFrame();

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

  // Gradual blur effect
  const blurAmount = interpolate(frame, [0, 120], [0, 8], {
    extrapolateRight: "clamp",
  });

  // Dim nodes progressively
  const nodeOpacity = interpolate(frame, [0, 120], [0.7, 0.2], {
    extrapolateRight: "clamp",
  });

  // Lines become more transparent
  const lineOpacity = interpolate(frame, [0, 120], [0.5, 0.15], {
    extrapolateRight: "clamp",
  });

  // Add chaotic motion
  const chaosIntensity = interpolate(frame, [0, 120], [0, 20], {
    extrapolateRight: "clamp",
  });

  const floatOffset = Math.sin(frame * 0.1) * chaosIntensity;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#fcfcfc",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          filter: `blur(${blurAmount}px)`,
          width: "100%",
          height: "100%",
        }}
      >
        <svg
          width="1920"
          height="1080"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
          }}
        >
          {/* Draw connections - becoming more transparent and blurred */}
          {connections.map((conn, i) => {
            const from = nodes[conn.from];
            const to = nodes[conn.to];

            const curveOffset = (i % 2 === 0 ? 1 : -1) * 50 + floatOffset * (i % 3);
            const midX = (from.x + to.x) / 2;
            const midY = (from.y + to.y) / 2 + curveOffset;

            return (
              <path
                key={`connection-${i}`}
                d={`M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`}
                fill="none"
                stroke="#2a2522"
                strokeWidth="4"
                opacity={lineOpacity}
              />
            );
          })}

          {/* Draw nodes - dimming */}
          {nodes.map((node, i) => {
            const jitter = Math.sin(frame * 0.15 + i) * chaosIntensity * 0.5;

            return (
              <g
                key={`node-${i}`}
                opacity={nodeOpacity}
                transform={`translate(${jitter}, ${-jitter})`}
              >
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
                  opacity={0.5}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Subtle overlay to convey inefficiency */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `radial-gradient(circle at center, transparent 30%, rgba(42, 37, 34, ${
            interpolate(frame, [0, 120], [0, 0.1], {
              extrapolateRight: "clamp",
            })
          }) 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};

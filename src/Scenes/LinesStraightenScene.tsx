import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

// Scene 4: Lines Straighten (10-14s)
export const LinesStraightenScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Starting positions (tangled)
  const startNodes = [
    { x: 200, y: 300 },
    { x: 400, y: 200 },
    { x: 600, y: 350 },
    { x: 800, y: 250 },
    { x: 1000, y: 400 },
    { x: 1600, y: 300 },
  ];

  // Ending positions (aligned on a line)
  const endNodes = [
    { x: 300, y: 540 },
    { x: 550, y: 540 },
    { x: 800, y: 540 },
    { x: 1050, y: 540 },
    { x: 1300, y: 540 },
    { x: 1550, y: 540 },
  ];

  // Smooth spring-based transition
  const transitionProgress = spring({
    frame,
    fps,
    from: 0,
    to: 1,
    config: {
      damping: 200,
      mass: 3,
    },
  });

  // Interpolate node positions
  const currentNodes = startNodes.map((start, i) => {
    const end = endNodes[i];
    return {
      x: interpolate(transitionProgress, [0, 1], [start.x, end.x]),
      y: interpolate(transitionProgress, [0, 1], [start.y, end.y]),
    };
  });

  // Lines become straight
  const lineY = interpolate(transitionProgress, [0, 1], [400, 540]);

  // Fade out the tangled network elements
  const networkOpacity = interpolate(frame, [0, 60], [0.3, 0], {
    extrapolateRight: "clamp",
  });

  // Fade in the smooth line
  const lineOpacity = interpolate(frame, [30, 90], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#fcfcfc",
        justifyContent: "center",
        alignItems: "center",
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
        {/* Old tangled connections fading out */}
        {frame < 60 && (
          <>
            {[[0, 1], [1, 2], [2, 3], [3, 4], [1, 3], [2, 4], [0, 2]].map(([from, to], i) => {
              const fromNode = currentNodes[from];
              const toNode = currentNodes[to];

              return (
                <line
                  key={`old-line-${i}`}
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  stroke="#2a2522"
                  strokeWidth="3"
                  opacity={networkOpacity}
                />
              );
            })}
          </>
        )}

        {/* New smooth continuous line */}
        <line
          x1={250}
          y1={lineY}
          x2={1650}
          y2={lineY}
          stroke="#ef4136"
          strokeWidth="6"
          opacity={lineOpacity}
          strokeLinecap="round"
        />

        {/* Nodes transitioning */}
        {currentNodes.map((node, i) => {
          const nodeOpacity = interpolate(
            frame,
            [0, 30, 90, 120],
            [0.4, 0.4, 1, 0],
            { extrapolateRight: "clamp" }
          );

          const nodeScale = interpolate(
            transitionProgress,
            [0, 1],
            [1, i === 0 || i === currentNodes.length - 1 ? 0.5 : 0]
          );

          return (
            <g key={`node-${i}`} opacity={nodeOpacity}>
              <circle
                cx={node.x}
                cy={node.y}
                r={20 * nodeScale}
                fill="#ef4136"
              />
            </g>
          );
        })}
      </svg>

      {/* Subtle text hint */}
      <div
        style={{
          position: "absolute",
          bottom: 200,
          textAlign: "center",
          width: "100%",
          opacity: interpolate(frame, [60, 90], [0, 0.3], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        <p
          style={{
            fontFamily: "Archivo, sans-serif",
            fontSize: 32,
            fontWeight: 400,
            color: "#2a2522",
            margin: 0,
          }}
        >
          One smooth, continuous line
        </p>
      </div>
    </AbsoluteFill>
  );
};

import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

// Improved Tracking Scene (with pause after flow shown)
export const TrackingMapImprovedScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Map background
  const mapOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Route animation progress
  const routeProgress = interpolate(frame, [30, 90], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Milestones - REMOVED "Dispatched", only showing: Packed -> Shipped -> In Transit -> Arrived
  const milestones = [
    { label: "Packed", x: 300, y: 450, delay: 40 },
    { label: "Shipped", x: 650, y: 350, delay: 60 },
    { label: "In Transit", x: 1000, y: 300, delay: 80 },
    { label: "Arrived", x: 1400, y: 400, delay: 100 },
  ];

  // Brief hold after animation completes (0.8s = 24 frames)
  const pauseBlur = interpolate(frame, [100, 110, 120, 130], [0, 0.5, 0.5, 0], {
    extrapolateRight: "clamp",
  });

  // Text - fades out quickly
  const textOpacity = interpolate(frame, [50, 80, 110, 130], [0, 1, 1, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#fcfcfc",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Map background (simplified world map visualization) */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          opacity: mapOpacity,
          background: "linear-gradient(180deg, #e6f4f7 0%, #f0f8fa 100%)",
          filter: `blur(${pauseBlur * 2}px)`,
          transition: "filter 0.5s ease",
        }}
      >
        {/* Simplified continents */}
        <svg
          width="1920"
          height="1080"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
          }}
        >
          {/* USA */}
          <path
            d="M 200 300 Q 400 250 600 300 Q 700 400 600 500 Q 400 520 200 450 Z"
            fill="#009999"
            opacity="0.2"
            stroke="#009999"
            strokeWidth="2"
          />

          {/* Europe */}
          <path
            d="M 1200 280 Q 1350 250 1500 300 Q 1520 380 1450 450 Q 1300 460 1200 400 Z"
            fill="#009999"
            opacity="0.2"
            stroke="#009999"
            strokeWidth="2"
          />

          {/* Shipping route line */}
          {routeProgress > 0 && (
            <>
              {/* Route path */}
              <path
                d="M 300 450 Q 900 200 1400 400"
                fill="none"
                stroke="#ef4136"
                strokeWidth="5"
                strokeDasharray="1800"
                strokeDashoffset={1800 * (1 - routeProgress)}
                strokeLinecap="round"
              />

              {/* Animated ship icon */}
              {routeProgress > 0 && routeProgress < 1 && (
                <g
                  transform={`translate(${interpolate(
                    routeProgress,
                    [0, 1],
                    [300, 1400]
                  )}, ${interpolate(routeProgress, [0, 0.5, 1], [450, 250, 400])})`}
                >
                  <circle r="14" fill="#ef4136" />
                  <circle r="24" fill="#ef4136" opacity="0.3" />
                </g>
              )}
            </>
          )}
        </svg>

        {/* Milestones */}
        {milestones.map((milestone, i) => {
          const milestoneOpacity = interpolate(
            frame,
            [milestone.delay, milestone.delay + 15],
            [0, 1],
            { extrapolateRight: "clamp" }
          );

          const milestoneY = spring({
            frame: frame - milestone.delay,
            fps,
            from: 30,
            to: 0,
            config: {
              damping: 200,
              mass: 1.5,
            },
          });

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: milestone.x,
                top: milestone.y,
                opacity: milestoneOpacity * (1 - pauseBlur * 0.3),
                transform: `translateY(${milestoneY}px)`,
                transition: "opacity 0.3s ease",
              }}
            >
              <div
                style={{
                  backgroundColor: "white",
                  padding: "16px 32px",
                  borderRadius: 12,
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)",
                  border: "2px solid #ef4136",
                  fontFamily: "Archivo, sans-serif",
                  fontSize: 26,
                  fontWeight: 700,
                  color: "#2a2522",
                  whiteSpace: "nowrap",
                }}
              >
                {milestone.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* "On track" text overlay */}
      {textOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            bottom: 120,
            left: 0,
            right: 0,
            textAlign: "center",
            opacity: textOpacity,
            transition: "opacity 0.3s ease",
          }}
        >
          <div
            style={{
              width: 60,
              height: 6,
              backgroundColor: "#009999",
              margin: "0 auto 20px",
              borderRadius: 3,
            }}
          />
          <h2
            style={{
              fontFamily: "Archivo, sans-serif",
              fontSize: 68,
              fontWeight: 700,
              color: "#2a2522",
              margin: 0,
            }}
          >
            On track.
          </h2>
        </div>
      )}
    </AbsoluteFill>
  );
};

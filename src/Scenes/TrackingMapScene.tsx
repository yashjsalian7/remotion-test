import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

// Scenes 13-14: Tracking with Map Animations (56-63s = 210 frames)
export const TrackingMapScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1: International tracking USA → Italy (0-105 frames)
  // Phase 2: Domestic tracking (105-210 frames)

  const isPhase1 = frame < 105;

  // Map background
  const mapOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Route animation progress for international
  const intlRouteProgress = interpolate(frame, [30, 90], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Route animation progress for domestic
  const domesticRouteProgress = interpolate(frame, [115, 180], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Map zoom for phase 2 (zoom into USA)
  const mapZoom = spring({
    frame: frame - 105,
    fps,
    from: 1,
    to: 2.5,
    config: {
      damping: 200,
      mass: 2.5,
    },
  });

  const mapPanX = spring({
    frame: frame - 105,
    fps,
    from: 0,
    to: -400,
    config: {
      damping: 200,
      mass: 2.5,
    },
  });

  // Milestones
  const intlMilestones = [
    { label: "Packed", x: 300, y: 450 },
    { label: "Shipped", x: 650, y: 350 },
    { label: "In Transit", x: 1000, y: 300 },
    { label: "Arrived", x: 1400, y: 400 },
  ];

  const domesticMilestones = [
    { label: "Manufacturing", x: 600, y: 500 },
    { label: "At Port", x: 1000, y: 400 },
    { label: "Dispatched", x: 1400, y: 500 },
  ];

  // Text
  const textOpacity = interpolate(frame, [40, 70, 95, 115], [0, 1, 1, 0], {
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
          transform: isPhase1
            ? "scale(1)"
            : `scale(${mapZoom}) translateX(${mapPanX}px)`,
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
          {isPhase1 && intlRouteProgress > 0 && (
            <>
              {/* Route path */}
              <path
                d="M 300 450 Q 900 200 1400 400"
                fill="none"
                stroke="#ef4136"
                strokeWidth="4"
                strokeDasharray="1800"
                strokeDashoffset={1800 * (1 - intlRouteProgress)}
                strokeLinecap="round"
              />

              {/* Animated ship/plane icon */}
              {intlRouteProgress > 0 && intlRouteProgress < 1 && (
                <g
                  transform={`translate(${interpolate(
                    intlRouteProgress,
                    [0, 1],
                    [300, 1400]
                  )}, ${interpolate(intlRouteProgress, [0, 0.5, 1], [450, 250, 400])})`}
                >
                  <circle r="12" fill="#ef4136" />
                  <circle r="20" fill="#ef4136" opacity="0.3" />
                </g>
              )}
            </>
          )}

          {/* Domestic route */}
          {!isPhase1 && domesticRouteProgress > 0 && (
            <>
              <path
                d="M 600 500 Q 800 450 1000 400 Q 1200 420 1400 500"
                fill="none"
                stroke="#ef4136"
                strokeWidth="5"
                strokeDasharray="1000"
                strokeDashoffset={1000 * (1 - domesticRouteProgress)}
                strokeLinecap="round"
              />

              {/* Truck icon */}
              {domesticRouteProgress > 0 && domesticRouteProgress < 1 && (
                <g
                  transform={`translate(${interpolate(
                    domesticRouteProgress,
                    [0, 0.5, 1],
                    [600, 1000, 1400]
                  )}, ${interpolate(domesticRouteProgress, [0, 0.5, 1], [500, 400, 500])})`}
                >
                  <circle r="14" fill="#ef4136" />
                  <circle r="24" fill="#ef4136" opacity="0.3" />
                </g>
              )}
            </>
          )}
        </svg>

        {/* Milestones */}
        {isPhase1
          ? intlMilestones.map((milestone, i) => {
              const milestoneOpacity = interpolate(
                frame,
                [40 + i * 15, 55 + i * 15],
                [0, 1],
                { extrapolateRight: "clamp" }
              );

              const milestoneY = spring({
                frame: frame - (40 + i * 15),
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
                    opacity: milestoneOpacity,
                    transform: `translateY(${milestoneY}px)`,
                  }}
                >
                  <div
                    style={{
                      backgroundColor: "white",
                      padding: "12px 24px",
                      borderRadius: 10,
                      boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)",
                      border: "2px solid #ef4136",
                      fontFamily: "Archivo, sans-serif",
                      fontSize: 22,
                      fontWeight: 700,
                      color: "#2a2522",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {milestone.label}
                  </div>
                </div>
              );
            })
          : domesticMilestones.map((milestone, i) => {
              const milestoneOpacity = interpolate(
                frame,
                [125 + i * 15, 140 + i * 15],
                [0, 1],
                { extrapolateRight: "clamp" }
              );

              const milestoneY = spring({
                frame: frame - (125 + i * 15),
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
                    opacity: milestoneOpacity,
                    transform: `translateY(${milestoneY}px) translateX(${mapPanX}px) scale(${
                      1 / mapZoom
                    })`,
                  }}
                >
                  <div
                    style={{
                      backgroundColor: "white",
                      padding: "12px 24px",
                      borderRadius: 10,
                      boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)",
                      border: "2px solid #ef4136",
                      fontFamily: "Archivo, sans-serif",
                      fontSize: 22,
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
      {isPhase1 && textOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            bottom: 120,
            left: 0,
            right: 0,
            textAlign: "center",
            opacity: textOpacity,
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

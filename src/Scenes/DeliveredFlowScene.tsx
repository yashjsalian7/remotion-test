import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

// Delivered Flow Scene - Smooth and Extended
export const DeliveredFlowScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timeline fade in
  const fadeIn = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Timeline progress - slower, smoother animation
  const timelineProgress = spring({
    frame: frame - 20,
    fps,
    from: 0,
    to: 1,
    config: {
      damping: 300, // Increased damping for smoother motion
      mass: 4, // Increased mass for more weight
      stiffness: 50, // Lower stiffness for gentler motion
    },
  });

  // Pause period (frames 140-230 = 3-4 seconds pause before next slide)
  const pauseOpacity = interpolate(frame, [140, 160, 210, 230], [1, 0.95, 0.95, 1], {
    extrapolateRight: "clamp",
  });

  // Milestones
  const milestones = [
    { label: "Enquiry", position: 0 },
    { label: "Confirmed", position: 0.33 },
    { label: "In Transit", position: 0.67 },
    { label: "Delivered", position: 1 },
  ];

  // Text
  const textOpacity = interpolate(frame, [100, 130], [0, 1], {
    extrapolateRight: "clamp",
  });

  const textY = spring({
    frame: frame - 100,
    fps,
    from: 30,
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
      <div
        style={{
          position: "absolute",
          width: "85%",
          height: "60%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 80,
          opacity: fadeIn * pauseOpacity,
          transition: "opacity 0.5s ease",
        }}
      >
        {/* Timeline bar */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 16,
            backgroundColor: "#f1f2f2",
            borderRadius: 8,
          }}
        >
          {/* Progress */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: `${timelineProgress * 100}%`,
              background: "linear-gradient(90deg, #99cc33 0%, #8fb531 100%)",
              borderRadius: 8,
              boxShadow: "0 4px 16px rgba(153, 204, 51, 0.4)",
              transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          />

          {/* Milestones */}
          {milestones.map((milestone, i) => {
            const xPos = milestone.position * 100;
            const isActive = timelineProgress >= milestone.position;
            const isCompleted = timelineProgress > milestone.position + 0.05;

            const dotScale = spring({
              frame: frame - (20 + i * 40),
              fps,
              from: 0,
              to: 1,
              config: {
                damping: 200,
                mass: 1.5,
              },
            });

            // Pulse effect for delivered
            const isPulse = i === 3 && isActive;
            const pulseScale = isPulse ? 1 + Math.sin((frame - 120) * 0.15) * 0.15 : 1;

            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: `${xPos}%`,
                  top: "50%",
                  transform: `translate(-50%, -50%) scale(${dotScale})`,
                }}
              >
                {/* Dot */}
                <div
                  style={{
                    width: isActive ? 40 : 32,
                    height: isActive ? 40 : 32,
                    borderRadius: "50%",
                    backgroundColor: isActive ? "#99cc33" : "#f1f2f2",
                    border: `5px solid ${isActive ? "#99cc33" : "#e2e2e2"}`,
                    boxShadow: isActive ? "0 6px 20px rgba(153, 204, 51, 0.5)" : "none",
                    transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                    transform: `scale(${pulseScale})`,
                  }}
                />

                {/* Checkmark for completed milestones */}
                {isCompleted && (
                  <div
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      width: 20,
                      height: 20,
                    }}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                )}

                {/* Label */}
                <p
                  style={{
                    position: "absolute",
                    top: 70,
                    left: "50%",
                    transform: "translateX(-50%)",
                    fontFamily: "Archivo, sans-serif",
                    fontSize: 28,
                    fontWeight: 700,
                    color: "#2a2522",
                    opacity: isActive ? 1 : 0.5,
                    margin: 0,
                    whiteSpace: "nowrap",
                    transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                >
                  {milestone.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Text overlay */}
      {textOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            bottom: 120,
            left: 0,
            right: 0,
            textAlign: "center",
            opacity: textOpacity * pauseOpacity,
            transform: `translateY(${textY}px)`,
            transition: "opacity 0.5s ease",
          }}
        >
          <div
            style={{
              width: 60,
              height: 6,
              backgroundColor: "#99cc33",
              margin: "0 auto 20px",
              borderRadius: 3,
            }}
          />
          <h2
            style={{
              fontFamily: "Archivo, sans-serif",
              fontSize: 72,
              fontWeight: 700,
              color: "#2a2522",
              margin: 0,
            }}
          >
            Delivered.
          </h2>
        </div>
      )}
    </AbsoluteFill>
  );
};

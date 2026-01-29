import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, staticFile } from "remotion";

// Order Flow Scene with Pause (Enquiry Sent -> Pricing Received)
export const OrderFlowWithPauseScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fade in
  const fadeIn = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Flow appears
  const flowOpacity = interpolate(frame, [40, 70], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Background blur during brief pause (frames 90-135 = 3-4.5 seconds, holding for 1.5 seconds)
  const bgBlur = interpolate(frame, [90, 100, 130, 140], [0, 2, 2, 0], {
    extrapolateRight: "clamp",
  });

  // Status pills
  const statuses = [
    { label: "Enquiry Sent", color: "#ef7f18", x: 300, delay: 50 },
    { label: "Pricing Received", color: "#009999", x: 960, delay: 80 },
    { label: "In Transit", color: "#99cc33", x: 1620, delay: 110 },
  ];

  // Arrow animation
  const arrow1Progress = interpolate(frame, [60, 90], [0, 1], {
    extrapolateRight: "clamp",
  });

  const arrow2Progress = interpolate(frame, [90, 120], [0, 1], {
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
      {/* Background image - order listing */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          opacity: fadeIn,
          filter: `blur(${bgBlur}px)`,
          transition: "filter 0.5s ease",
        }}
      >
        <img
          src={staticFile("Active Orders_Order Listing.jpg")}
          alt="Order Listing"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: "scale(1.05)",
          }}
        />
        {/* Light overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `rgba(252, 252, 252, ${interpolate(bgBlur, [0, 2], [0.3, 0.6])})`,
          }}
        />
      </div>

      {/* Flow visualization */}
      {flowOpacity > 0 && (
        <div
          style={{
            position: "relative",
            zIndex: 10,
            width: "90%",
            height: 300,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: flowOpacity,
          }}
        >
          {/* Status pills */}
          {statuses.map((status, i) => {
            const pillOpacity = interpolate(frame, [status.delay, status.delay + 20], [0, 1], {
              extrapolateRight: "clamp",
            });

            const pillScale = spring({
              frame: frame - status.delay,
              fps,
              from: 0.7,
              to: 1,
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
                  left: status.x - 150,
                  top: "50%",
                  transform: `translateY(-50%) scale(${pillScale})`,
                  opacity: pillOpacity,
                }}
              >
                <div
                  style={{
                    padding: "24px 40px",
                    backgroundColor: status.color,
                    color: "white",
                    borderRadius: 20,
                    fontFamily: "Archivo, sans-serif",
                    fontSize: 32,
                    fontWeight: 700,
                    boxShadow: "0 12px 40px rgba(0, 0, 0, 0.2)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {status.label}
                </div>
              </div>
            );
          })}

          {/* Arrow 1: Enquiry -> Pricing */}
          {arrow1Progress > 0 && (
            <svg
              style={{
                position: "absolute",
                left: 450,
                top: "50%",
                transform: "translateY(-50%)",
              }}
              width="300"
              height="80"
            >
              <defs>
                <marker
                  id="arrowhead1"
                  markerWidth="10"
                  markerHeight="10"
                  refX="9"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3, 0 6" fill="#2a2522" />
                </marker>
              </defs>
              <line
                x1="0"
                y1="40"
                x2={300 * arrow1Progress}
                y2="40"
                stroke="#2a2522"
                strokeWidth="6"
                markerEnd="url(#arrowhead1)"
                strokeLinecap="round"
              />
            </svg>
          )}

          {/* Arrow 2: Pricing -> In Transit */}
          {arrow2Progress > 0 && (
            <svg
              style={{
                position: "absolute",
                left: 1110,
                top: "50%",
                transform: "translateY(-50%)",
              }}
              width="300"
              height="80"
            >
              <line
                x1="0"
                y1="40"
                x2={300 * arrow2Progress}
                y2="40"
                stroke="#2a2522"
                strokeWidth="6"
                markerEnd="url(#arrowhead1)"
                strokeLinecap="round"
              />
            </svg>
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};

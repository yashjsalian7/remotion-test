import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, staticFile } from "remotion";

// Scene 6: Logo to UI Transition (18-22s)
export const LogoToUIScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo fade out
  const logoOpacity = interpolate(frame, [0, 40], [1, 0], {
    extrapolateRight: "clamp",
  });

  // Dashboard fade in
  const dashboardOpacity = interpolate(frame, [30, 70], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Dashboard starts blurred then sharpens
  const dashboardBlur = interpolate(frame, [30, 90], [15, 0], {
    extrapolateRight: "clamp",
  });

  // Dashboard scales in slightly
  const dashboardScale = spring({
    frame: frame - 30,
    fps,
    from: 1.1,
    to: 1,
    config: {
      damping: 200,
      mass: 2.5,
    },
  });

  // Logo breathes before fading
  const breatheScale = 1 + Math.sin(frame * 0.08) * 0.02;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#fcfcfc",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* REMOVED: Logo fading out - we go straight to dashboard */}

      {/* Dashboard UI fading in */}
      {dashboardOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            opacity: dashboardOpacity,
          }}
        >
          <img
            src={staticFile("Dashboard_Filled_UI.svg")}
            alt="Dashboard"
            style={{
              width: "85%",
              height: "auto",
              filter: `blur(${dashboardBlur}px)`,
              transform: `scale(${dashboardScale})`,
              boxShadow: "0 30px 60px rgba(42, 37, 34, 0.2)",
              borderRadius: 16,
              border: "1px solid rgba(42, 37, 34, 0.1)",
            }}
          />
        </div>
      )}

      {/* Subtle grid overlay during transition */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: interpolate(frame, [20, 50, 80], [0, 0.05, 0], {
            extrapolateRight: "clamp",
          }),
          backgroundImage: `
            linear-gradient(0deg, rgba(42, 37, 34, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(42, 37, 34, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

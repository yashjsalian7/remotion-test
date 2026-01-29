import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, staticFile } from "remotion";

// Scene 5: Logo Morph (14-18s)
export const LogoMorphScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Line morphs into logo shape
  const lineToLogoProgress = interpolate(frame, [0, 60], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Logo scales in
  const logoScale = spring({
    frame: frame - 30,
    fps,
    from: 0.3,
    to: 1,
    config: {
      damping: 200,
      mass: 2,
    },
  });

  // Logo opacity
  const logoOpacity = interpolate(frame, [20, 50], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Line fades out
  const lineOpacity = interpolate(frame, [0, 40], [1, 0], {
    extrapolateRight: "clamp",
  });

  // Subtitle appears
  const subtitleOpacity = interpolate(frame, [60, 90], [0, 1], {
    extrapolateRight: "clamp",
  });

  const subtitleY = spring({
    frame: frame - 60,
    fps,
    from: 30,
    to: 0,
    config: {
      damping: 200,
      mass: 2,
    },
  });

  // Logo breathes subtly at the end
  const breatheScale = frame > 90 ? 1 + Math.sin((frame - 90) * 0.08) * 0.02 : 1;

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #fcfcfc 0%, #f6f6f6 100%)",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Smooth line that fades out */}
      {lineOpacity > 0 && (
        <svg
          width="1920"
          height="1080"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
          }}
        >
          <line
            x1={250}
            y1={540}
            x2={1650}
            y2={540}
            stroke="#ef4136"
            strokeWidth="6"
            opacity={lineOpacity}
            strokeLinecap="round"
          />
        </svg>
      )}

      {/* Elchemy Logo */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 60,
          opacity: logoOpacity,
          transform: `scale(${logoScale * breatheScale})`,
        }}
      >
        {/* Logo Image */}
        <img
          src={staticFile("Elchemy-grayscale-lightbg.png")}
          alt="Elchemy"
          style={{
            width: 600,
            height: "auto",
          }}
        />

        {/* Subtitle text */}
        <div
          style={{
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleY}px)`,
          }}
        >
          <p
            style={{
              fontFamily: "Archivo, sans-serif",
              fontSize: 42,
              fontWeight: 400,
              color: "#2a2522",
              margin: 0,
              textAlign: "center",
            }}
          >
            Reimagining chemical distribution
          </p>
        </div>
      </div>

      {/* Subtle decorative elements */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: interpolate(frame, [40, 80], [0, 0.03], {
            extrapolateRight: "clamp",
          }),
          background: `
            radial-gradient(circle at 20% 30%, #ef4136 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, #009999 0%, transparent 50%)
          `,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

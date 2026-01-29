import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, staticFile } from "remotion";

// Scene 18: Outro with Logo & CTA (76-80s = 120 frames)
export const OutroSceneNew: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Dashboard fades out
  const dashboardOpacity = interpolate(frame, [0, 30], [0.3, 0], {
    extrapolateRight: "clamp",
  });

  const dashboardBlur = interpolate(frame, [0, 30], [3, 20], {
    extrapolateRight: "clamp",
  });

  // Logo fades in
  const logoOpacity = interpolate(frame, [20, 50], [0, 1], {
    extrapolateRight: "clamp",
  });

  const logoScale = spring({
    frame: frame - 20,
    fps,
    from: 0.8,
    to: 1,
    config: {
      damping: 200,
      mass: 2,
    },
  });

  // Headline appears
  const headlineOpacity = interpolate(frame, [40, 65], [0, 1], {
    extrapolateRight: "clamp",
  });

  const headlineY = spring({
    frame: frame - 40,
    fps,
    from: 30,
    to: 0,
    config: {
      damping: 200,
      mass: 2,
    },
  });

  // CTA button appears
  const ctaOpacity = interpolate(frame, [60, 85], [0, 1], {
    extrapolateRight: "clamp",
  });

  const ctaScale = spring({
    frame: frame - 60,
    fps,
    from: 0.8,
    to: 1,
    config: {
      damping: 200,
      mass: 1.5,
    },
  });

  // Subtext appears
  const subtextOpacity = interpolate(frame, [75, 95], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Brand shapes decoration
  const shapesOpacity = interpolate(frame, [30, 60], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #fcfcfc 0%, #f6f6f6 100%)",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Dashboard fading out */}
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
            filter: `blur(${dashboardBlur}px)`,
          }}
        >
          <img
            src={staticFile("Dashboard_Filled_UI.svg")}
            alt="Dashboard"
            style={{
              width: "85%",
              height: "auto",
            }}
          />
        </div>
      )}

      {/* Brand shape decorations */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 500,
          height: 400,
          opacity: shapesOpacity,
          overflow: "hidden",
        }}
      >
        {/* Red to Gold parallelogram */}
        <div
          style={{
            position: "absolute",
            top: 80,
            right: 100,
            width: 300,
            height: 200,
            background: "linear-gradient(135deg, #ef4136 0%, #ef7f18 100%)",
            transform: "skewX(-20deg)",
            opacity: 0.15,
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: 500,
          height: 400,
          opacity: shapesOpacity,
          overflow: "hidden",
        }}
      >
        {/* Cyan to Green parallelogram */}
        <div
          style={{
            position: "absolute",
            bottom: 80,
            left: 100,
            width: 300,
            height: 200,
            background: "linear-gradient(135deg, #009999 0%, #99cc33 100%)",
            transform: "skewX(-20deg)",
            opacity: 0.15,
          }}
        />
      </div>

      {/* Main content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 50,
          zIndex: 10,
        }}
      >
        {/* Logo */}
        {logoOpacity > 0 && (
          <div
            style={{
              opacity: logoOpacity,
              transform: `scale(${logoScale})`,
            }}
          >
            <img
              src={staticFile("Elchemy-grayscale-lightbg.png")}
              alt="Elchemy"
              style={{
                width: 500,
                height: "auto",
              }}
            />
          </div>
        )}

        {/* Headline */}
        {headlineOpacity > 0 && (
          <div
            style={{
              opacity: headlineOpacity,
              transform: `translateY(${headlineY}px)`,
              textAlign: "center",
            }}
          >
            <h1
              style={{
                fontFamily: "Archivo, sans-serif",
                fontSize: 68,
                fontWeight: 700,
                color: "#2a2522",
                margin: 0,
                lineHeight: 1.2,
              }}
            >
              Chemical procurement.
              <br />
              <span style={{ color: "#ef4136" }}>Simplified</span>
            </h1>
          </div>
        )}

        {/* CTA Button */}
        {ctaOpacity > 0 && (
          <div
            style={{
              opacity: ctaOpacity,
              transform: `scale(${ctaScale})`,
            }}
          >
            <div
              style={{
                padding: "24px 60px",
                backgroundColor: "#ef4136",
                color: "white",
                borderRadius: 60,
                fontFamily: "Archivo, sans-serif",
                fontSize: 36,
                fontWeight: 700,
                boxShadow: "0 20px 50px rgba(239, 65, 54, 0.4)",
                cursor: "pointer",
                textAlign: "center",
              }}
            >
              www.elchemy.com
            </div>
          </div>
        )}

        {/* Subtext */}
        {subtextOpacity > 0 && (
          <div
            style={{
              opacity: subtextOpacity,
              textAlign: "center",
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
              Start today
            </p>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

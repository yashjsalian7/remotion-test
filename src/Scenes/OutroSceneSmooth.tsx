import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, staticFile } from "remotion";

// Smooth Outro Scene with Calm Timing
export const OutroSceneSmooth: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Dashboard fades out VERY slowly and smoothly
  const dashboardOpacity = interpolate(frame, [0, 60], [0.15, 0], {
    extrapolateRight: "clamp",
  });

  const dashboardBlur = interpolate(frame, [0, 60], [3, 30], {
    extrapolateRight: "clamp",
  });

  // Logo fades in ultra gently
  const logoOpacity = interpolate(frame, [40, 100], [0, 1], {
    extrapolateRight: "clamp",
  });

  const logoScale = spring({
    frame: frame - 40,
    fps,
    from: 0.92,
    to: 1,
    config: {
      damping: 400, // Very smooth
      mass: 4, // Heavy, calm
      stiffness: 50,
    },
  });

  // Headline appears smoothly
  const headlineOpacity = interpolate(frame, [80, 130], [0, 1], {
    extrapolateRight: "clamp",
  });

  const headlineY = spring({
    frame: frame - 80,
    fps,
    from: 50,
    to: 0,
    config: {
      damping: 400,
      mass: 4,
      stiffness: 50,
    },
  });

  // CTA button appears gracefully
  const ctaOpacity = interpolate(frame, [120, 165], [0, 1], {
    extrapolateRight: "clamp",
  });

  const ctaScale = spring({
    frame: frame - 120,
    fps,
    from: 0.88,
    to: 1,
    config: {
      damping: 400,
      mass: 3.5,
      stiffness: 50,
    },
  });

  // Subtext appears delicately
  const subtextOpacity = interpolate(frame, [155, 195], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Brand shapes decoration - very gentle
  const shapesOpacity = interpolate(frame, [50, 110], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Long pause and then ultra-smooth fade out
  // Pause from frame 250-310 (2 seconds), then fade 310-360 (1.7 seconds)
  const finalFadeOut = interpolate(frame, [310, 360], [1, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #fcfcfc 0%, #f6f6f6 100%)",
        justifyContent: "center",
        alignItems: "center",
        opacity: finalFadeOut,
        transition: "opacity 1s cubic-bezier(0.4, 0, 0.2, 1)",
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
            transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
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
          opacity: shapesOpacity * finalFadeOut,
          overflow: "hidden",
          transition: "opacity 0.5s ease",
        }}
      >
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
          opacity: shapesOpacity * finalFadeOut,
          overflow: "hidden",
          transition: "opacity 0.5s ease",
        }}
      >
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
          gap: 60,
          zIndex: 10,
        }}
      >
        {/* Logo */}
        {logoOpacity > 0 && (
          <div
            style={{
              opacity: logoOpacity * finalFadeOut,
              transform: `scale(${logoScale})`,
              transition: "opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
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
              opacity: headlineOpacity * finalFadeOut,
              transform: `translateY(${headlineY}px)`,
              textAlign: "center",
              transition: "opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            <h1
              style={{
                fontFamily: "Archivo, sans-serif",
                fontSize: 68,
                fontWeight: 700,
                color: "#2a2522",
                margin: 0,
                lineHeight: 1.3,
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
              opacity: ctaOpacity * finalFadeOut,
              transform: `scale(${ctaScale})`,
              transition: "opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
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
              opacity: subtextOpacity * finalFadeOut,
              textAlign: "center",
              transition: "opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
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

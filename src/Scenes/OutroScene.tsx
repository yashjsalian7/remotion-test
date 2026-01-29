import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
} from "remotion";

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const logoScale = spring({
    frame: frame - 15,
    fps,
    config: {
      damping: 80,
    },
  });

  const logoOpacity = interpolate(frame, [15, 45], [0, 1], {
    extrapolateRight: "clamp",
  });

  const textOpacity = interpolate(frame, [40, 70], [0, 1], {
    extrapolateRight: "clamp",
  });

  const textY = interpolate(frame, [40, 70], [20, 0], {
    extrapolateRight: "clamp",
  });

  const ctaOpacity = interpolate(frame, [70, 100], [0, 1], {
    extrapolateRight: "clamp",
  });

  const ctaScale = spring({
    frame: frame - 70,
    fps,
    config: {
      damping: 80,
    },
  });

  // Brand shape decorations
  const shape1Opacity = interpolate(frame, [20, 50], [0, 0.6], {
    extrapolateRight: "clamp",
  });

  const shape2Opacity = interpolate(frame, [30, 60], [0, 0.6], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#fcfcfc",
        justifyContent: "center",
        alignItems: "center",
        opacity: fadeIn,
      }}
    >
      {/* Brand shape decorations */}
      <div
        style={{
          position: "absolute",
          top: 100,
          right: 150,
          width: 200,
          height: 200,
          background: "linear-gradient(135deg, #ef4136 0%, #ef7f18 100%)",
          transform: "rotate(60deg) skewX(-30deg)",
          opacity: shape1Opacity,
          borderRadius: 20,
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: 150,
          left: 200,
          width: 250,
          height: 250,
          background: "linear-gradient(135deg, #009999 0%, #99cc33 100%)",
          transform: "rotate(-45deg) skewX(-30deg)",
          opacity: shape2Opacity,
          borderRadius: 25,
        }}
      />

      <div
        style={{
          textAlign: "center",
          position: "relative",
          zIndex: 10,
        }}
      >
        {/* Logo */}
        <div
          style={{
            opacity: logoOpacity,
            transform: `scale(${logoScale})`,
            marginBottom: 50,
          }}
        >
          <Img
            src={staticFile("Elchemy-grayscale-lightbg.png")}
            style={{
              width: 550,
              height: "auto",
            }}
          />
        </div>

        {/* Headline */}
        <h2
          style={{
            fontSize: 68,
            fontWeight: 700,
            color: "#2a2522",
            margin: 0,
            fontFamily: "'Archivo', sans-serif",
            opacity: textOpacity,
            transform: `translateY(${textY}px)`,
          }}
        >
          Experience the Future of
        </h2>
        <h2
          style={{
            fontSize: 68,
            fontWeight: 700,
            color: "#2a2522",
            margin: "10px 0 60px 0",
            fontFamily: "'Archivo', sans-serif",
            opacity: textOpacity,
            transform: `translateY(${textY}px)`,
          }}
        >
          Chemical Sourcing
        </h2>

        {/* CTA */}
        <div
          style={{
            opacity: ctaOpacity,
            transform: `scale(${ctaScale})`,
          }}
        >
          <div
            style={{
              backgroundColor: "#ef4136",
              color: "white",
              padding: "24px 70px",
              borderRadius: 60,
              fontSize: 42,
              fontWeight: 700,
              fontFamily: "'Archivo', sans-serif",
              display: "inline-block",
              boxShadow: "0 12px 35px rgba(239, 65, 54, 0.35)",
              marginBottom: 30,
            }}
          >
            elchemy.com
          </div>

          <p
            style={{
              fontSize: 32,
              color: "#2a2522",
              margin: "30px 0 0 0",
              fontFamily: "'Archivo', sans-serif",
              fontWeight: 400,
              opacity: 0.8,
            }}
          >
            Get in touch today
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

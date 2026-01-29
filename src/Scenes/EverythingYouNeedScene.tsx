import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, staticFile } from "remotion";

// New Scene: Everything You Need (after Logo)
export const EverythingYouNeedScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background image fades in
  const bgOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Text appears
  const textOpacity = interpolate(frame, [40, 70], [0, 1], {
    extrapolateRight: "clamp",
  });

  const textY = spring({
    frame: frame - 40,
    fps,
    from: 40,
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
      {/* Blurred background image */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          opacity: bgOpacity,
        }}
      >
        <img
          src={staticFile("Active Orders_Order Listing.jpg")}
          alt="Order Listing"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "blur(8px)",
            transform: "scale(1.1)", // Slightly scale up to hide blur edges
          }}
        />
        {/* Dark overlay for text visibility */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(252, 252, 252, 0.7)",
          }}
        />
      </div>

      {/* Text content */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          opacity: textOpacity,
          transform: `translateY(${textY}px)`,
        }}
      >
        {/* Accent bar */}
        <div
          style={{
            width: 60,
            height: 6,
            backgroundColor: "#ef4136",
            margin: "0 auto 30px",
            borderRadius: 3,
          }}
        />

        <h1
          style={{
            fontFamily: "Archivo, sans-serif",
            fontSize: 72,
            fontWeight: 700,
            color: "#2a2522",
            margin: "0 0 20px 0",
            lineHeight: 1.2,
          }}
        >
          Everything you need.
        </h1>
        <p
          style={{
            fontFamily: "Archivo, sans-serif",
            fontSize: 48,
            fontWeight: 400,
            color: "#2a2522",
            margin: 0,
          }}
        >
          At one place.
        </p>
      </div>
    </AbsoluteFill>
  );
};

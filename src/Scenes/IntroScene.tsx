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

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    config: {
      damping: 80,
    },
  });

  const logoOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  const taglineOpacity = interpolate(frame, [40, 70], [0, 1], {
    extrapolateRight: "clamp",
  });

  const taglineY = interpolate(frame, [40, 70], [20, 0], {
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [140, 180], [1, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#fcfcfc",
        justifyContent: "center",
        alignItems: "center",
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          transform: `scale(${logoScale})`,
          textAlign: "center",
          opacity: logoOpacity,
        }}
      >
        <Img
          src={staticFile("Elchemy-grayscale-lightbg.png")}
          style={{
            width: 600,
            height: "auto",
            marginBottom: 40,
          }}
        />
        <p
          style={{
            fontSize: 42,
            color: "#2a2522",
            margin: "40px 0 0 0",
            fontFamily: "'Archivo', sans-serif",
            opacity: taglineOpacity,
            fontWeight: 400,
            transform: `translateY(${taglineY}px)`,
            maxWidth: 900,
            lineHeight: 1.5,
          }}
        >
          Your Tech-Enabled Chemical Export Platform
        </p>
      </div>
    </AbsoluteFill>
  );
};

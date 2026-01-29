import React from "react";
import { useCurrentFrame, interpolate, AbsoluteFill } from "remotion";

interface SmoothTransitionProps {
  children: React.ReactNode;
  durationInFrames: number;
  fadeInDuration?: number;
  fadeOutDuration?: number;
}

// Ultra-smooth transition wrapper for all scenes
export const SmoothTransition: React.FC<SmoothTransitionProps> = ({
  children,
  durationInFrames,
  fadeInDuration = 20,
  fadeOutDuration = 20,
}) => {
  const frame = useCurrentFrame();

  // Smooth fade in at start
  const fadeIn = interpolate(
    frame,
    [0, fadeInDuration],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Smooth fade out at end
  const fadeOut = interpolate(
    frame,
    [durationInFrames - fadeOutDuration, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <AbsoluteFill
      style={{
        opacity,
        transition: "opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

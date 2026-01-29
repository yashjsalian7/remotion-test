import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, staticFile } from "remotion";

// Simplified Product Details Scene (no pricing/enquiry)
export const ProductDetailsSimpleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Product listing zoom
  const zoomScale = spring({
    frame,
    fps,
    from: 1,
    to: 1.2,
    config: {
      damping: 200,
      mass: 2.5,
    },
  });

  // Fade in
  const opacity = interpolate(frame, [0, 30], [0, 1], {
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
      {/* Product listing screenshot */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${zoomScale})`,
          opacity,
        }}
      >
        <img
          src={staticFile("Products Listing_SEO.png")}
          alt="Product Details"
          style={{
            width: "80%",
            height: "auto",
            borderRadius: 16,
            border: "1px solid rgba(42, 37, 34, 0.1)",
            boxShadow: "0 30px 60px rgba(42, 37, 34, 0.25)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

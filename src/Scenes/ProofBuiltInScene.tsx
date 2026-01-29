import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, staticFile } from "remotion";

// Proof Built In Scene - Stuffing Photos
export const ProofBuiltInScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Stuffing photos from the folder
  const photos = [
    "stuffing-photos/1893b274-414e-417a-963e-d67a0ab1fe4e_IMG20251125101759.jpg",
    "stuffing-photos/1ef9896c-39f0-4001-98ea-addfb6124760_IMG20251125101237.jpg",
    "stuffing-photos/5e61c21e-f5bc-4e18-8d7c-5d9597ee8db2_IMG20251125100938.jpg",
    "stuffing-photos/618d17a4-8361-4988-a830-10703a78fd65_WhatsApp_Image_2026-01-14_at_4.17.37_PM.jpeg",
    "stuffing-photos/a0aa38e3-1ea8-4ba9-ae44-4b4833d1384d_WhatsApp_Image_2026-01-14_at_4.17.57_PM_1.jpeg",
    "stuffing-photos/a9b106be-7cab-4a4f-af20-0d4629b06648_WhatsApp_Image_2026-01-14_at_4.17.26_PM.jpeg",
  ];

  // Grid fades in
  const gridOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  // No highlights - just show the slide for 5 seconds

  // Text appears
  const textOpacity = interpolate(frame, [40, 70], [0, 1], {
    extrapolateRight: "clamp",
  });

  const textY = spring({
    frame: frame - 40,
    fps,
    from: 30,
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
      {/* Images grid */}
      <div
        style={{
          position: "absolute",
          width: "90%",
          height: "75%",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 40,
          padding: 60,
          opacity: gridOpacity,
        }}
      >
        {photos.map((photo, i) => {
          const imgOpacity = interpolate(frame, [10 + i * 8, 30 + i * 8], [0, 1], {
            extrapolateRight: "clamp",
          });

          const imgScale = spring({
            frame: frame - (10 + i * 8),
            fps,
            from: 0.9,
            to: 1,
            config: {
              damping: 200,
              mass: 2,
            },
          });

          return (
            <div
              key={i}
              style={{
                borderRadius: 16,
                overflow: "hidden",
                boxShadow: "0 20px 40px rgba(42, 37, 34, 0.2)",
                opacity: imgOpacity,
                transform: `scale(${imgScale})`,
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              <img
                src={staticFile(photo)}
                alt={`Stuffing ${i + 1}`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Text overlay */}
      {textOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            bottom: 80,
            left: 0,
            right: 0,
            textAlign: "center",
            opacity: textOpacity,
            transform: `translateY(${textY}px)`,
          }}
        >
          <div
            style={{
              width: 60,
              height: 6,
              backgroundColor: "#99cc33",
              margin: "0 auto 20px",
              borderRadius: 3,
            }}
          />
          <h2
            style={{
              fontFamily: "Archivo, sans-serif",
              fontSize: 68,
              fontWeight: 700,
              color: "#2a2522",
              margin: 0,
            }}
          >
            Proof, built in.
          </h2>
        </div>
      )}
    </AbsoluteFill>
  );
};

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

export const DashboardScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleY = spring({
    frame,
    fps,
    from: -30,
    to: 0,
    config: {
      damping: 80,
    },
  });

  const titleOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  const slideProgress = spring({
    frame: frame - 20,
    fps,
    config: {
      damping: 80,
    },
  });

  const imageX = interpolate(slideProgress, [0, 1], [width, width * 0.45]);

  // Feature items animation
  const features = [
    "View all orders in one place",
    "Real-time shipment updates",
    "Access all documentation",
    "Track multiple orders simultaneously",
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#fcfcfc",
        opacity: fadeIn,
      }}
    >
      {/* Left side - Content */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 0,
          bottom: 0,
          width: "40%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {/* Title */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          <div
            style={{
              width: 60,
              height: 6,
              backgroundColor: "#ef4136",
              marginBottom: 20,
            }}
          />
          <h2
            style={{
              fontSize: 72,
              fontWeight: 700,
              color: "#2a2522",
              margin: "0 0 20px 0",
              fontFamily: "'Archivo', sans-serif",
              lineHeight: 1.1,
            }}
          >
            Single Dashboard
          </h2>
          <h3
            style={{
              fontSize: 48,
              fontWeight: 400,
              color: "#ef4136",
              margin: "0 0 40px 0",
              fontFamily: "'Archivo', sans-serif",
            }}
          >
            Access
          </h3>

          {/* Features List */}
          <div style={{ marginTop: 40 }}>
            {features.map((feature, index) => {
              const itemOpacity = interpolate(
                frame,
                [40 + index * 10, 60 + index * 10],
                [0, 1],
                {
                  extrapolateRight: "clamp",
                }
              );
              const itemX = interpolate(
                frame,
                [40 + index * 10, 60 + index * 10],
                [-20, 0],
                {
                  extrapolateRight: "clamp",
                }
              );

              return (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    marginBottom: 20,
                    opacity: itemOpacity,
                    transform: `translateX(${itemX}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 12,
                      height: 12,
                      backgroundColor: "#ef4136",
                      borderRadius: "50%",
                      marginRight: 20,
                      flexShrink: 0,
                    }}
                  />
                  <p
                    style={{
                      fontSize: 28,
                      color: "#2a2522",
                      margin: 0,
                      fontFamily: "'Archivo', sans-serif",
                      fontWeight: 400,
                    }}
                  >
                    {feature}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right side - Dashboard Screenshot */}
      <div
        style={{
          position: "absolute",
          top: 120,
          left: imageX,
          width: "50%",
          height: 840,
          boxShadow: "0 30px 60px -15px rgba(42, 37, 34, 0.2)",
          borderRadius: 16,
          overflow: "hidden",
          border: "1px solid rgba(42,37,34,0.1)",
        }}
      >
        <Img
          src={staticFile("Dashboard_Filled_UI.svg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

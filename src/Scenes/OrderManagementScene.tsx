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

export const OrderManagementScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  const imageProgress = spring({
    frame: frame - 20,
    fps,
    config: {
      damping: 80,
    },
  });

  const imageScale = interpolate(imageProgress, [0, 1], [0.9, 1]);
  const imageOpacity = interpolate(frame, [20, 45], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Process flow steps
  const steps = [
    { label: "Place Order", color: "#ef4136" },
    { label: "Confirmation", color: "#ef7f18" },
    { label: "Processing", color: "#009999" },
    { label: "Shipped", color: "#99cc33" },
    { label: "Delivered", color: "#ef4136" },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#fcfcfc",
        opacity: fadeIn,
      }}
    >
      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 80,
          right: 80,
          opacity: titleOpacity,
          zIndex: 10,
        }}
      >
        <div
          style={{
            width: 60,
            height: 6,
            backgroundColor: "#ef7f18",
            marginBottom: 15,
          }}
        />
        <h2
          style={{
            fontSize: 64,
            fontWeight: 700,
            color: "#2a2522",
            margin: 0,
            fontFamily: "'Archivo', sans-serif",
          }}
        >
          Order Management
        </h2>
        <p
          style={{
            fontSize: 32,
            color: "#2a2522",
            margin: "10px 0 0 0",
            fontFamily: "'Archivo', sans-serif",
            fontWeight: 400,
            opacity: 0.7,
          }}
        >
          Track every step of your order journey
        </p>
      </div>

      {/* Process Flow Diagram */}
      <div
        style={{
          position: "absolute",
          top: 240,
          left: 80,
          right: 80,
          height: 180,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 10,
        }}
      >
        {steps.map((step, index) => {
          const stepOpacity = interpolate(
            frame,
            [60 + index * 15, 80 + index * 15],
            [0, 1],
            {
              extrapolateRight: "clamp",
            }
          );
          const stepY = interpolate(
            frame,
            [60 + index * 15, 80 + index * 15],
            [30, 0],
            {
              extrapolateRight: "clamp",
            }
          );

          return (
            <React.Fragment key={index}>
              {/* Step Circle */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  opacity: stepOpacity,
                  transform: `translateY(${stepY}px)`,
                }}
              >
                <div
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    backgroundColor: step.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontSize: 32,
                    fontWeight: 700,
                    fontFamily: "'Archivo', sans-serif",
                    boxShadow: `0 8px 25px ${step.color}40`,
                  }}
                >
                  {index + 1}
                </div>
                <p
                  style={{
                    fontSize: 22,
                    color: "#2a2522",
                    margin: "15px 0 0 0",
                    fontFamily: "'Archivo', sans-serif",
                    fontWeight: 600,
                    textAlign: "center",
                  }}
                >
                  {step.label}
                </p>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div
                  style={{
                    flex: 1,
                    height: 4,
                    background: `linear-gradient(to right, ${step.color}, ${steps[index + 1].color})`,
                    margin: "0 -10px",
                    marginBottom: 60,
                    opacity: stepOpacity,
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      right: -8,
                      top: -6,
                      width: 0,
                      height: 0,
                      borderLeft: "8px solid " + steps[index + 1].color,
                      borderTop: "8px solid transparent",
                      borderBottom: "8px solid transparent",
                    }}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Screenshot */}
      <div
        style={{
          position: "absolute",
          top: 480,
          left: 80,
          right: 80,
          height: 520,
          transform: `scale(${imageScale})`,
          opacity: imageOpacity,
          boxShadow: "0 30px 60px -15px rgba(42, 37, 34, 0.25)",
          borderRadius: 16,
          overflow: "hidden",
          border: "1px solid rgba(42,37,34,0.1)",
        }}
      >
        <Img
          src={staticFile("Active Orders_Order Listing.jpg")}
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

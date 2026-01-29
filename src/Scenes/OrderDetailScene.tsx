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

export const OrderDetailScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(frame, [10, 35], [0, 1], {
    extrapolateRight: "clamp",
  });

  const slideProgress = spring({
    frame: frame - 25,
    fps,
    config: {
      damping: 80,
    },
  });

  const imageY = interpolate(slideProgress, [0, 1], [height, height * 0.45]);

  // Timeline milestones
  const milestones = [
    { icon: "📋", label: "Order Placed", date: "Jan 15", status: "complete" },
    { icon: "✅", label: "Confirmed", date: "Jan 15", status: "complete" },
    { icon: "📦", label: "Packed", date: "Jan 16", status: "complete" },
    { icon: "🚢", label: "In Transit", date: "Jan 18", status: "active" },
    { icon: "✈️", label: "Customs", date: "Jan 22", status: "pending" },
    { icon: "🏪", label: "Delivered", date: "Jan 25", status: "pending" },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#fcfcfc",
        opacity: fadeIn,
      }}
    >
      {/* Top section - Timeline */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "42%",
          backgroundColor: "#f6f6f6",
          padding: "60px 80px",
        }}
      >
        {/* Title */}
        <div style={{ opacity: titleOpacity }}>
          <div
            style={{
              width: 60,
              height: 6,
              backgroundColor: "#009999",
              marginBottom: 15,
            }}
          />
          <h2
            style={{
              fontSize: 64,
              fontWeight: 700,
              color: "#2a2522",
              margin: "0 0 10px 0",
              fontFamily: "'Archivo', sans-serif",
            }}
          >
            Live Shipment Tracking
          </h2>
          <p
            style={{
              fontSize: 28,
              color: "#2a2522",
              margin: 0,
              fontFamily: "'Archivo', sans-serif",
              fontWeight: 400,
              opacity: 0.7,
            }}
          >
            Real-time visibility into every milestone
          </p>
        </div>

        {/* Timeline */}
        <div
          style={{
            marginTop: 50,
            position: "relative",
            paddingLeft: 20,
          }}
        >
          {/* Timeline line */}
          <div
            style={{
              position: "absolute",
              left: 50,
              top: 25,
              bottom: 25,
              width: 4,
              background: "linear-gradient(to bottom, #009999 40%, #e2e2e2 40%)",
            }}
          />

          {/* Milestones in two rows */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "30px",
            }}
          >
            {milestones.map((milestone, index) => {
              const itemOpacity = interpolate(
                frame,
                [50 + index * 12, 70 + index * 12],
                [0, 1],
                {
                  extrapolateRight: "clamp",
                }
              );
              const itemX = interpolate(
                frame,
                [50 + index * 12, 70 + index * 12],
                [-30, 0],
                {
                  extrapolateRight: "clamp",
                }
              );

              const dotColor =
                milestone.status === "complete"
                  ? "#009999"
                  : milestone.status === "active"
                  ? "#ef7f18"
                  : "#e2e2e2";

              return (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    opacity: itemOpacity,
                    transform: `translateX(${itemX}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: "50%",
                      backgroundColor: dotColor,
                      border: `4px solid ${dotColor === "#e2e2e2" ? "#e2e2e2" : "#ffffff"}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 24,
                      flexShrink: 0,
                      marginRight: 15,
                      boxShadow:
                        milestone.status === "active"
                          ? "0 0 20px rgba(239, 127, 24, 0.5)"
                          : "none",
                    }}
                  >
                    {milestone.icon}
                  </div>
                  <div>
                    <p
                      style={{
                        fontSize: 20,
                        fontWeight: 600,
                        color: "#2a2522",
                        margin: 0,
                        fontFamily: "'Archivo', sans-serif",
                      }}
                    >
                      {milestone.label}
                    </p>
                    <p
                      style={{
                        fontSize: 16,
                        color: "#2a2522",
                        margin: "3px 0 0 0",
                        fontFamily: "'Archivo', sans-serif",
                        opacity: 0.6,
                      }}
                    >
                      {milestone.date}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom section - Screenshot */}
      <div
        style={{
          position: "absolute",
          top: imageY,
          left: 80,
          right: 80,
          bottom: 60,
          boxShadow: "0 -20px 50px rgba(42, 37, 34, 0.15)",
          borderRadius: "16px 16px 0 0",
          overflow: "hidden",
          border: "1px solid rgba(42,37,34,0.1)",
        }}
      >
        <Img
          src={staticFile("Order Overview.jpg")}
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

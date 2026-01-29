import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, staticFile } from "remotion";

// Scenes 11-12: Order Listing & Order Details (47-56s)
export const OrderManagementExtendedScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1: Order Listing (0-75 frames)
  // Phase 2: Order Details Expand (75-150 frames)

  const isPhase1 = frame < 75;

  // Order listing slide in
  const listingSlide = spring({
    frame,
    fps,
    from: 50,
    to: 0,
    config: {
      damping: 200,
      mass: 2.5,
    },
  });

  // Expand to order details
  const detailsOpacity = interpolate(frame, [75, 105], [0, 1], {
    extrapolateRight: "clamp",
  });

  const detailsScale = spring({
    frame: frame - 75,
    fps,
    from: 0.95,
    to: 1,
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
      {/* Phase 1: Order Listing */}
      {isPhase1 && (
        <div
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            transform: `translateY(${listingSlide}px)`,
          }}
        >
          <img
            src={staticFile("Active Orders_Order Listing.jpg")}
            alt="Order Listing"
            style={{
              width: "75%",
              height: "auto",
              borderRadius: 16,
              border: "1px solid rgba(42, 37, 34, 0.1)",
              boxShadow: "0 30px 60px rgba(42, 37, 34, 0.2)",
            }}
          />

          {/* Status pills overlay (mockup) */}
          <div
            style={{
              position: "absolute",
              right: "20%",
              top: "35%",
              display: "flex",
              flexDirection: "column",
              gap: 20,
              opacity: interpolate(frame, [30, 60], [0, 1], {
                extrapolateRight: "clamp",
              }),
            }}
          >
            {["Enquiry Sent", "Pricing Received", "In Transit"].map((status, i) => {
              const colors = ["#ef7f18", "#009999", "#99cc33"];
              const delay = 40 + i * 10;

              const pillOpacity = interpolate(frame, [delay, delay + 15], [0, 1], {
                extrapolateRight: "clamp",
              });

              return (
                <div
                  key={i}
                  style={{
                    padding: "8px 20px",
                    backgroundColor: colors[i],
                    color: "white",
                    borderRadius: 20,
                    fontFamily: "Archivo, sans-serif",
                    fontSize: 18,
                    fontWeight: 700,
                    opacity: pillOpacity,
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                  }}
                >
                  {status}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Phase 2: Order Details */}
      {!isPhase1 && (
        <div
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            opacity: detailsOpacity,
            transform: `scale(${detailsScale})`,
          }}
        >
          <img
            src={staticFile("Order Overview.jpg")}
            alt="Order Details"
            style={{
              width: "80%",
              height: "auto",
              borderRadius: 16,
              border: "1px solid rgba(42, 37, 34, 0.1)",
              boxShadow: "0 30px 60px rgba(42, 37, 34, 0.25)",
            }}
          />

          {/* Tabs overlay */}
          <div
            style={{
              position: "absolute",
              top: "25%",
              left: "18%",
              display: "flex",
              gap: 30,
              opacity: interpolate(frame, [90, 120], [0, 1], {
                extrapolateRight: "clamp",
              }),
            }}
          >
            {["Overview", "Tracking", "Documents", "Proof"].map((tab, i) => {
              const isActive = i === 0;
              const delay = 95 + i * 8;

              const tabY = spring({
                frame: frame - delay,
                fps,
                from: 20,
                to: 0,
                config: {
                  damping: 200,
                  mass: 1.5,
                },
              });

              return (
                <div
                  key={i}
                  style={{
                    padding: "12px 28px",
                    backgroundColor: isActive ? "#ef4136" : "#f1f2f2",
                    color: isActive ? "white" : "#2a2522",
                    borderRadius: 8,
                    fontFamily: "Archivo, sans-serif",
                    fontSize: 20,
                    fontWeight: 700,
                    transform: `translateY(${tabY}px)`,
                    boxShadow: isActive ? "0 4px 16px rgba(239, 65, 54, 0.3)" : "none",
                  }}
                >
                  {tab}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

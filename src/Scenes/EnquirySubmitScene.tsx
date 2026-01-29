import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, staticFile } from "remotion";

// New Scene: Enquiry Submit
export const EnquirySubmitScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background fades in
  const bgOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Enquiry panel slides in
  const panelSlide = spring({
    frame: frame - 10,
    fps,
    from: 100,
    to: 0,
    config: {
      damping: 200,
      mass: 2.5,
    },
  });

  const panelOpacity = interpolate(frame, [10, 40], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Form is visible for longer - EXTENDED
  const formOpacity = interpolate(frame, [40, 120, 150, 165], [1, 1, 0, 0], {
    extrapolateRight: "clamp",
  });

  // Success state appears after submit - with more delay
  const successOpacity = interpolate(frame, [150, 180], [0, 1], {
    extrapolateRight: "clamp",
  });

  const successScale = spring({
    frame: frame - 150,
    fps,
    from: 0.5,
    to: 1,
    config: {
      damping: 200,
      mass: 1.5,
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
      {/* Blurred product detail background */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          opacity: bgOpacity,
        }}
      >
        <img
          src={staticFile("product -detail_web.png")}
          alt="Product Detail"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "blur(12px)",
            transform: "scale(1.1)",
          }}
        />
        {/* Overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(252, 252, 252, 0.75)",
          }}
        />
      </div>

      {/* Enquiry Panel */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          width: 700,
          minHeight: 680,
          backgroundColor: "white",
          borderRadius: 20,
          padding: 60,
          boxShadow: "0 40px 100px rgba(42, 37, 34, 0.25)",
          border: "1px solid rgba(42, 37, 34, 0.08)",
          opacity: panelOpacity,
          transform: `translateY(${panelSlide}px)`,
        }}
      >
        {/* Form fields */}
        {formOpacity > 0 && (
          <div style={{ opacity: formOpacity }}>
            <h2
              style={{
                fontFamily: "Archivo, sans-serif",
                fontSize: 40,
                fontWeight: 700,
                color: "#2a2522",
                margin: "0 0 40px 0",
                textAlign: "center",
              }}
            >
              Submit Inquiry
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              {/* Quantity */}
              <div>
                <label
                  style={{
                    fontFamily: "Archivo, sans-serif",
                    fontSize: 20,
                    fontWeight: 600,
                    color: "#2a2522",
                    display: "block",
                    marginBottom: 12,
                  }}
                >
                  Quantity
                </label>
                <div
                  style={{
                    padding: "18px 24px",
                    backgroundColor: "#f6f6f6",
                    borderRadius: 12,
                    fontFamily: "Archivo, sans-serif",
                    fontSize: 28,
                    fontWeight: 600,
                    color: "#ef4136",
                  }}
                >
                  5 MT
                </div>
              </div>

              {/* Country */}
              <div>
                <label
                  style={{
                    fontFamily: "Archivo, sans-serif",
                    fontSize: 20,
                    fontWeight: 600,
                    color: "#2a2522",
                    display: "block",
                    marginBottom: 12,
                  }}
                >
                  Delivery Location
                </label>
                <div
                  style={{
                    padding: "18px 24px",
                    backgroundColor: "#f6f6f6",
                    borderRadius: 12,
                    fontFamily: "Archivo, sans-serif",
                    fontSize: 28,
                    fontWeight: 600,
                    color: "#ef4136",
                  }}
                >
                  USA
                </div>
              </div>

              {/* Target Price */}
              <div>
                <label
                  style={{
                    fontFamily: "Archivo, sans-serif",
                    fontSize: 20,
                    fontWeight: 600,
                    color: "#2a2522",
                    display: "block",
                    marginBottom: 12,
                  }}
                >
                  Target Price
                </label>
                <div
                  style={{
                    padding: "18px 24px",
                    backgroundColor: "#f6f6f6",
                    borderRadius: 12,
                    fontFamily: "Archivo, sans-serif",
                    fontSize: 28,
                    fontWeight: 600,
                    color: "#ef4136",
                  }}
                >
                  $0.75/kg
                </div>
              </div>

              {/* Submit button */}
              <button
                style={{
                  marginTop: 20,
                  padding: "20px 40px",
                  backgroundColor: "#ef4136",
                  color: "white",
                  border: "none",
                  borderRadius: 14,
                  fontFamily: "Archivo, sans-serif",
                  fontSize: 26,
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow: "0 12px 30px rgba(239, 65, 54, 0.35)",
                  transition: "all 0.3s ease",
                }}
              >
                Submit Inquiry
              </button>
            </div>
          </div>
        )}

        {/* Success state */}
        {successOpacity > 0 && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: 35,
              padding: 60,
              opacity: successOpacity,
              transform: `scale(${successScale})`,
              backgroundColor: "white",
              borderRadius: 20,
            }}
          >
            {/* Green checkmark */}
            <div
              style={{
                width: 120,
                height: 120,
                backgroundColor: "#99cc33",
                borderRadius: "50%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                boxShadow: "0 12px 40px rgba(153, 204, 51, 0.4)",
              }}
            >
              <svg
                width="70"
                height="70"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>

            {/* Success text */}
            <div style={{ textAlign: "center" }}>
              <h3
                style={{
                  fontFamily: "Archivo, sans-serif",
                  fontSize: 36,
                  fontWeight: 700,
                  color: "#2a2522",
                  margin: "0 0 12px 0",
                }}
              >
                Inquiry Submitted!
              </h3>
              <p
                style={{
                  fontFamily: "Archivo, sans-serif",
                  fontSize: 22,
                  fontWeight: 400,
                  color: "#2a2522",
                  margin: 0,
                  opacity: 0.7,
                }}
              >
                We'll get back to you shortly
              </p>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

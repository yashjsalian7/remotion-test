import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, staticFile } from "remotion";

// Scenes 8-10: Product Details, Pricing, Inquiry (28-47s)
// Combined into one scene with multiple focus points
export const ProductDetailsExtendedScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1: Product Details (0-90 frames = 0-3s of scene)
  // Phase 2: Pricing Focus (90-180 frames = 3-6s of scene)
  // Phase 3: Inquiry Panel (180-270 frames = 6-9s of scene)

  const currentPhase = frame < 90 ? 1 : frame < 180 ? 2 : 3;

  // Product details zoom
  const productZoomScale = spring({
    frame,
    fps,
    from: 1,
    to: 1.3,
    config: {
      damping: 200,
      mass: 2.5,
    },
  });

  // Pricing highlight
  const pricingHighlight = interpolate(frame, [90, 120], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Inquiry panel slide in
  const inquirySlide = spring({
    frame: frame - 180,
    fps,
    from: 100,
    to: 0,
    config: {
      damping: 200,
      mass: 2,
    },
  });

  // Text overlays
  const phase1TextOpacity = interpolate(frame, [30, 60, 80, 100], [0, 1, 1, 0], {
    extrapolateRight: "clamp",
  });

  const phase2TextOpacity = interpolate(frame, [90, 120, 160, 180], [0, 1, 1, 0], {
    extrapolateRight: "clamp",
  });

  const phase3TextOpacity = interpolate(frame, [200, 230], [0, 1], {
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
          transform: `scale(${productZoomScale})`,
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

      {/* Phase 1: Product Details Callout */}
      {currentPhase === 1 && phase1TextOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            bottom: 150,
            left: 0,
            right: 0,
            textAlign: "center",
            opacity: phase1TextOpacity,
          }}
        >
          {/* Accent bar */}
          <div
            style={{
              width: 60,
              height: 6,
              backgroundColor: "#ef7f18",
              margin: "0 auto 20px",
              borderRadius: 3,
            }}
          />

          <h2
            style={{
              fontFamily: "Archivo, sans-serif",
              fontSize: 64,
              fontWeight: 700,
              color: "#2a2522",
              margin: "0 0 16px 0",
            }}
          >
            Everything you need.
          </h2>
          <p
            style={{
              fontFamily: "Archivo, sans-serif",
              fontSize: 42,
              fontWeight: 400,
              color: "#2a2522",
              margin: 0,
            }}
          >
            In one place.
          </p>
        </div>
      )}

      {/* Phase 2: Pricing Highlight */}
      {currentPhase === 2 && (
        <>
          {/* Highlight box */}
          <div
            style={{
              position: "absolute",
              top: "45%",
              right: "15%",
              width: 400,
              height: 200,
              border: `4px solid #ef4136`,
              borderRadius: 16,
              opacity: pricingHighlight,
              pointerEvents: "none",
              animation: "pulse 2s ease-in-out infinite",
            }}
          />

          {/* Text */}
          {phase2TextOpacity > 0 && (
            <div
              style={{
                position: "absolute",
                bottom: 150,
                left: 0,
                right: 0,
                textAlign: "center",
                opacity: phase2TextOpacity,
              }}
            >
              <div
                style={{
                  width: 60,
                  height: 6,
                  backgroundColor: "#ef7f18",
                  margin: "0 auto 20px",
                  borderRadius: 3,
                }}
              />
              <h2
                style={{
                  fontFamily: "Archivo, sans-serif",
                  fontSize: 64,
                  fontWeight: 700,
                  color: "#2a2522",
                  margin: 0,
                }}
              >
                Clear Pricing
              </h2>
            </div>
          )}
        </>
      )}

      {/* Phase 3: Inquiry Panel Mockup */}
      {currentPhase === 3 && (
        <>
          <div
            style={{
              position: "absolute",
              right: `${inquirySlide}px`,
              top: "50%",
              transform: "translateY(-50%)",
              width: 500,
              backgroundColor: "white",
              borderRadius: 16,
              padding: 40,
              boxShadow: "0 30px 80px rgba(42, 37, 34, 0.3)",
              border: "1px solid rgba(42, 37, 34, 0.1)",
            }}
          >
            <h3
              style={{
                fontFamily: "Archivo, sans-serif",
                fontSize: 32,
                fontWeight: 700,
                color: "#2a2522",
                margin: "0 0 24px 0",
              }}
            >
              Submit Inquiry
            </h3>

            {/* Form fields */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {/* Quantity */}
              <div>
                <label
                  style={{
                    fontFamily: "Archivo, sans-serif",
                    fontSize: 18,
                    fontWeight: 600,
                    color: "#2a2522",
                    display: "block",
                    marginBottom: 8,
                  }}
                >
                  Quantity
                </label>
                <div
                  style={{
                    padding: "16px 20px",
                    backgroundColor: "#f6f6f6",
                    borderRadius: 8,
                    fontFamily: "Archivo, sans-serif",
                    fontSize: 24,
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
                    fontSize: 18,
                    fontWeight: 600,
                    color: "#2a2522",
                    display: "block",
                    marginBottom: 8,
                  }}
                >
                  Delivery Location
                </label>
                <div
                  style={{
                    padding: "16px 20px",
                    backgroundColor: "#f6f6f6",
                    borderRadius: 8,
                    fontFamily: "Archivo, sans-serif",
                    fontSize: 24,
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
                    fontSize: 18,
                    fontWeight: 600,
                    color: "#2a2522",
                    display: "block",
                    marginBottom: 8,
                  }}
                >
                  Target Price
                </label>
                <div
                  style={{
                    padding: "16px 20px",
                    backgroundColor: "#f6f6f6",
                    borderRadius: 8,
                    fontFamily: "Archivo, sans-serif",
                    fontSize: 24,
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
                  marginTop: 12,
                  padding: "18px 32px",
                  backgroundColor: "#ef4136",
                  color: "white",
                  border: "none",
                  borderRadius: 12,
                  fontFamily: "Archivo, sans-serif",
                  fontSize: 22,
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow: "0 8px 20px rgba(239, 65, 54, 0.3)",
                }}
              >
                Submit Inquiry
              </button>
            </div>
          </div>

          {/* Checkmark animation */}
          {frame > 250 && (
            <div
              style={{
                position: "absolute",
                right: 180,
                top: "50%",
                transform: "translateY(-50%)",
                width: 80,
                height: 80,
                backgroundColor: "#99cc33",
                borderRadius: "50%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                opacity: interpolate(frame, [250, 270], [0, 1], {
                  extrapolateRight: "clamp",
                }),
                boxShadow: "0 8px 24px rgba(153, 204, 51, 0.4)",
              }}
            >
              <svg
                width="48"
                height="48"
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
          )}
        </>
      )}
    </AbsoluteFill>
  );
};

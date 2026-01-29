import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

// Documents Scene - Compliance sorted
export const DocumentsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Documents scroll animation
  const documentsScroll = interpolate(frame, [20, 100], [0, -150], {
    extrapolateRight: "clamp",
  });

  // Document zoom (one opens briefly)
  const docZoom = interpolate(frame, [50, 75, 100, 120], [1, 1.2, 1.2, 1], {
    extrapolateRight: "clamp",
  });

  // Text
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
      {/* Documents list */}
      <div
        style={{
          position: "absolute",
          width: "70%",
          height: "80%",
          display: "flex",
          flexDirection: "column",
          gap: 30,
          transform: `translateY(${documentsScroll}px) scale(${docZoom})`,
          transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        {[
          { name: "Certificate of Analysis (COA)", icon: "📄", color: "#ef4136" },
          { name: "Safety Data Sheet (SDS)", icon: "⚠️", color: "#009999" },
          { name: "Commercial Invoice", icon: "📋", color: "#ef7f18" },
        ].map((doc, i) => {
          const docOpacity = interpolate(frame, [10 + i * 15, 30 + i * 15], [0, 1], {
            extrapolateRight: "clamp",
          });

          const docScale = spring({
            frame: frame - (10 + i * 15),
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
                backgroundColor: "white",
                padding: "40px 50px",
                borderRadius: 16,
                border: "1px solid rgba(42, 37, 34, 0.1)",
                boxShadow: "0 20px 50px rgba(42, 37, 34, 0.15)",
                opacity: docOpacity,
                transform: `scale(${docScale})`,
                transition: "all 0.3s ease",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 30,
                }}
              >
                {/* Document icon */}
                <div
                  style={{
                    width: 80,
                    height: 100,
                    backgroundColor: doc.color,
                    borderRadius: 8,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: 48,
                  }}
                >
                  {doc.icon}
                </div>

                <div>
                  <h3
                    style={{
                      fontFamily: "Archivo, sans-serif",
                      fontSize: 32,
                      fontWeight: 700,
                      color: "#2a2522",
                      margin: "0 0 8px 0",
                    }}
                  >
                    {doc.name}
                  </h3>
                  <p
                    style={{
                      fontFamily: "Archivo, sans-serif",
                      fontSize: 20,
                      fontWeight: 400,
                      color: "#2a2522",
                      margin: 0,
                      opacity: 0.6,
                    }}
                  >
                    Ready to download
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Text */}
      {textOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            bottom: 100,
            left: 0,
            right: 0,
            textAlign: "center",
            opacity: textOpacity,
            transform: `translateY(${textY}px)`,
            transition: "all 0.3s ease",
          }}
        >
          <div
            style={{
              width: 60,
              height: 6,
              backgroundColor: "#009999",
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
            Compliance sorted.
          </h2>
        </div>
      )}
    </AbsoluteFill>
  );
};

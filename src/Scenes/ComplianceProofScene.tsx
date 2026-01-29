import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, staticFile } from "remotion";

// Scenes 15-17: Documents, Stuffing Images, Order Timeline (63-76s = 390 frames)
export const ComplianceProofScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1: Documents (0-150 frames)
  // Phase 2: Stuffing Images (150-300 frames)
  // Phase 3: Order Timeline (300-390 frames)

  const currentPhase = frame < 150 ? 1 : frame < 300 ? 2 : 3;

  // Documents scroll animation
  const documentsScroll = interpolate(frame, [20, 120], [0, -200], {
    extrapolateRight: "clamp",
  });

  // Document zoom (one opens briefly)
  const docZoom = interpolate(frame, [60, 90, 120, 140], [1, 1.3, 1.3, 1], {
    extrapolateRight: "clamp",
  });

  // Images grid animation
  const imagesOpacity = interpolate(frame, [150, 180], [0, 1], {
    extrapolateRight: "clamp",
  });

  // One image lifts
  const liftedImageZ = interpolate(frame, [200, 230, 260, 280], [0, 40, 40, 0], {
    extrapolateRight: "clamp",
  });

  // Timeline progress
  const timelineProgress = interpolate(frame, [320, 370], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Phase 1 text
  const phase1TextOpacity = interpolate(frame, [40, 70, 130, 150], [0, 1, 1, 0], {
    extrapolateRight: "clamp",
  });

  // Phase 2 text
  const phase2TextOpacity = interpolate(frame, [170, 200, 280, 300], [0, 1, 1, 0], {
    extrapolateRight: "clamp",
  });

  // Phase 3 text
  const phase3TextOpacity = interpolate(frame, [320, 350], [0, 1], {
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
      {/* Phase 1: Documents */}
      {currentPhase === 1 && (
        <>
          <div
            style={{
              position: "absolute",
              width: "70%",
              height: "80%",
              display: "flex",
              flexDirection: "column",
              gap: 30,
              transform: `translateY(${documentsScroll}px) scale(${docZoom})`,
              transition: "transform 0.3s ease",
            }}
          >
            {["Certificate of Analysis (COA)", "Safety Data Sheet (SDS)", "Commercial Invoice"].map(
              (doc, i) => {
                const docOpacity = interpolate(frame, [10 + i * 15, 30 + i * 15], [0, 1], {
                  extrapolateRight: "clamp",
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
                          backgroundColor: i === 0 ? "#ef4136" : i === 1 ? "#009999" : "#ef7f18",
                          borderRadius: 8,
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          color: "white",
                          fontSize: 48,
                          fontWeight: 700,
                          fontFamily: "Archivo, sans-serif",
                        }}
                      >
                        {i === 0 ? "📄" : i === 1 ? "⚠️" : "📋"}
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
                          {doc}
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
              }
            )}
          </div>

          {/* Text */}
          {phase1TextOpacity > 0 && (
            <div
              style={{
                position: "absolute",
                bottom: 100,
                left: 0,
                right: 0,
                textAlign: "center",
                opacity: phase1TextOpacity,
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
        </>
      )}

      {/* Phase 2: Stuffing Images */}
      {currentPhase === 2 && (
        <>
          <div
            style={{
              position: "absolute",
              width: "90%",
              height: "80%",
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 40,
              padding: 60,
              opacity: imagesOpacity,
            }}
          >
            {["Default-1.jpg", "Default-2.jpg", "Default-3.jpg", "Default-4.jpg", "Default-5.jpg", "Default-6.jpg"].map(
              (img, i) => {
                const imgOpacity = interpolate(frame, [160 + i * 10, 180 + i * 10], [0, 1], {
                  extrapolateRight: "clamp",
                });

                const isLifted = i === 1;

                return (
                  <div
                    key={i}
                    style={{
                      borderRadius: 16,
                      overflow: "hidden",
                      boxShadow: isLifted
                        ? `0 ${30 + liftedImageZ}px ${60 + liftedImageZ}px rgba(42, 37, 34, 0.3)`
                        : "0 20px 40px rgba(42, 37, 34, 0.2)",
                      opacity: imgOpacity,
                      transform: isLifted ? `translateZ(${liftedImageZ}px) scale(${1 + liftedImageZ / 200})` : "none",
                      transition: "all 0.3s ease",
                    }}
                  >
                    <img
                      src={staticFile(img)}
                      alt={`Stuffing ${i + 1}`}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                );
              }
            )}
          </div>

          {/* Text */}
          {phase2TextOpacity > 0 && (
            <div
              style={{
                position: "absolute",
                bottom: 80,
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
        </>
      )}

      {/* Phase 3: Order Timeline */}
      {currentPhase === 3 && (
        <>
          <div
            style={{
              position: "absolute",
              width: "80%",
              height: "60%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 60,
            }}
          >
            {/* Timeline bar */}
            <div
              style={{
                position: "relative",
                width: "100%",
                height: 12,
                backgroundColor: "#f1f2f2",
                borderRadius: 6,
              }}
            >
              {/* Progress */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: `${timelineProgress * 100}%`,
                  backgroundColor: "#99cc33",
                  borderRadius: 6,
                  transition: "width 0.3s ease",
                }}
              />

              {/* Milestones */}
              {["Enquiry", "Confirmed", "In Transit", "Delivered"].map((milestone, i) => {
                const xPos = (i / 3) * 100;
                const isActive = timelineProgress >= i / 3;

                return (
                  <div
                    key={i}
                    style={{
                      position: "absolute",
                      left: `${xPos}%`,
                      top: "50%",
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    {/* Dot */}
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                        backgroundColor: isActive ? "#99cc33" : "#f1f2f2",
                        border: `4px solid ${isActive ? "#99cc33" : "#e2e2e2"}`,
                        boxShadow: isActive ? "0 4px 12px rgba(153, 204, 51, 0.4)" : "none",
                      }}
                    />

                    {/* Label */}
                    <p
                      style={{
                        position: "absolute",
                        top: 50,
                        left: "50%",
                        transform: "translateX(-50%)",
                        fontFamily: "Archivo, sans-serif",
                        fontSize: 24,
                        fontWeight: 700,
                        color: isActive ? "#2a2522" : "#2a2522",
                        opacity: isActive ? 1 : 0.4,
                        margin: 0,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {milestone}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Text */}
          {phase3TextOpacity > 0 && (
            <div
              style={{
                position: "absolute",
                bottom: 150,
                left: 0,
                right: 0,
                textAlign: "center",
                opacity: phase3TextOpacity,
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
                Delivered.
              </h2>
            </div>
          )}
        </>
      )}
    </AbsoluteFill>
  );
};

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

export const ProductCatalogScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  const imageProgress = spring({
    frame: frame - 25,
    fps,
    config: {
      damping: 80,
    },
  });

  const imageX = interpolate(imageProgress, [0, 1], [-width * 0.5, 80]);

  // Feature grid
  const features = [
    { icon: "📄", title: "Invoices", desc: "Auto-generated" },
    { icon: "🏆", title: "Certificates", desc: "Quality docs" },
    { icon: "📋", title: "Packing Lists", desc: "Detailed info" },
    { icon: "✅", title: "Compliance", desc: "All regulations" },
    { icon: "🔒", title: "Secure", desc: "Encrypted storage" },
    { icon: "📱", title: "Mobile Ready", desc: "Anytime access" },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#fcfcfc",
        opacity: fadeIn,
      }}
    >
      {/* Left side - Screenshot */}
      <div
        style={{
          position: "absolute",
          top: 120,
          left: imageX,
          width: "48%",
          height: 840,
          boxShadow: "0 30px 60px -15px rgba(42, 37, 34, 0.25)",
          borderRadius: 16,
          overflow: "hidden",
          border: "1px solid rgba(42,37,34,0.1)",
        }}
      >
        <Img
          src={staticFile("Products Listing_SEO.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Right side - Content */}
      <div
        style={{
          position: "absolute",
          right: 80,
          top: 0,
          bottom: 0,
          width: "42%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {/* Title */}
        <div style={{ opacity: titleOpacity, marginBottom: 50 }}>
          <div
            style={{
              width: 60,
              height: 6,
              backgroundColor: "#ef7f18",
              marginBottom: 20,
            }}
          />
          <h2
            style={{
              fontSize: 68,
              fontWeight: 700,
              color: "#2a2522",
              margin: "0 0 15px 0",
              fontFamily: "'Archivo', sans-serif",
              lineHeight: 1.1,
            }}
          >
            Automated Documentation
          </h2>
          <p
            style={{
              fontSize: 32,
              color: "#2a2522",
              margin: 0,
              fontFamily: "'Archivo', sans-serif",
              fontWeight: 400,
              opacity: 0.7,
              lineHeight: 1.4,
            }}
          >
            Everything you need, instantly available
          </p>
        </div>

        {/* Feature Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "25px",
          }}
        >
          {features.map((feature, index) => {
            const cardOpacity = interpolate(
              frame,
              [60 + index * 12, 80 + index * 12],
              [0, 1],
              {
                extrapolateRight: "clamp",
              }
            );
            const cardY = interpolate(
              frame,
              [60 + index * 12, 80 + index * 12],
              [20, 0],
              {
                extrapolateRight: "clamp",
              }
            );

            return (
              <div
                key={index}
                style={{
                  backgroundColor: "#ffffff",
                  padding: "25px",
                  borderRadius: 12,
                  border: "2px solid #f1f2f2",
                  opacity: cardOpacity,
                  transform: `translateY(${cardY}px)`,
                  transition: "all 0.3s ease",
                }}
              >
                <div
                  style={{
                    fontSize: 48,
                    marginBottom: 12,
                  }}
                >
                  {feature.icon}
                </div>
                <h4
                  style={{
                    fontSize: 24,
                    fontWeight: 700,
                    color: "#2a2522",
                    margin: "0 0 6px 0",
                    fontFamily: "'Archivo', sans-serif",
                  }}
                >
                  {feature.title}
                </h4>
                <p
                  style={{
                    fontSize: 18,
                    color: "#2a2522",
                    margin: 0,
                    fontFamily: "'Archivo', sans-serif",
                    opacity: 0.6,
                  }}
                >
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

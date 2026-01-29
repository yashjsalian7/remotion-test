import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, staticFile } from "remotion";

// Scene 7: Search Bar Focus (22-28s)
export const SearchBarScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Zoom into search bar area
  const zoomScale = spring({
    frame,
    fps,
    from: 1,
    to: 2.5,
    config: {
      damping: 200,
      mass: 3,
    },
  });

  const panY = spring({
    frame,
    fps,
    from: 0,
    to: -350,
    config: {
      damping: 200,
      mass: 3,
    },
  });

  // Typing animation for "Acetic Acid" - SLOWER
  const searchText = "Acetic Acid";
  const typingProgress = interpolate(frame, [40, 110], [0, searchText.length], {
    extrapolateRight: "clamp",
  });
  const displayedText = searchText.substring(0, Math.floor(typingProgress));

  // Suggestions appear - with more delay
  const suggestions = [
    "Glacial Acetic Acid",
    "Industrial Grade",
    "Food Grade",
    "Applications & Uses",
  ];

  const suggestionsOpacity = interpolate(frame, [120, 150], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#fcfcfc",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Dashboard background with zoom */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${zoomScale}) translateY(${panY}px)`,
        }}
      >
        <img
          src={staticFile("Dashboard_Filled_UI.svg")}
          alt="Dashboard"
          style={{
            width: "85%",
            height: "auto",
            filter: "blur(3px)",
            opacity: 0.3,
          }}
        />
      </div>

      {/* Search bar overlay - mockup */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 700,
          backgroundColor: "white",
          borderRadius: 16,
          boxShadow: "0 20px 60px rgba(42, 37, 34, 0.25)",
          border: "2px solid #ef4136",
          padding: "24px 32px",
          opacity: interpolate(frame, [15, 40], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        {/* Search input */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
          }}
        >
          {/* Search icon */}
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#2a2522"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>

          {/* Search text */}
          <span
            style={{
              fontFamily: "Archivo, sans-serif",
              fontSize: 36,
              fontWeight: 600,
              color: "#2a2522",
            }}
          >
            {displayedText}
            {typingProgress < searchText.length && (
              <span
                style={{
                  opacity: Math.sin(frame * 0.3) > 0 ? 1 : 0,
                  marginLeft: 2,
                }}
              >
                |
              </span>
            )}
          </span>
        </div>

        {/* AI Suggestions */}
        {suggestionsOpacity > 0 && (
          <div
            style={{
              marginTop: 24,
              paddingTop: 20,
              borderTop: "1px solid #f1f2f2",
              opacity: suggestionsOpacity,
            }}
          >
            <p
              style={{
                fontFamily: "Archivo, sans-serif",
                fontSize: 18,
                fontWeight: 600,
                color: "#009999",
                margin: "0 0 16px 0",
              }}
            >
              AI-Powered Suggestions
            </p>

            {suggestions.map((suggestion, i) => {
              const suggestionDelay = 150 + i * 20; // More delay between suggestions
              const suggestionOpacity = interpolate(
                frame,
                [suggestionDelay, suggestionDelay + 20],
                [0, 1],
                { extrapolateRight: "clamp" }
              );

              const suggestionY = spring({
                frame: frame - suggestionDelay,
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
                    padding: "12px 16px",
                    backgroundColor: "#f6f6f6",
                    borderRadius: 8,
                    marginBottom: 8,
                    opacity: suggestionOpacity,
                    transform: `translateY(${suggestionY}px)`,
                    cursor: "pointer",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "Archivo, sans-serif",
                      fontSize: 20,
                      fontWeight: 400,
                      color: "#2a2522",
                    }}
                  >
                    {suggestion}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

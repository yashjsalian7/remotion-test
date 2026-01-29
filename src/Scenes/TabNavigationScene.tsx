import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, staticFile } from "remotion";

// Tab Navigation Scene (Notes -> Documents -> Tracking -> Stuffing Photos)
export const TabNavigationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Define tabs and their corresponding images and durations
  const tabs = [
    { name: "Notes", image: "Default-6.jpg", startFrame: 0, endFrame: 90 }, // 0-3s
    { name: "Documents", image: "Default-12.jpg", startFrame: 90, endFrame: 180 }, // 3-6s
    { name: "Tracking", image: "Default.jpg", startFrame: 180, endFrame: 270 }, // 6-9s
    { name: "Stuffing Photos", image: "Default-5.jpg", startFrame: 270, endFrame: 360 }, // 9-12s
  ];

  // Determine current active tab
  const activeTabIndex = tabs.findIndex(
    (tab) => frame >= tab.startFrame && frame < tab.endFrame
  );

  const activeTab = tabs[activeTabIndex] || tabs[0];

  // Image transition
  const imageOpacity = interpolate(
    frame,
    [activeTab.startFrame, activeTab.startFrame + 20],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  const imageScale = spring({
    frame: frame - activeTab.startFrame,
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
      {/* Tab bar */}
      <div
        style={{
          position: "absolute",
          top: 120,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 20,
          zIndex: 20,
        }}
      >
        {tabs.map((tab, i) => {
          const isActive = i === activeTabIndex;
          const tabOpacity = interpolate(frame, [0, 30], [0, 1], {
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={i}
              style={{
                padding: "16px 32px",
                backgroundColor: isActive ? "#ef4136" : "#f1f2f2",
                color: isActive ? "white" : "#2a2522",
                borderRadius: 12,
                fontFamily: "Archivo, sans-serif",
                fontSize: 24,
                fontWeight: 700,
                boxShadow: isActive
                  ? "0 8px 24px rgba(239, 65, 54, 0.4)"
                  : "0 4px 12px rgba(0, 0, 0, 0.08)",
                cursor: "pointer",
                transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                opacity: tabOpacity,
              }}
            >
              {tab.name}
            </div>
          );
        })}
      </div>

      {/* Content area - image based on active tab */}
      <div
        style={{
          position: "absolute",
          width: "80%",
          height: "65%",
          top: "55%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(${imageScale})`,
          opacity: imageOpacity,
          transition: "opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <img
          key={activeTab.image} // Key helps with re-rendering
          src={staticFile(activeTab.image)}
          alt={activeTab.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            borderRadius: 16,
            boxShadow: "0 30px 80px rgba(42, 37, 34, 0.25)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

import React from "react";
import {
  AbsoluteFill,
  Audio,
  Composition,
  Sequence,
  staticFile,
} from "remotion";
import "./global.css";

// Updated scenes with smooth transitions
import { SupplyChainChaosScene } from "./Scenes/SupplyChainChaosScene";
import { ProblemCalloutsScene } from "./Scenes/ProblemCalloutsScene";
import { NetworkDestabilizesScene } from "./Scenes/NetworkDestabilizesScene";
import { LinesStraightenScene } from "./Scenes/LinesStraightenScene";
import { LogoMorphScene } from "./Scenes/LogoMorphScene";
import { LogoToUIScene } from "./Scenes/LogoToUIScene";
import { EverythingYouNeedScene } from "./Scenes/EverythingYouNeedScene";
import { SearchBarScene } from "./Scenes/SearchBarScene";
import { ProductDetailsSimpleScene } from "./Scenes/ProductDetailsSimpleScene";
import { EnquirySubmitScene } from "./Scenes/EnquirySubmitScene";
import { OrderFlowWithPauseScene } from "./Scenes/OrderFlowWithPauseScene";
import { TabNavigationScene } from "./Scenes/TabNavigationScene";
import { TrackingMapImprovedScene } from "./Scenes/TrackingMapImprovedScene";
import { DocumentsScene } from "./Scenes/DocumentsScene";
import { ProofBuiltInScene } from "./Scenes/ProofBuiltInScene";
import { DeliveredFlowScene } from "./Scenes/DeliveredFlowScene";
import { OutroSceneSmooth } from "./Scenes/OutroSceneSmooth";
import { SmoothTransition } from "./Components/SmoothTransition";

const fps = 30;
const durationInSeconds = 93; // Extended to 93 seconds for better pacing
const durationInFrames = fps * durationInSeconds; // 2790 frames

const MainComposition: React.FC = () => {
  // Crossfade duration for ultra-smooth transitions
  const crossfade = 15; // frames

  return (
    <AbsoluteFill style={{ backgroundColor: "#fcfcfc" }}>
      {/* Background Music - Temporarily disabled due to URL access issue */}
      {/* <Audio
        src="https://cdn.pixabay.com/download/audio/2022/03/10/audio_d1718ab41b.mp3"
        volume={0.25}
      /> */}

      {/* Scene 1: Supply Chain Chaos (0-3s) */}
      <Sequence from={0} durationInFrames={90 + crossfade}>
        <SmoothTransition durationInFrames={90 + crossfade}>
          <SupplyChainChaosScene />
        </SmoothTransition>
      </Sequence>

      {/* Scene 2: Problem Callouts (3-6s) */}
      <Sequence from={90 - crossfade} durationInFrames={90 + crossfade * 2}>
        <SmoothTransition durationInFrames={90 + crossfade * 2}>
          <ProblemCalloutsScene />
        </SmoothTransition>
      </Sequence>

      {/* Scene 3: Network Destabilizes (6-10s) */}
      <Sequence from={180 - crossfade} durationInFrames={120 + crossfade * 2}>
        <SmoothTransition durationInFrames={120 + crossfade * 2}>
          <NetworkDestabilizesScene />
        </SmoothTransition>
      </Sequence>

      {/* Scene 4: Lines Straighten (10-14s) */}
      <Sequence from={300 - crossfade} durationInFrames={120 + crossfade * 2}>
        <SmoothTransition durationInFrames={120 + crossfade * 2}>
          <LinesStraightenScene />
        </SmoothTransition>
      </Sequence>

      {/* Scene 5: Logo Morph with "Reimagining..." (14-19s) */}
      <Sequence from={420 - crossfade} durationInFrames={150 + crossfade * 2}>
        <SmoothTransition durationInFrames={150 + crossfade * 2}>
          <LogoMorphScene />
        </SmoothTransition>
      </Sequence>

      {/* Scene 6: Logo to UI Transition (19-21s) */}
      <Sequence from={570 - crossfade} durationInFrames={60 + crossfade * 2}>
        <SmoothTransition durationInFrames={60 + crossfade * 2}>
          <LogoToUIScene />
        </SmoothTransition>
      </Sequence>

      {/* Scene 7: Everything You Need (21-24s) */}
      <Sequence from={630 - crossfade} durationInFrames={90 + crossfade * 2}>
        <SmoothTransition durationInFrames={90 + crossfade * 2}>
          <EverythingYouNeedScene />
        </SmoothTransition>
      </Sequence>

      {/* Scene 8: Search Bar Focus (24-31s) - EXTENDED */}
      <Sequence from={720 - crossfade} durationInFrames={210 + crossfade * 2}>
        <SmoothTransition durationInFrames={210 + crossfade * 2}>
          <SearchBarScene />
        </SmoothTransition>
      </Sequence>

      {/* Scene 9: Product Details (31-34s) */}
      <Sequence from={930 - crossfade} durationInFrames={90 + crossfade * 2}>
        <SmoothTransition durationInFrames={90 + crossfade * 2}>
          <ProductDetailsSimpleScene />
        </SmoothTransition>
      </Sequence>

      {/* Scene 10: Enquiry Submit (34-41s) - EXTENDED */}
      <Sequence from={1020 - crossfade} durationInFrames={210 + crossfade * 2}>
        <SmoothTransition durationInFrames={210 + crossfade * 2}>
          <EnquirySubmitScene />
        </SmoothTransition>
      </Sequence>

      {/* Scene 11: Order Flow - QUICK (41-46s) */}
      <Sequence from={1230 - crossfade} durationInFrames={150 + crossfade * 2}>
        <SmoothTransition durationInFrames={150 + crossfade * 2}>
          <OrderFlowWithPauseScene />
        </SmoothTransition>
      </Sequence>

      {/* Scene 12: Tab Navigation (46-58s) */}
      <Sequence from={1380 - crossfade} durationInFrames={360 + crossfade * 2}>
        <SmoothTransition durationInFrames={360 + crossfade * 2}>
          <TabNavigationScene />
        </SmoothTransition>
      </Sequence>

      {/* Scene 13: Tracking - QUICK (58-62s) */}
      <Sequence from={1740 - crossfade} durationInFrames={120 + crossfade * 2}>
        <SmoothTransition durationInFrames={120 + crossfade * 2}>
          <TrackingMapImprovedScene />
        </SmoothTransition>
      </Sequence>

      {/* Scene 14: Documents - EXTENDED (62-67s) */}
      <Sequence from={1860 - crossfade} durationInFrames={150 + crossfade * 2}>
        <SmoothTransition durationInFrames={150 + crossfade * 2}>
          <DocumentsScene />
        </SmoothTransition>
      </Sequence>

      {/* Scene 15: Proof Built In (67-72s) - Simple 5s display */}
      <Sequence from={2010 - crossfade} durationInFrames={150 + crossfade * 2}>
        <SmoothTransition durationInFrames={150 + crossfade * 2}>
          <ProofBuiltInScene />
        </SmoothTransition>
      </Sequence>

      {/* Scene 16: Delivered Flow (72-79s) */}
      <Sequence from={2160 - crossfade} durationInFrames={210 + crossfade * 2}>
        <SmoothTransition durationInFrames={210 + crossfade * 2}>
          <DeliveredFlowScene />
        </SmoothTransition>
      </Sequence>

      {/* Scene 17: Outro Smooth (79-93s) */}
      <Sequence from={2370 - crossfade} durationInFrames={420}>
        <SmoothTransition durationInFrames={420} fadeOutDuration={30}>
          <OutroSceneSmooth />
        </SmoothTransition>
      </Sequence>
    </AbsoluteFill>
  );
};

export const ElchemyDemo: React.FC = () => {
  return (
    <>
      <Composition
        id="ElchemyDemo"
        component={MainComposition}
        durationInFrames={durationInFrames}
        fps={fps}
        width={1920}
        height={1080}
      />
    </>
  );
};

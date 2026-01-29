# Elchemy Video - Remotion Project

A 93-second promotional video for Elchemy's chemical procurement platform, built with Remotion.

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Setup

1. Clone the repository and navigate to the project directory:
```bash
cd remotion-test
```

2. Install dependencies:
```bash
npm install
```

## Development

### Preview the video in the browser

Start the Remotion Studio to preview and edit the video:
```bash
npm start
```

This will open the Remotion Studio at `http://localhost:3000` where you can:
- Preview the video in real-time
- Scrub through the timeline
- Adjust compositions
- See changes instantly as you edit code

## Rendering

### Render the video

Generate the final MP4 file:
```bash
npx remotion render ElchemyDemo out/elchemy-final.mp4
```

### Render with high quality

For client delivery or high-quality output:
```bash
npx remotion render ElchemyDemo out/elchemy-hq.mp4 --video-bitrate=12000000
```

### Render for web

Optimized for web/social media:
```bash
npx remotion render ElchemyDemo out/elchemy-web.mp4 --video-bitrate=5000000
```

## Project Structure

```
remotion-test/
├── src/
│   ├── Components/
│   │   └── SmoothTransition.tsx    # Crossfade transition wrapper
│   ├── Scenes/
│   │   ├── SupplyChainChaosScene.tsx
│   │   ├── ProblemCalloutsScene.tsx
│   │   ├── NetworkDestabilizesScene.tsx
│   │   ├── LinesStraightenScene.tsx
│   │   ├── LogoMorphScene.tsx
│   │   ├── LogoToUIScene.tsx
│   │   ├── EverythingYouNeedScene.tsx
│   │   ├── SearchBarScene.tsx
│   │   ├── ProductDetailsSimpleScene.tsx
│   │   ├── EnquirySubmitScene.tsx
│   │   ├── OrderFlowWithPauseScene.tsx
│   │   ├── TabNavigationScene.tsx
│   │   ├── TrackingMapImprovedScene.tsx
│   │   ├── DocumentsScene.tsx
│   │   ├── ProofBuiltInScene.tsx
│   │   ├── DeliveredFlowScene.tsx
│   │   └── OutroSceneSmooth.tsx
│   ├── ElchemyDemo.tsx              # Main composition
│   ├── Root.tsx                     # Root component
│   └── global.css                   # Global styles
├── public/
│   ├── Default*.jpg                 # UI screenshots
│   ├── product-detail_web.png
│   ├── stuffing-photos/             # Product stuffing photos
│   ├── Dashboard_Filled_UI.svg
│   ├── Elchemy-grayscale-lightbg.png
│   └── [other assets]
├── out/                             # Rendered videos (gitignored)
├── package.json
└── README.md
```

## Video Specifications

- **Duration:** 93 seconds (2790 frames)
- **Resolution:** 1920×1080 (Full HD)
- **Frame Rate:** 30fps
- **Codec:** H.264
- **File Size:** ~17-18 MB (standard quality)

## Scene Breakdown

1. **Supply Chain Chaos** (0-3s) - Problem visualization
2. **Problem Callouts** (3-6s) - Pain points highlighted
3. **Network Destabilizes** (6-10s) - Chaos animation
4. **Lines Straighten** (10-14s) - Solution begins
5. **Logo Morph** (14-19s) - Elchemy brand reveal with "Reimagining chemical distribution"
6. **Logo to UI** (19-21s) - Transition to platform
7. **Everything You Need** (21-24s) - Platform overview
8. **Search Bar** (24-31s) - AI-powered search demo (7s extended)
9. **Product Details** (31-34s) - Product listing
10. **Enquiry Submit** (34-41s) - Inquiry form with success animation (7s extended)
11. **Order Flow** (41-46s) - Quick flow visualization (1.5s pause)
12. **Tab Navigation** (46-58s) - 4 tabs: Notes, Documents, Tracking, Stuffing Photos
13. **Tracking** (58-62s) - "On Track" delivery status (0.8s pause)
14. **Documents** (62-67s) - Compliance documentation
15. **Proof Built In** (67-72s) - Stuffing photos display (5s)
16. **Delivered Flow** (72-79s) - Delivery timeline
17. **Outro** (79-93s) - Call-to-action with smooth fade

## Key Features

- **Smooth Transitions:** 15-frame crossfades between all scenes
- **Spring Physics:** Broadcast-quality animations (damping: 400, mass: 4)
- **Brand Compliance:** Elchemy colors (#ef4136, #009999, #99cc33) and Archivo font
- **Cubic-Bezier Easing:** Professional motion throughout
- **Extended Key Scenes:** Search (7s) and Enquiry (7s) for better visibility
- **Quick Transitions:** Order flow (1.5s pause) and Tracking (0.8s pause)

## Customization

### Adjust Scene Duration

Edit `src/ElchemyDemo.tsx` to modify scene timings:
```typescript
const durationInSeconds = 93; // Change total duration
const crossfade = 15; // Adjust crossfade frames
```

### Update Colors

Modify brand colors in individual scene files or `global.css`.

### Change Assets

Replace images in the `public/` folder with your own assets.

## Brand Colors

- **Primary Red**: #ef4136
- **Gold**: #ef7f18
- **Cyan**: #009999
- **Grass Green**: #99cc33
- **Slate Brown**: #2a2522
- **White**: #fcfcfc
- **Light Grey**: #f6f6f6

## Troubleshooting

### Video fails to render
- Ensure all assets exist in the `public/` folder
- Check console for missing file errors
- Verify Node.js version is 18 or higher

### Preview is slow
- Close other applications
- Reduce concurrency in render settings
- Try clearing the Remotion cache: `npx remotion clear-cache`

## Learn More

- [Remotion Documentation](https://www.remotion.dev/docs)
- [Remotion API Reference](https://www.remotion.dev/docs/api)
- [Remotion Discord Community](https://remotion.dev/discord)

## License

Proprietary - Elchemy

---

**Created for Elchemy** | Built with [Remotion](https://www.remotion.dev)

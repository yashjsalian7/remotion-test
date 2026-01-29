# Elchemy Demo Video - Technical Details

## Video Overview

**Total Duration**: 60 seconds (1800 frames @ 30fps)
**Resolution**: 1920x1080 (Full HD)
**Format**: MP4 (H.264)
**Font**: Archivo (Google Fonts)

## Scene Breakdown

### Scene 1: Intro (0:00 - 0:06)
- **Duration**: 6 seconds (180 frames)
- **Animation**:
  - Logo scale with spring physics (damping: 200, mass: 2)
  - Tagline fade-in and slide up
  - Fade out transition at end
- **Background**: White (#fcfcfc)
- **Content**:
  - Elchemy grayscale logo
  - Tagline: "Your Tech-Enabled Chemical Export Platform"

### Scene 2: Dashboard Overview (0:06 - 0:16)
- **Duration**: 10 seconds (300 frames)
- **Animation**:
  - Title slide down from top
  - Dashboard slides in from right (damping: 200, mass: 3)
  - **Zoom effect**: Starts at frame 180, zooms 1.8x into order card section
- **Image**: Dashboard_Filled_UI.svg
- **Feature**: Single Dashboard Access
- **Brand Color**: Red accent bar (#ef4136)
- **Description**: View your entire order history, shipments, and documents in one place

### Scene 3: Order Management (0:16 - 0:26)
- **Duration**: 10 seconds (300 frames)
- **Animation**:
  - Title scale animation
  - Image zoom in from 0.85x to 1x (damping: 200, mass: 2.5)
  - **Zoom effect**: Starts at frame 150, zooms 2.2x into order details
- **Image**: Active Orders_Order Listing.jpg
- **Background**: White with orange gradient decoration (top-right)
- **Feature**: Order Management
- **Brand Color**: Gold accent bar (#ef7f18)
- **Description**: Track all your orders in real-time

### Scene 4: Live Shipment Tracking (0:26 - 0:42)
- **Duration**: 16 seconds (480 frames) - **LONGEST SCENE**
- **Animation**:
  - Title slide from right
  - Image slides up from bottom (damping: 200, mass: 3)
  - **Multiple zoom effects**:
    - **Zoom 1** (frame 150-220): 2.0x into shipment tracking timeline with "Track Every Milestone" annotation
    - **Zoom 2** (frame 250-320): 1.5x into document section with "All Documents Available" annotation
    - **Zoom 3** (frame 350-420): Zoom back out to full overview
- **Image**: Order Overview.jpg
- **Background**: White with cyan/green gradient decoration (bottom-left)
- **Feature**: Live Shipment Tracking
- **Brand Color**: Cyan accent bar (#009999)
- **Annotations**: Dynamic labels appear during zooms
- **Description**: Real-time visibility into every shipment milestone

### Scene 5: Automated Documentation (0:42 - 0:52)
- **Duration**: 10 seconds (300 frames)
- **Animation**:
  - Title scale animation
  - Image fade in with scale from 1.15x to 1x (damping: 200, mass: 2.5)
  - **Zoom effect**: Starts at frame 150, zooms 2.5x into product details with annotation
- **Image**: Products Listing_SEO.png
- **Background**: White with orange/peach gradient decoration (top-left)
- **Feature**: Automated Documentation
- **Brand Color**: Gold accent bar (#ef7f18)
- **Annotation**: "Comprehensive Product Information"
- **Description**: Easy access to all compliance documents

### Scene 6: Outro & CTA (0:52 - 1:00)
- **Duration**: 8 seconds (240 frames)
- **Animation**:
  - Elchemy logo scale animation (damping: 200, mass: 2)
  - Headline text fade in and slide up
  - CTA button spring animation (damping: 200, mass: 1.5)
  - Brand shape decorations fade in
- **Background**: White (#fcfcfc)
- **Brand Shapes**:
  - Red-to-gold parallelogram (top-right)
  - Cyan-to-green parallelogram (bottom-left)
- **Content**:
  - Elchemy logo
  - "Experience the Future of Chemical Sourcing"
  - CTA button: "elchemy.com" (red background #ef4136)
  - "Get in touch today"

## Design Elements

### Brand Color Palette

**Primary Colors:**
- White: `#fcfcfc`
- Red: `#ef4136`
- Slate Brown: `#2a2522`
- Light Grey: `#f1f2f2`

**Secondary Colors:**
- Gold: `#ef7f18`
- Cyan: `#009999`
- Grass Green: `#99cc33`
- Peach: `#ffcc99`

### Typography
- **Font Family**: Archivo (loaded from Google Fonts)
- **Headings**: 64-68px, Weight 700 (Bold)
- **Body Text**: 32-42px, Weight 400 (Regular)
- **Accent Bars**: 60px wide, 6px tall

### Animation Style
- **Spring Physics**: Natural, smooth animations
  - Damping: 200 (slower than default)
  - Mass: 2-3 (heavier feel)
- **Interpolations**: Smooth fade-ins and position changes
- **Timing**: Staggered reveals for text elements
- **Zoom Transitions**: Smooth scale and translate combinations

### Brand Elements
- **Accent Bars**: Colored horizontal bars above titles (60x6px)
- **Decorative Shapes**: Parallelograms with gradient fills and skew transforms
- **Shadows**: Soft shadows on screenshots (0 30px 60px rgba(42, 37, 34, 0.2-0.3))
- **Borders**: 1px solid with low opacity (#2a2522, 10% opacity)
- **Border Radius**: 16px for screenshots, 30-60px for buttons

### Music
- **Track**: Upbeat corporate/tech background music
- **Source**: Pixabay (royalty-free)
- **URL**: https://cdn.pixabay.com/download/audio/2022/03/10/audio_d1718ab41b.mp3
- **Volume**: 25% (subtle background)
- **License**: Free to use commercially

## Platform Features Highlighted

1. ✅ **Single Dashboard Access** - Centralized order and shipment management
2. ✅ **Order Management** - Real-time order tracking and status updates
3. ✅ **Live Shipment Tracking** - Milestone visibility and progress tracking
4. ✅ **Automated Documentation** - Easy access to all compliance documents
5. ✅ **Real-time Visibility** - End-to-end transparency from order to delivery

## Zoom Effect Details

### Dashboard Scene (Frame 180-240)
- **Target**: Order card in dashboard
- **Scale**: 1x → 1.8x
- **Pan**: X: 0 → -400px, Y: 0 → -200px
- **Duration**: 2 seconds

### Order Management Scene (Frame 150-220)
- **Target**: Order details row
- **Scale**: 1x → 2.2x
- **Pan**: X: 0 → -600px, Y: 0 → -350px
- **Duration**: 2.3 seconds

### Shipment Tracking Scene (3 zooms)
1. **Zoom 1** (Frame 150-220):
   - Target: Tracking timeline
   - Scale: 1x → 2.0x
   - Annotation appears

2. **Zoom 2** (Frame 250-320):
   - Target: Document section
   - Scale: 2.0x → 1.5x (relative zoom)
   - Annotation appears

3. **Zoom 3** (Frame 350-420):
   - Target: Back to overview
   - Scale: 1.5x → 1x
   - Annotations fade out

### Product Catalog Scene (Frame 150-220)
- **Target**: Product details
- **Scale**: 1x → 2.5x (highest zoom)
- **Pan**: X: 0 → -700px, Y: 0 → -400px
- **Duration**: 2.3 seconds
- **Annotation**: "Comprehensive Product Information"

## Use Cases

- **Website**: Hero section video, about page
- **Social Media**: LinkedIn posts, Twitter videos, Instagram reels
- **Sales**: Customer presentations, demo calls
- **Events**: Trade show displays, conference booths
- **Marketing**: Email campaigns, landing pages
- **Internal**: Investor pitches, team onboarding

## Technical Specifications

- **Codec**: H.264
- **Bitrate**: Default (adjustable)
- **Audio Codec**: AAC
- **Audio Bitrate**: 128 kbps
- **Aspect Ratio**: 16:9
- **Color Space**: sRGB
- **Frame Rate**: 30 fps (constant)

## Render Commands

**Standard Quality (default)**:
```bash
npx remotion render ElchemyDemo out/elchemy-demo.mp4
```

**High Quality (presentations)**:
```bash
npx remotion render ElchemyDemo out/elchemy-demo-hq.mp4 --video-bitrate=10000000
```

**Web Optimized (social media)**:
```bash
npx remotion render ElchemyDemo out/elchemy-demo-web.mp4 --video-bitrate=3000000
```

**Silent Version**:
Comment out the `<Audio>` component in `src/ElchemyDemo.tsx`

**Extract Frame as Image**:
```bash
npx remotion still ElchemyDemo out/thumbnail.png --frame=900
```

## File Sizes (Approximate)

- **Standard Quality**: ~15-25 MB
- **High Quality**: ~75-100 MB
- **Web Optimized**: ~8-12 MB
- **Silent Version**: ~12-20 MB

## Performance Notes

- **Render Time**: ~2-4 minutes on modern hardware (8+ cores)
- **Preview**: Real-time in Remotion Studio
- **Font Loading**: <100ms (Google Fonts CDN)
- **Image Loading**: Optimized with staticFile() caching

## Brand Compliance Checklist

- ✅ Official Elchemy logo (grayscale on light background)
- ✅ Primary color palette used throughout
- ✅ Secondary colors as accent elements
- ✅ Archivo font family (brand-approved alternative)
- ✅ Brand shapes (parallelograms with proper angles)
- ✅ Proper spacing and proportions
- ✅ Professional, modern, tech-focused aesthetic
- ✅ No shadow/glow on logo (brand guideline)
- ✅ Consistent typography hierarchy

## Accessibility

- High contrast text (Slate Brown #2a2522 on White #fcfcfc)
- Large, readable font sizes (32-68px)
- Clear visual hierarchy
- Smooth, non-jarring animations
- Audio volume at comfortable level (25%)

## Future Enhancements

Potential additions for future versions:
- Voiceover narration
- Sound effects for transitions
- Additional product screenshots
- Customer testimonial quotes
- Key metrics/statistics overlays
- Animated data visualizations
- Multi-language versions

---

**Video Created**: 2026-01
**Remotion Version**: 4.0.0
**Created for**: Elchemy (elchemy.com)
**Purpose**: Platform demo and marketing

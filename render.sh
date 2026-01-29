#!/bin/bash

# Elchemy Demo Video Render Script

echo "🎬 Rendering Elchemy Demo Video..."
echo ""

# Create output directory if it doesn't exist
mkdir -p out

# Render the video
npx remotion render ElchemyDemo out/elchemy-demo.mp4

echo ""
echo "✅ Render complete!"
echo "📹 Video saved to: out/elchemy-demo.mp4"
echo ""
echo "To render in high quality, run:"
echo "npx remotion render ElchemyDemo out/elchemy-demo-hq.mp4 --video-bitrate=8000000"

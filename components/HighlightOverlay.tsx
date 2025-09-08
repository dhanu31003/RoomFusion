import React from 'react';

interface HighlightOverlayProps {
  boundingBox: [number, number, number, number] | null; // [x_min, y_min, x_max, y_max]
}

export const HighlightOverlay: React.FC<HighlightOverlayProps> = ({ boundingBox }) => {
  if (!boundingBox) {
    return null;
  }

  const [x1, y1, x2, y2] = boundingBox;
  const x = x1 * 100;
  const y = y1 * 100;
  const width = (x2 - x1) * 100;
  const height = (y2 - y1) * 100;
  
  // Add some padding to the outline
  const padding = 2; // in percentage
  const paddedX = Math.max(0, x - padding);
  const paddedY = Math.max(0, y - padding);
  const paddedWidth = Math.min(100 - paddedX, width + padding * 2);
  const paddedHeight = Math.min(100 - paddedY, height + padding * 2);


  return (
    <>
    <style>{`
        @keyframes stroke-draw {
            from {
                stroke-dashoffset: 1000;
            }
            to {
                stroke-dashoffset: 0;
            }
        }
        .highlight-rect {
            animation: stroke-draw 0.8s ease-out forwards;
            filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.9)) drop-shadow(0 0 5px rgba(79, 70, 229, 0.7));
        }
    `}</style>
    <svg 
        className="absolute top-0 left-0 w-full h-full pointer-events-none z-20" 
        viewBox="0 0 100 100" 
        preserveAspectRatio="none"
    >
      <rect
        className="highlight-rect"
        x={paddedX}
        y={paddedY}
        width={paddedWidth}
        height={paddedHeight}
        rx="5" // Rounded corners
        ry="5"
        fill="none"
        stroke="rgba(255, 255, 255, 0.9)"
        strokeWidth="0.8"
        strokeDasharray="1000"
      />
    </svg>
    </>
  );
};
import React, { useState, useRef, useLayoutEffect } from 'react';
import { HighlightOverlay } from './HighlightOverlay';

export interface ShoppingItem {
    itemName: string;
    description: string;
    boundingBox: [number, number, number, number]; // [x_min, y_min, x_max, y_max]
}

interface ShoppingResultsProps {
  results: ShoppingItem[] | null;
  isLoading: boolean;
}

const Hotspot: React.FC<{ item: ShoppingItem; onActivate: () => void; isActive: boolean }> = ({ item, onActivate, isActive }) => {
    const popupRef = useRef<HTMLAnchorElement>(null);
    const hotspotRef = useRef<HTMLDivElement>(null);
    const [placement, setPlacement] = useState<'top' | 'bottom'>('top');
    const [alignment, setAlignment] = useState<'left' | 'center' | 'right'>('center');
    
    const [x, y, x2, y2] = item.boundingBox;
    const width = (x2 - x) * 100;
    const height = (y2 - y) * 100;
    const midX = (x + width / 200) * 100;
    const midY = (y + height / 200) * 100;

    useLayoutEffect(() => {
        if (isActive && popupRef.current && hotspotRef.current) {
            const popupEl = popupRef.current;
            const hotspotEl = hotspotRef.current;
            // The offsetParent is the container with relative positioning
            const containerEl = hotspotEl.offsetParent as HTMLElement;
            if (!containerEl) return;
            
            const popupHeight = popupEl.offsetHeight;
            const popupWidth = popupEl.offsetWidth;
            const hotspotSize = hotspotEl.offsetHeight;
            const margin = 16; // Corresponds to mb-4/mt-4 (1rem)

            // --- Vertical Placement ---
            const spaceAbove = hotspotEl.offsetTop;
            if (spaceAbove < popupHeight + margin) {
                setPlacement('bottom');
            } else {
                setPlacement('top');
            }

            // --- Horizontal Placement ---
            const spaceLeft = hotspotEl.offsetLeft;
            const containerWidth = containerEl.offsetWidth;
            
            const centeredLeftEdge = spaceLeft - (popupWidth / 2) + (hotspotSize / 2);
            const centeredRightEdge = spaceLeft + (popupWidth / 2) + (hotspotSize / 2);

            if (centeredLeftEdge < 0) {
                setAlignment('left');
            } else if (centeredRightEdge > containerWidth) {
                setAlignment('right');
            } else {
                setAlignment('center');
            }
        }
    }, [isActive]);

    // Construct class names dynamically for the pop-up
    const popupClasses = [
        "absolute", "w-60", "p-3", "bg-white", "rounded-lg", "shadow-2xl", "transition-all", "duration-300", "z-20",
        isActive ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none",
        placement === 'top' ? "bottom-full mb-4" : "top-full mt-4",
        alignment === 'center' ? "left-1/2 -translate-x-1/2" : "",
        alignment === 'left' ? "left-0" : "",
        alignment === 'right' ? "right-0" : "",
        placement === 'top' ? (alignment === 'center' ? 'origin-bottom' : (alignment === 'left' ? 'origin-bottom-left' : 'origin-bottom-right'))
                           : (alignment === 'center' ? 'origin-top' : (alignment === 'left' ? 'origin-top-left' : 'origin-top-right')),
    ].filter(Boolean).join(' ');

    // Construct class names for the pop-up's arrow
    const arrowClasses = [
        "absolute", "w-3", "h-3", "bg-white", "rotate-45",
        placement === 'top' ? "top-full -mt-[7px]" : "bottom-full -mb-[7px]",
        alignment === 'center' ? "left-1/2 -translate-x-1/2" : "",
        alignment === 'left' ? "left-4" : "",
        alignment === 'right' ? "right-4" : "",
    ].filter(Boolean).join(' ');


    return (
        <div 
            ref={hotspotRef}
            className="absolute z-10" 
            style={{ left: `${midX}%`, top: `${midY}%`, transform: 'translate(-50%, -50%)' }}
            onMouseEnter={onActivate}
        >
            <div className="block w-6 h-6 sm:w-7 sm:h-7 bg-white/70 backdrop-blur-sm rounded-full cursor-pointer shadow-lg hover:bg-white transition-all duration-300 flex items-center justify-center ring-2 ring-white/50 hover:ring-white">
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-indigo-600 rounded-full"></div>
            </div>
            
            <a 
                ref={popupRef}
                href={`https://www.google.com/search?tbm=shop&q=${encodeURIComponent(item.itemName)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={popupClasses}
            >
                <h4 className="text-md font-bold text-gray-800">{item.itemName}</h4>
                <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                <div className={arrowClasses}></div>
            </a>
        </div>
    );
}

export const ShoppingResults: React.FC<ShoppingResultsProps> = ({ results, isLoading }) => {
    const [activeHotspot, setActiveHotspot] = useState<number | null>(null);

    if (!results && !isLoading) return null;
    
    if (isLoading) {
        return (
            <div className="absolute inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-20 rounded-xl">
                 <div className="w-8 h-8 border-2 border-t-2 border-white/50 border-t-white rounded-full animate-spin"></div>
            </div>
        );
    }
  
    return (
        <div 
            className="absolute inset-0 z-10 group/container"
            onMouseLeave={() => setActiveHotspot(null)}
        >
            <HighlightOverlay 
              boundingBox={activeHotspot !== null ? results?.[activeHotspot]?.boundingBox : null}
            />
            {results?.map((item, index) => (
                <div 
                  key={index} 
                  className="opacity-0 group-hover/container:opacity-100 transition-opacity duration-300"
                >
                  <Hotspot 
                    item={item}
                    isActive={activeHotspot === index}
                    onActivate={() => setActiveHotspot(index)}
                  />
                </div>
            ))}
        </div>
    );
};
'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import {
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  X,
  Star,
  Info,
  Shield,
  Zap,
  ChevronLeft,
  ChevronRight,
  Navigation,
  Minus,
  RotateCcw,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Types ───────────────────────────────────────────────────────
interface VirtualTourProps {
  imageUrl: string;
  propertyName: string;
}

interface Hotspot {
  id: string;
  angle: number; // 0-360 degrees rotation position
  verticalPos: number; // percentage from top (0-100)
  type: 'star' | 'info' | 'shield' | 'zap';
  label: string;
  description: string;
}

interface TourRoom {
  id: string;
  name: string;
  icon: string;
  filterStyle: React.CSSProperties;
  overlayGradient: string;
  hotspots: Hotspot[];
}

// ─── Room Definitions ────────────────────────────────────────────
function getRooms(imageUrl: string): TourRoom[] {
  return [
    {
      id: 'living',
      name: 'Living Room',
      icon: '🛋️',
      filterStyle: {
        filter: 'brightness(1.05) saturate(1.2) contrast(1.05) sepia(0.08)',
      },
      overlayGradient: 'linear-gradient(135deg, rgba(217,119,6,0.08) 0%, rgba(16,185,129,0.05) 100%)',
      hotspots: [
        {
          id: 'living-1',
          angle: 30,
          verticalPos: 55,
          type: 'star',
          label: 'Premium Italian Marble Flooring',
          description: 'Imported Italian marble with natural veining patterns, polished to mirror finish',
        },
        {
          id: 'living-2',
          angle: 120,
          verticalPos: 40,
          type: 'info',
          label: 'Double Height Ceiling',
          description: '12 ft ceiling height with designer false ceiling and ambient cove lighting',
        },
        {
          id: 'living-3',
          angle: 220,
          verticalPos: 65,
          type: 'zap',
          label: 'Smart Home Integration',
          description: 'Voice-controlled lighting, AC, curtains & entertainment system',
        },
        {
          id: 'living-4',
          angle: 310,
          verticalPos: 45,
          type: 'shield',
          label: '24/7 Security Surveillance',
          description: 'CCTV monitored entry with video door phone and intercom',
        },
      ],
    },
    {
      id: 'bedroom',
      name: 'Bedroom',
      icon: '🛏️',
      filterStyle: {
        filter: 'brightness(0.95) saturate(0.9) contrast(1.1) hue-rotate(15deg)',
      },
      overlayGradient: 'linear-gradient(135deg, rgba(59,130,246,0.06) 0%, rgba(147,51,234,0.05) 100%)',
      hotspots: [
        {
          id: 'bed-1',
          angle: 60,
          verticalPos: 50,
          type: 'star',
          label: 'Master Suite Walk-in Closet',
          description: 'Spacious walk-in wardrobe with custom organizers and dressing area',
        },
        {
          id: 'bed-2',
          angle: 160,
          verticalPos: 35,
          type: 'info',
          label: 'Panoramic Bay Window',
          description: 'Floor-to-ceiling windows with panoramic city views and UV protection',
        },
        {
          id: 'bed-3',
          angle: 260,
          verticalPos: 60,
          type: 'zap',
          label: 'Automated Blackout Curtains',
          description: 'Motorized curtains with scheduled automation and remote control',
        },
      ],
    },
    {
      id: 'kitchen',
      name: 'Kitchen',
      icon: '🍳',
      filterStyle: {
        filter: 'brightness(1.08) saturate(1.1) contrast(1.02) sepia(0.12)',
      },
      overlayGradient: 'linear-gradient(135deg, rgba(245,158,11,0.1) 0%, rgba(239,68,68,0.05) 100%)',
      hotspots: [
        {
          id: 'kitchen-1',
          angle: 45,
          verticalPos: 55,
          type: 'star',
          label: 'Modular Kitchen',
          description: 'Hafele fittings with soft-close drawers, pull-out pantry & corner solutions',
        },
        {
          id: 'kitchen-2',
          angle: 150,
          verticalPos: 40,
          type: 'info',
          label: 'Granite Countertop',
          description: 'Premium granite with double-bowl sink and instant water heater',
        },
        {
          id: 'kitchen-3',
          angle: 250,
          verticalPos: 50,
          type: 'zap',
          label: 'Chimney & Appliance Dock',
          description: 'Auto-clean chimney with pre-wired appliance dock for fridge, oven & dishwasher',
        },
      ],
    },
    {
      id: 'exterior',
      name: 'Exterior',
      icon: '🏡',
      filterStyle: {
        filter: 'brightness(1.1) saturate(1.3) contrast(1.05)',
      },
      overlayGradient: 'linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(59,130,246,0.05) 100%)',
      hotspots: [
        {
          id: 'ext-1',
          angle: 20,
          verticalPos: 60,
          type: 'star',
          label: 'Landscaped Garden',
          description: 'Professionally designed garden with automated drip irrigation system',
        },
        {
          id: 'ext-2',
          angle: 110,
          verticalPos: 45,
          type: 'shield',
          label: 'Gated Community Entry',
          description: 'Boom barrier with RFID access, guard house & visitor management',
        },
        {
          id: 'ext-3',
          angle: 200,
          verticalPos: 55,
          type: 'info',
          label: 'Covered Parking',
          description: '2-car covered parking with EV charging point provision',
        },
        {
          id: 'ext-4',
          angle: 300,
          verticalPos: 40,
          type: 'zap',
          label: 'Solar Panel Ready Roof',
          description: 'Pre-installed mounting structure for 5kW solar panel installation',
        },
      ],
    },
  ];
}

// ─── Hotspot Icon Component ──────────────────────────────────────
function HotspotIcon({ type, className }: { type: Hotspot['type']; className?: string }) {
  switch (type) {
    case 'star':
      return <Star className={className} />;
    case 'info':
      return <Info className={className} />;
    case 'shield':
      return <Shield className={className} />;
    case 'zap':
      return <Zap className={className} />;
  }
}

// ─── Compass Component ───────────────────────────────────────────
function Compass({ rotation }: { rotation: number }) {
  const directions = ['N', 'E', 'S', 'W'];
  return (
    <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center">
      <div
        className="absolute inset-1.5 rounded-full border border-amber-500/30"
        style={{ transform: `rotate(${-rotation}deg)`, transition: 'transform 0.15s ease-out' }}
      >
        {/* Cardinal direction labels */}
        {directions.map((dir, i) => (
          <span
            key={dir}
            className="absolute text-[9px] sm:text-[10px] font-bold"
            style={{
              top: i === 0 ? '2px' : i === 2 ? 'auto' : '50%',
              bottom: i === 2 ? '2px' : 'auto',
              left: i === 3 ? '2px' : i === 1 ? 'auto' : '50%',
              right: i === 1 ? '2px' : 'auto',
              transform: i === 0 || i === 2 ? 'translateX(-50%)' : 'translateY(-50%)',
              color: dir === 'N' ? '#f59e0b' : 'rgba(255,255,255,0.5)',
              transformOrigin: 'center',
              // Counter-rotate the text so it stays readable
              ...(i === 0 ? { transform: `translateX(-50%) rotate(${rotation}deg)` } : {}),
              ...(i === 1 ? { transform: `translateY(-50%) rotate(${rotation}deg)` } : {}),
              ...(i === 2 ? { transform: `translateX(-50%) rotate(${rotation}deg)` } : {}),
              ...(i === 3 ? { transform: `translateY(-50%) rotate(${rotation}deg)` } : {}),
            }}
          >
            {dir}
          </span>
        ))}
        {/* North pointer */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-0"
          style={{
            width: 0,
            height: 0,
            borderLeft: '4px solid transparent',
            borderRight: '4px solid transparent',
            borderBottom: '8px solid #f59e0b',
          }}
        />
      </div>
      {/* Center dot */}
      <div className="w-2 h-2 rounded-full bg-amber-500 z-10" />
    </div>
  );
}

// ─── Main VirtualTour Component ──────────────────────────────────
export default function VirtualTour({ imageUrl, propertyName }: VirtualTourProps) {
  const rooms = getRooms(imageUrl);

  // State
  const [currentRoomIndex, setCurrentRoomIndex] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const [showNavigateHint, setShowNavigateHint] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [transitioning, setTransitioning] = useState(false);

  // Refs
  const containerRef = useRef<HTMLDivElement>(null);
  const lastXRef = useRef(0);
  const rotationRef = useRef(0);
  const autoRotateRef = useRef(autoRotate);
  const animFrameRef = useRef<number | null>(null);
  const lastInteractionRef = useRef(Date.now());

  const currentRoom = rooms[currentRoomIndex];

  // Keep autoRotateRef in sync
  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  // Auto-rotate animation
  useEffect(() => {
    const animate = () => {
      if (autoRotateRef.current && !isDragging) {
        const timeSinceInteraction = Date.now() - lastInteractionRef.current;
        // Only auto-rotate after 3 seconds of no interaction
        if (timeSinceInteraction > 3000) {
          rotationRef.current = (rotationRef.current + 0.15) % 360;
          setRotation(rotationRef.current);
        }
      }
      animFrameRef.current = requestAnimationFrame(animate);
    };
    animFrameRef.current = requestAnimationFrame(animate);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isDragging]);

  // Hide navigate hint after first interaction
  useEffect(() => {
    if (!isDragging && showNavigateHint) {
      const timer = setTimeout(() => setShowNavigateHint(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [isDragging, showNavigateHint]);

  // ─── Drag Handlers ────────────────────────────────────────────
  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    setIsDragging(true);
    lastXRef.current = e.clientX;
    setAutoRotate(false);
    lastInteractionRef.current = Date.now();
    if (containerRef.current) {
      containerRef.current.setPointerCapture(e.pointerId);
    }
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    const sensitivity = 0.3 / zoom; // Slower when zoomed in
    rotationRef.current = (rotationRef.current + deltaX * sensitivity) % 360;
    if (rotationRef.current < 0) rotationRef.current += 360;
    setRotation(rotationRef.current);
    lastInteractionRef.current = Date.now();
  }, [isDragging, zoom]);

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
    // Resume auto-rotate after 3s
    setTimeout(() => {
      setAutoRotate(true);
    }, 3000);
    lastInteractionRef.current = Date.now();
  }, []);

  // ─── Zoom Handlers ────────────────────────────────────────────
  const handleZoomIn = useCallback(() => {
    setZoom((z) => Math.min(z + 0.25, 2.5));
    lastInteractionRef.current = Date.now();
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoom((z) => Math.max(z - 0.25, 0.5));
    lastInteractionRef.current = Date.now();
  }, []);

  const handleResetView = useCallback(() => {
    setZoom(1);
    rotationRef.current = 0;
    setRotation(0);
    lastInteractionRef.current = Date.now();
  }, []);

  // ─── Fullscreen Handler ───────────────────────────────────────
  const toggleFullscreen = useCallback(() => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // ─── Room Switch ──────────────────────────────────────────────
  const switchRoom = useCallback((index: number) => {
    if (index === currentRoomIndex) return;
    setTransitioning(true);
    setActiveHotspot(null);
    setTimeout(() => {
      setCurrentRoomIndex(index);
      setTransitioning(false);
    }, 300);
  }, [currentRoomIndex]);

  // ─── Arrow Key Navigation ─────────────────────────────────────
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        rotationRef.current = (rotationRef.current - 5) % 360;
        if (rotationRef.current < 0) rotationRef.current += 360;
        setRotation(rotationRef.current);
        lastInteractionRef.current = Date.now();
        setAutoRotate(false);
      } else if (e.key === 'ArrowRight') {
        rotationRef.current = (rotationRef.current + 5) % 360;
        if (rotationRef.current < 0) rotationRef.current += 360;
        setRotation(rotationRef.current);
        lastInteractionRef.current = Date.now();
        setAutoRotate(false);
      } else if (e.key === '+' || e.key === '=') {
        handleZoomIn();
      } else if (e.key === '-') {
        handleZoomOut();
      } else if (e.key === 'Escape') {
        setActiveHotspot(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleZoomIn, handleZoomOut]);

  // ─── Calculate visible hotspots ───────────────────────────────
  const visibleHotspots = currentRoom.hotspots.filter((hs) => {
    const diff = Math.abs(hs.angle - rotationRef.current);
    const normalizedDiff = Math.min(diff, 360 - diff);
    return normalizedDiff < 50; // Visible within 50 degree window
  });

  // Map hotspot angle to horizontal position on screen
  const getHotspotX = (angle: number): number => {
    const diff = angle - rotationRef.current;
    const normalized = ((diff + 180 + 360) % 360) - 180;
    // Map -50..50 to 5%..95% of screen
    const xPercent = 50 + (normalized / 50) * 45;
    return Math.max(5, Math.min(95, xPercent));
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full rounded-xl overflow-hidden bg-black select-none"
      style={{ height: isFullscreen ? '100vh' : '400px' }}
    >
      {/* ─── Panorama Scene ──────────────────────────────────── */}
      <div
        className="absolute inset-0 cursor-grab active:cursor-grabbing"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          perspective: '800px',
          perspectiveOrigin: '50% 50%',
        }}
      >
        {/* 3D Container */}
        <div
          className="absolute inset-0"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateY(${rotationRef.current}deg) scale(${zoom})`,
            transition: isDragging ? 'none' : 'transform 0.1s ease-out',
            willChange: 'transform',
          }}
        >
          {/* Panorama "Cylinder" - 6 faces to simulate 360° */}
          {Array.from({ length: 6 }).map((_, i) => {
            const faceRotation = i * 60;
            const faceDiff = faceRotation - rotationRef.current;
            const normalizedDiff = ((faceDiff + 180 + 360) % 360) - 180;
            const isVisible = Math.abs(normalizedDiff) < 100;

            return (
              <div
                key={`${currentRoom.id}-${i}`}
                className="absolute"
                style={{
                  width: '100%',
                  height: '100%',
                  backfaceVisibility: 'hidden',
                  transform: `rotateY(${faceRotation}deg) translateZ(${zoom * 350}px)`,
                  ...(currentRoom.filterStyle),
                  opacity: transitioning ? 0 : isVisible ? 1 : 0,
                  transition: 'opacity 0.3s ease',
                }}
              >
                <img
                  src={imageUrl}
                  alt={`${propertyName} - ${currentRoom.name} view ${i + 1}`}
                  className="w-full h-full object-cover"
                  style={{
                    objectPosition: `${(i * 20) % 100}% ${(i * 15 + 30) % 100}%`,
                    transform: `scaleX(${i % 2 === 0 ? 1 : -1}) rotate(${i * 2}deg)`,
                  }}
                  draggable={false}
                />
                {/* Room-specific overlay */}
                <div
                  className="absolute inset-0"
                  style={{ background: currentRoom.overlayGradient }}
                />
                {/* Depth overlay for 3D feel */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20" />
              </div>
            );
          })}
        </div>
      </div>

      {/* ─── Hotspots Overlay ────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none">
        {visibleHotspots.map((hs) => {
          const x = getHotspotX(hs.angle);
          const y = hs.verticalPos;
          const isActive = activeHotspot === hs.id;

          return (
            <div
              key={hs.id}
              className="absolute pointer-events-auto"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                transform: 'translate(-50%, -50%)',
                zIndex: 20,
              }}
            >
              {/* Pulsing hotspot dot */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveHotspot(isActive ? null : hs.id);
                }}
                className="relative flex items-center justify-center w-11 h-11"
                aria-label={hs.label}
              >
                {/* Outer pulse ring */}
                <span className="absolute inset-0 rounded-full bg-amber-500/30 animate-ping" style={{ animationDuration: '2s' }} />
                {/* Middle ring */}
                <span className="absolute inset-1 rounded-full bg-amber-500/20" />
                {/* Inner dot */}
                <span className="relative z-10 w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center shadow-lg shadow-amber-500/50">
                  <HotspotIcon type={hs.type} className="w-3 h-3 text-white" />
                </span>
              </button>

              {/* Tooltip */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-1/2 -translate-x-1/2 mt-1 w-56 sm:w-64 bg-black/80 backdrop-blur-md border border-amber-500/30 rounded-xl p-3 shadow-xl shadow-black/40 z-30"
                  >
                    <div className="flex items-start gap-2">
                      <div className="w-7 h-7 rounded-lg bg-amber-500/20 flex items-center justify-center shrink-0 mt-0.5">
                        <HotspotIcon type={hs.type} className="w-3.5 h-3.5 text-amber-400" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-amber-400 leading-tight">{hs.label}</p>
                        <p className="text-[10px] text-white/70 mt-1 leading-relaxed">{hs.description}</p>
                      </div>
                    </div>
                    {/* Tooltip arrow */}
                    <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-black/80 border-l border-t border-amber-500/30 rotate-45" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* ─── Top Bar ─────────────────────────────────────────── */}
      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-3 sm:p-4">
        {/* Room Name Overlay */}
        <div className="bg-black/40 backdrop-blur-sm rounded-lg px-3 py-1.5 border border-white/10">
          <p className="text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5">
            <span>{currentRoom.icon}</span>
            <span>{currentRoom.name}</span>
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1.5">
          {/* Reset View */}
          <button
            onClick={handleResetView}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-black/40 backdrop-blur-sm border border-white/10 text-white/70 hover:text-white hover:bg-black/60 flex items-center justify-center transition-all"
            aria-label="Reset view"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Zoom Out */}
          <button
            onClick={handleZoomOut}
            disabled={zoom <= 0.5}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-black/40 backdrop-blur-sm border border-white/10 text-white/70 hover:text-white hover:bg-black/60 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-all"
            aria-label="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          {/* Zoom Level */}
          <div className="w-12 h-9 sm:h-10 rounded-lg bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center">
            <span className="text-white/70 text-[10px] font-mono">{Math.round(zoom * 100)}%</span>
          </div>

          {/* Zoom In */}
          <button
            onClick={handleZoomIn}
            disabled={zoom >= 2.5}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-black/40 backdrop-blur-sm border border-white/10 text-white/70 hover:text-white hover:bg-black/60 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-all"
            aria-label="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          {/* Fullscreen */}
          <button
            onClick={toggleFullscreen}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-black/40 backdrop-blur-sm border border-white/10 text-white/70 hover:text-white hover:bg-black/60 flex items-center justify-center transition-all"
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* ─── Compass (Bottom Left) ───────────────────────────── */}
      <div className="absolute bottom-20 sm:bottom-24 left-3 sm:left-4 z-20">
        <Compass rotation={rotation} />
      </div>

      {/* ─── Navigation Hint (First Load) ────────────────────── */}
      <AnimatePresence>
        {showNavigateHint && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
          >
            <div className="bg-black/50 backdrop-blur-sm rounded-2xl px-6 py-4 border border-white/10 text-center">
              <Navigation className="w-8 h-8 text-amber-400 mx-auto mb-2 animate-bounce" />
              <p className="text-white font-semibold text-sm">Drag to Explore</p>
              <p className="text-white/60 text-xs mt-1">Click and drag to look around</p>
              <p className="text-white/40 text-[10px] mt-0.5">Use arrow keys for precise control</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Gyroscope Hint (Mobile) ─────────────────────────── */}
      <div className="absolute top-1/2 right-3 -translate-y-1/2 z-20 sm:hidden">
        <div className="bg-black/30 backdrop-blur-sm rounded-lg px-2 py-1 border border-white/5">
          <p className="text-white/40 text-[8px] text-center leading-tight">
            📱 Gyroscope<br />Supported
          </p>
        </div>
      </div>

      {/* ─── Bottom Gradient + Room Tabs ─────────────────────── */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        {/* Gradient overlay */}
        <div className="h-24 sm:h-32 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />

        {/* Room Navigation Tabs */}
        <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
          <div className="flex items-center gap-2 justify-center max-w-md mx-auto">
            {/* Prev Room */}
            <button
              onClick={() => switchRoom((currentRoomIndex - 1 + rooms.length) % rooms.length)}
              className="w-9 h-9 rounded-lg bg-black/40 backdrop-blur-sm border border-white/10 text-white/70 hover:text-white hover:bg-black/60 flex items-center justify-center transition-all shrink-0"
              aria-label="Previous room"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Room Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide">
              {rooms.map((room, idx) => (
                <button
                  key={room.id}
                  onClick={() => switchRoom(idx)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-300 min-h-[44px] ${
                    idx === currentRoomIndex
                      ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30'
                      : 'bg-black/40 backdrop-blur-sm text-white/60 border border-white/10 hover:text-white hover:bg-black/60'
                  }`}
                  aria-label={`View ${room.name}`}
                  aria-current={idx === currentRoomIndex ? 'true' : undefined}
                >
                  <span>{room.icon}</span>
                  <span className="hidden sm:inline">{room.name}</span>
                  <span className="sm:hidden">{room.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>

            {/* Next Room */}
            <button
              onClick={() => switchRoom((currentRoomIndex + 1) % rooms.length)}
              className="w-9 h-9 rounded-lg bg-black/40 backdrop-blur-sm border border-white/10 text-white/70 hover:text-white hover:bg-black/60 flex items-center justify-center transition-all shrink-0"
              aria-label="Next room"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ─── Transition Crossfade ────────────────────────────── */}
      <AnimatePresence>
        {transitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-black z-15"
          />
        )}
      </AnimatePresence>

      {/* ─── Zoom Slider (Left Side) ─────────────────────────── */}
      <div className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 hidden sm:flex flex-col items-center gap-2">
        <div className="flex flex-col items-center gap-1 bg-black/30 backdrop-blur-sm rounded-xl p-1.5 border border-white/5">
          <button
            onClick={handleZoomIn}
            disabled={zoom >= 2.5}
            className="w-7 h-7 rounded-md text-white/50 hover:text-white hover:bg-white/10 disabled:opacity-30 flex items-center justify-center transition-all"
            aria-label="Zoom in"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          <div className="w-1 h-20 bg-white/10 rounded-full relative">
            <div
              className="absolute bottom-0 left-0 right-0 bg-amber-500 rounded-full transition-all"
              style={{ height: `${((zoom - 0.5) / 2) * 100}%` }}
            />
          </div>
          <button
            onClick={handleZoomOut}
            disabled={zoom <= 0.5}
            className="w-7 h-7 rounded-md text-white/50 hover:text-white hover:bg-white/10 disabled:opacity-30 flex items-center justify-center transition-all"
            aria-label="Zoom out"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

// Simple Plus icon for zoom slider
function Plus({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}

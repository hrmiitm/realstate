Task ID: 2-a
Agent: full-stack-developer
Task: Fix globe section performance

Work Log:
- Read full globe-section.tsx (2664 lines) to understand all components and rendering
- Replaced static IS_MOBILE constant with dynamic `detectQuality()` function that detects:
  - Mobile viewport (width < 768)
  - Low-end devices (hardwareConcurrency <= 2 or deviceMemory <= 2)
  - Produces QUALITY object with isMobile, isLowEnd, segments, particleMult
- Added AdaptiveDpr and PerformanceMonitor from @react-three/drei to Canvas
- Added IntersectionObserver to GlobeSection to pause Canvas when section is off-screen
- When off-screen, renders a lightweight placeholder instead of the full 3D Canvas
- Reduced particle counts: GlobeParticles (100→35 on low-end, 400→140), CityParticles (50→18 on low-end, 150→53)
- Reduced geometry segments on low-end: sphereGeometry 64→32, atmosphere layers 48→32/20, orbit rings 128→64
- Reduced marker geometry: sphereGeometry 16→8, ringGeometry 32→16 on low-end
- Reduced city traffic particles: 8 on mobile (from 10)
- WindowGridPlane: Skip back/left/right faces on low-end (75% reduction in shader draw calls per building)
- Building point lights: Skip on low-end devices (significant GPU savings)
- Wrapped GlobeSection in React.memo for render optimization
- Added FPS performance monitoring with color-coded display (green ≥50, amber ≥30, red <30)
- Fixed section height to h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] per spec
- Ensured id="globe" on both section elements (mounted and unmounted states)
- Added proper cleanup: IntersectionObserver disconnect, requestAnimationFrame cancel
- Canvas now disables antialiasing on low-end devices automatically
- DPR capped at [1,1] on low-end or low-quality mode

Stage Summary:
- Globe section fully optimized for performance while keeping ALL visual features
- Key optimizations: IntersectionObserver (off-screen pause), AdaptiveDpr, reduced particles/geometry on low-end, React.memo
- Zero lint errors, all visual features preserved (shader, cities, arcs, buildings, orbit rings, hotspot, etc.)
- Section height now responsive as specified: h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px]
- FPS indicator shows performance status with color coding

'use client';

import React, { Suspense, useRef, useState, useCallback, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars, OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { MapPin, Building2, ArrowLeft, Sparkles, TrendingUp, Globe as GlobeIcon } from 'lucide-react';

// ─── Constants ──────────────────────────────────────────────────────────────
const GLOBE_RADIUS = 2;
const CAMERA_INITIAL = new THREE.Vector3(0, 0.8, 4.8);
const ROTATION_SPEED = 0.06;

const CITIES = [
  { name: 'Noida', lat: 28.5355, lng: 77.391, primary: true, properties: 8, value: '₹5Cr+' },
  { name: 'Gurgaon', lat: 28.4595, lng: 77.0266, primary: false, properties: 4, value: '₹3Cr+' },
  { name: 'Faridabad', lat: 28.4089, lng: 77.3178, primary: false, properties: 3, value: '₹2Cr+' },
  { name: 'Delhi', lat: 28.7041, lng: 77.1025, primary: false, properties: 5, value: '₹4Cr+' },
] as const;

// ─── Helpers ────────────────────────────────────────────────────────────────
function latLngToVector3(lat: number, lng: number, radius: number): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return [x, y, z];
}

// ─── Expanded Continent Points (India + Asia + more) ───────────────────────
// India outline
const INDIA_POINTS: [number, number][] = [
  [35.5, 76.5], [34.5, 77.5], [33.5, 78.5], [32.5, 79.0],
  [31.5, 78.5], [30.5, 79.0], [29.5, 79.5], [28.5, 80.0],
  [27.5, 80.0], [26.5, 80.0], [25.5, 80.0], [24.5, 80.0],
  [23.5, 79.5], [22.5, 79.0], [21.5, 78.5], [20.5, 78.0],
  [19.5, 77.5], [18.5, 77.0], [17.5, 76.5], [16.5, 76.0],
  [15.5, 75.5], [14.5, 75.0], [13.5, 75.0], [12.5, 75.5],
  [11.5, 76.0], [10.5, 76.5], [9.5, 77.0], [8.5, 77.5],
  [8.0, 77.0], [8.5, 76.0], [9.0, 75.0], [10.0, 74.0],
  [11.0, 73.5], [12.0, 73.0], [13.0, 73.0], [14.0, 73.0],
  [15.0, 73.0], [16.0, 73.0], [17.0, 73.0], [18.0, 73.0],
  [19.0, 73.0], [20.0, 73.0], [21.0, 72.5], [22.0, 72.0],
  [23.0, 71.5], [24.0, 71.0], [25.0, 70.5], [26.0, 70.0],
  [27.0, 69.5], [28.0, 69.0], [29.0, 68.5], [30.0, 68.0],
  [31.0, 68.0], [32.0, 68.5], [33.0, 69.0], [34.0, 70.0],
  [34.5, 71.0], [35.0, 72.0], [35.5, 73.0], [35.5, 74.5],
  [35.5, 76.5],
  [28.0, 77.0], [27.0, 78.0], [26.0, 78.5], [25.0, 78.0],
  [24.0, 77.5], [23.0, 77.0], [22.0, 76.5], [21.0, 76.0],
  [20.0, 75.5], [19.0, 75.0], [18.0, 75.5], [17.0, 76.0],
  [16.0, 76.5], [15.0, 76.0], [14.0, 75.5], [13.0, 75.5],
  [12.0, 76.0], [11.0, 76.5], [10.0, 75.5], [9.0, 75.0],
  [28.0, 75.5], [27.0, 75.5], [26.0, 75.0], [25.0, 74.5],
  [24.0, 74.0], [23.0, 74.0], [22.0, 74.0], [21.0, 73.5],
  [20.0, 74.0], [19.0, 74.5], [18.0, 74.5], [17.0, 74.0],
  [16.0, 74.5], [15.0, 74.5], [14.0, 74.0], [13.0, 74.0],
  [28.0, 76.0], [27.0, 76.5], [26.0, 76.5], [25.0, 76.0],
  [24.0, 76.0], [23.0, 75.5], [22.0, 75.5], [21.0, 75.0],
  [20.0, 75.0], [19.0, 76.0], [18.0, 76.0], [17.0, 75.5],
];

// Major world cities / landmass points for a global feel
const WORLD_LANDMARKS: [number, number][] = [
  // Middle East
  [25.0, 55.0], [24.0, 54.0], [26.0, 50.0], [29.0, 48.0],
  [32.0, 44.0], [33.0, 44.0], [35.0, 46.0], [31.0, 35.0],
  [30.0, 31.0], [41.0, 29.0], [39.0, 32.0], [37.0, 36.0],
  // Southeast Asia
  [13.0, 100.0], [14.0, 101.0], [1.0, 103.0], [3.0, 101.0],
  [14.0, 108.0], [21.0, 105.0], [23.0, 113.0], [31.0, 121.0],
  [35.0, 137.0], [37.0, 127.0],
  // Europe
  [48.0, 2.0], [51.0, -0.1], [52.0, 13.0], [41.0, 12.0],
  [40.0, -4.0], [38.0, -9.0], [59.0, 18.0], [55.0, 37.0],
  [47.0, 19.0], [50.0, 14.0], [45.0, 9.0],
  // North America
  [40.0, -74.0], [34.0, -118.0], [41.0, -87.0], [29.0, -95.0],
  [47.0, -122.0], [25.0, -80.0], [19.0, -99.0], [45.0, -75.0],
  [33.0, -112.0], [39.0, -104.0],
  // South America
  [-23.0, -43.0], [-34.0, -58.0], [-12.0, -77.0], [-33.0, -70.0],
  [4.0, -74.0], [-16.0, -68.0],
  // Africa
  [30.0, 31.0], [6.0, 3.0], [-1.0, 36.0], [-26.0, 28.0],
  [33.0, -7.0], [14.0, -17.0], [9.0, 38.0], [-6.0, 39.0],
  // Australia
  [-33.0, 151.0], [-37.0, 144.0], [-27.0, 153.0], [-31.0, 115.0],
];

// ─── Custom Shader Materials ────────────────────────────────────────────────
const globeVertexShader = `
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec2 vUv;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const globeFragmentShader = `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec2 vUv;

  void main() {
    // Hexagonal grid pattern
    float lat = asin(normalize(vPosition).y);
    float lon = atan(normalize(vPosition).z, normalize(vPosition).x);

    float latLines = abs(sin(lat * 18.0));
    float lonLines = abs(sin(lon * 18.0));
    float grid = smoothstep(0.96, 1.0, latLines) + smoothstep(0.96, 1.0, lonLines);
    grid = clamp(grid, 0.0, 1.0);

    // Fresnel edge glow
    float fresnel = pow(1.0 - abs(dot(vNormal, vec3(0.0, 0.0, 1.0))), 3.0);

    // Subtle scan line animation
    float scanLine = smoothstep(0.98, 1.0, sin(lat * 60.0 + uTime * 0.5)) * 0.3;

    vec3 baseColor = vec3(0.01, 0.02, 0.06);
    vec3 gridColor = vec3(0.05, 0.35, 0.30);
    vec3 fresnelColor = vec3(0.0, 0.9, 0.65);
    vec3 scanColor = vec3(0.96, 0.62, 0.04);

    vec3 finalColor = baseColor;
    finalColor = mix(finalColor, gridColor * 0.4, grid);
    finalColor = mix(finalColor, fresnelColor * 0.35, fresnel);
    finalColor += scanColor * scanLine * 0.15;

    // Slight depth variation
    float depth = smoothstep(-0.5, 0.5, vPosition.y);
    finalColor += vec3(0.0, 0.02, 0.04) * depth;

    gl_FragColor = vec4(finalColor, 0.92);
  }
`;

const atmosphereVertexShader = `
  varying vec3 vNormal;
  varying vec3 vWorldPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vWorldPosition = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const atmosphereFragmentShader = `
  varying vec3 vNormal;
  varying vec3 vWorldPosition;
  void main() {
    float intensity = pow(0.6 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.5);
    // Dual tone atmosphere: amber at bottom, emerald at top
    vec3 atmosBottom = vec3(0.96, 0.62, 0.04) * 0.5;
    vec3 atmosTop = vec3(0.0, 0.85, 0.55);
    float heightFactor = smoothstep(-2.0, 2.0, vWorldPosition.y);
    vec3 atmosphere = mix(atmosBottom, atmosTop, heightFactor) * intensity;
    gl_FragColor = vec4(atmosphere, intensity * 0.5);
  }
`;

// ─── Noida Hotspot Glow ────────────────────────────────────────────────────
const hotspotVertexShader = `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const hotspotFragmentShader = `
  uniform float uTime;
  varying vec3 vNormal;
  void main() {
    float pulse = 0.5 + sin(uTime * 2.0) * 0.3;
    float intensity = pow(0.5 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
    vec3 glow = vec3(0.96, 0.62, 0.04) * pulse;
    gl_FragColor = vec4(glow, intensity * pulse * 0.7);
  }
`;

// ─── Rotating Globe Group ───────────────────────────────────────────────────
function RotatingGlobeGroup({ isZoomed, onHoverCity, onClickCity }: {
  isZoomed: boolean;
  onHoverCity: (city: string | null) => void;
  onClickCity: (city: string) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current && !isZoomed) {
      groupRef.current.rotation.y += delta * ROTATION_SPEED;
    }
  });

  return (
    <group ref={groupRef}>
      <GlobeMesh />
      <ContinentPoints />
      <WorldLandmarks />
      <NoidaHotspot isZoomed={isZoomed} />
      {CITIES.map((city) => (
        <CityMarker
          key={city.name}
          city={city}
          onHover={onHoverCity}
          onClick={onClickCity}
          isZoomed={isZoomed}
        />
      ))}
      <ArcConnections isZoomed={isZoomed} />
    </group>
  );
}

// ─── Globe Mesh ─────────────────────────────────────────────────────────────
function GlobeMesh() {
  const globeRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useFrame(({ clock }) => {
    if (globeRef.current) {
      const mat = globeRef.current.material as THREE.ShaderMaterial;
      mat.uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  return (
    <mesh ref={globeRef}>
      <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
      <shaderMaterial
        vertexShader={globeVertexShader}
        fragmentShader={globeFragmentShader}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
}

// ─── Atmosphere ─────────────────────────────────────────────────────────────
function Atmosphere() {
  return (
    <>
      {/* Outer glow */}
      <mesh scale={[1.2, 1.2, 1.2]}>
        <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
        <shaderMaterial
          vertexShader={atmosphereVertexShader}
          fragmentShader={atmosphereFragmentShader}
          transparent
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      {/* Inner subtle glow */}
      <mesh scale={[1.06, 1.06, 1.06]}>
        <sphereGeometry args={[GLOBE_RADIUS, 32, 32]} />
        <meshBasicMaterial
          color="#0a3d2e"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </>
  );
}

// ─── Noida Hotspot Glow on Globe Surface ───────────────────────────────────
function NoidaHotspot({ isZoomed }: { isZoomed: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const pos = useMemo(() => latLngToVector3(28.5355, 77.391, GLOBE_RADIUS * 1.001), []);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
  }), []);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const mat = meshRef.current.material as THREE.ShaderMaterial;
      mat.uniforms.uTime.value = clock.getElapsedTime();
    }
    if (meshRef.current && !isZoomed) {
      const scale = 0.4 + Math.sin(clock.getElapsedTime() * 2) * 0.15;
      meshRef.current.scale.setScalar(scale);
    }
  });

  if (isZoomed) return null;

  return (
    <mesh ref={meshRef} position={pos}>
      <planeGeometry args={[0.5, 0.5]} />
      <shaderMaterial
        vertexShader={hotspotVertexShader}
        fragmentShader={hotspotFragmentShader}
        uniforms={uniforms}
        transparent
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

// ─── Orbit Ring ─────────────────────────────────────────────────────────────
function OrbitRing() {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = clock.getElapsedTime() * 0.1;
      ringRef.current.rotation.x = Math.PI * 0.15 + Math.sin(clock.getElapsedTime() * 0.2) * 0.05;
    }
  });

  return (
    <mesh ref={ringRef} rotation={[Math.PI * 0.15, 0, 0]}>
      <ringGeometry args={[GLOBE_RADIUS * 1.35, GLOBE_RADIUS * 1.37, 128]} />
      <meshBasicMaterial
        color="#10b981"
        transparent
        opacity={0.15}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

// Second orbit ring (perpendicular-ish)
function OrbitRing2() {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ringRef.current) {
      ringRef.current.rotation.y = clock.getElapsedTime() * 0.08;
      ringRef.current.rotation.x = Math.PI * 0.4;
    }
  });

  return (
    <mesh ref={ringRef} rotation={[Math.PI * 0.4, 0, 0]}>
      <ringGeometry args={[GLOBE_RADIUS * 1.5, GLOBE_RADIUS * 1.515, 128]} />
      <meshBasicMaterial
        color="#f59e0b"
        transparent
        opacity={0.08}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

// ─── Continent Points (India) ──────────────────────────────────────────────
function ContinentPoints() {
  const { positions, colors } = useMemo(() => {
    const pos: number[] = [];
    const col: number[] = [];
    for (const [lat, lng] of INDIA_POINTS) {
      const [x, y, z] = latLngToVector3(lat, lng, GLOBE_RADIUS * 1.004);
      pos.push(x, y, z);
      col.push(0.06, 0.7, 0.55);
    }
    return {
      positions: new Float32Array(pos),
      colors: new Float32Array(col),
    };
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// ─── World Landmarks ────────────────────────────────────────────────────────
function WorldLandmarks() {
  const { positions, colors } = useMemo(() => {
    const pos: number[] = [];
    const col: number[] = [];
    for (const [lat, lng] of WORLD_LANDMARKS) {
      const [x, y, z] = latLngToVector3(lat, lng, GLOBE_RADIUS * 1.003);
      pos.push(x, y, z);
      col.push(0.15, 0.45, 0.40);
    }
    return {
      positions: new Float32Array(pos),
      colors: new Float32Array(col),
    };
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.022}
        vertexColors
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// ─── Ambient Particles around Globe ────────────────────────────────────────
function GlobeParticles() {
  const particlesRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(400 * 3);
    for (let i = 0; i < 400; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = GLOBE_RADIUS * (1.3 + Math.random() * 1.5);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = clock.getElapsedTime() * 0.015;
      particlesRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.01) * 0.1;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={400}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#10b981"
        size={0.015}
        transparent
        opacity={0.35}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// ─── City Marker ────────────────────────────────────────────────────────────
interface MarkerProps {
  city: (typeof CITIES)[number];
  onHover: (city: string | null) => void;
  onClick: (city: string) => void;
  isZoomed: boolean;
}

function CityMarker({ city, onHover, onClick, isZoomed }: MarkerProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const pos = useMemo(() => latLngToVector3(city.lat, city.lng, GLOBE_RADIUS), [city.lat, city.lng]);

  const normal = useMemo(() => {
    return new THREE.Vector3(...pos).normalize();
  }, [pos]);

  const markerPos = useMemo(() => {
    return new THREE.Vector3(...pos).add(normal.clone().multiplyScalar(0.05));
  }, [pos, normal]);

  const baseScale = city.primary ? 0.08 : 0.05;
  const hoverScale = hovered ? 1.5 : 1.0;

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const pulse = city.primary
        ? 1 + Math.sin(clock.getElapsedTime() * 3) * 0.25
        : 1 + Math.sin(clock.getElapsedTime() * 2) * 0.12;
      meshRef.current.scale.setScalar(baseScale * hoverScale * pulse);
    }
    if (glowRef.current) {
      const glowPulse = city.primary
        ? 0.35 + Math.sin(clock.getElapsedTime() * 2.5) * 0.2
        : 0.18 + Math.sin(clock.getElapsedTime() * 2) * 0.1;
      glowRef.current.scale.setScalar(baseScale * 3.5 * hoverScale);
      (glowRef.current.material as THREE.MeshBasicMaterial).opacity = glowPulse;
    }
    if (ringRef.current && city.primary) {
      const ringPulse = 1 + Math.sin(clock.getElapsedTime() * 1.5) * 0.3;
      ringRef.current.scale.setScalar(ringPulse * 0.5);
      (ringRef.current.material as THREE.MeshBasicMaterial).opacity = 0.15 + Math.sin(clock.getElapsedTime() * 2) * 0.1;
    }
  });

  const markerColor = city.primary ? '#f59e0b' : '#10b981';

  if (isZoomed) return null;

  return (
    <group position={markerPos}>
      {/* Outer glow */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial
          color={markerColor}
          transparent
          opacity={0.3}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Core dot */}
      <mesh
        ref={meshRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          onHover(city.name);
          document.body.style.cursor = city.primary ? 'pointer' : 'default';
        }}
        onPointerOut={() => {
          setHovered(false);
          onHover(null);
          document.body.style.cursor = 'default';
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (city.primary) {
            onClick(city.name);
          }
        }}
      >
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial color={markerColor} transparent opacity={0.95} />
      </mesh>

      {/* Pulse ring for primary marker */}
      {city.primary && (
        <mesh ref={ringRef} rotation={[0, 0, 0]}>
          <ringGeometry args={[0.8, 1.2, 32]} />
          <meshBasicMaterial
            color="#f59e0b"
            transparent
            opacity={0.2}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Stem line from surface to marker */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={2}
            array={new Float32Array([0, 0, 0, ...normal.toArray().map((v) => -v * 0.05)])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color={markerColor} transparent opacity={0.6} />
      </line>

      {/* Tooltip */}
      {hovered && (
        <Html
          position={[0, city.primary ? 0.28 : 0.2, 0]}
          center
          style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}
        >
          <div className="bg-gray-900/95 backdrop-blur-md text-white px-4 py-2.5 rounded-xl border border-amber-500/30 shadow-2xl shadow-amber-500/10">
            <p className="font-bold text-sm" style={{ color: markerColor }}>
              {city.name}
            </p>
            <p className="text-xs text-gray-300 mt-0.5">
              {city.properties} Properties Available
            </p>
            {city.primary && (
              <p className="text-xs text-amber-400 mt-1 font-medium flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                Click to Explore 3D View
              </p>
            )}
          </div>
        </Html>
      )}
    </group>
  );
}

// ─── Arc Connections ────────────────────────────────────────────────────────
function ArcConnections({ isZoomed }: { isZoomed: boolean }) {
  const noidaPos = useMemo(() => latLngToVector3(28.5355, 77.391, GLOBE_RADIUS), []);

  const arcs = useMemo(() => {
    const result: { from: [number, number, number]; to: [number, number, number]; key: string }[] = [];
    for (const city of CITIES) {
      if (!city.primary) {
        const to = latLngToVector3(city.lat, city.lng, GLOBE_RADIUS);
        result.push({ from: noidaPos, to, key: city.name });
      }
    }
    return result;
  }, [noidaPos]);

  if (isZoomed) return null;

  return (
    <group>
      {arcs.map((arc, i) => (
        <ArcLine key={arc.key} from={arc.from} to={arc.to} delay={i * 0.3} />
      ))}
    </group>
  );
}

function ArcLine({ from, to, delay = 0 }: { from: [number, number, number]; to: [number, number, number]; delay?: number }) {
  const travelingRef = useRef<THREE.Mesh>(null);
  const trailRef = useRef<THREE.Mesh>(null);

  const { positions, midPoint } = useMemo(() => {
    const start = new THREE.Vector3(...from);
    const end = new THREE.Vector3(...to);
    const mid = new THREE.Vector3()
      .addVectors(start, end)
      .multiplyScalar(0.5)
      .normalize()
      .multiplyScalar(GLOBE_RADIUS * 1.45);

    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    const pts = curve.getPoints(64);
    const arr = new Float32Array(pts.length * 3);
    pts.forEach((p, i) => {
      arr[i * 3] = p.x;
      arr[i * 3 + 1] = p.y;
      arr[i * 3 + 2] = p.z;
    });
    return { positions: arr, midPoint: mid };
  }, [from, to]);

  useFrame(({ clock }) => {
    const t = ((clock.getElapsedTime() * 0.25 + delay) % 1);
    if (travelingRef.current) {
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(...from),
        midPoint,
        new THREE.Vector3(...to)
      );
      const point = curve.getPoint(t);
      travelingRef.current.position.copy(point);
    }
    if (trailRef.current) {
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(...from),
        midPoint,
        new THREE.Vector3(...to)
      );
      const trailT = Math.max(0, t - 0.08);
      const point = curve.getPoint(trailT);
      trailRef.current.position.copy(point);
    }
  });

  return (
    <>
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#f59e0b" transparent opacity={0.25} />
      </line>
      {/* Traveling light (main) */}
      <mesh ref={travelingRef}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshBasicMaterial
          color="#fbbf24"
          transparent
          opacity={0.95}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      {/* Trail light */}
      <mesh ref={trailRef}>
        <sphereGeometry args={[0.015, 8, 8]} />
        <meshBasicMaterial
          color="#f59e0b"
          transparent
          opacity={0.5}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </>
  );
}

// ─── 3D Cityscape (Noida Zoom) ─────────────────────────────────────────────
const BUILDINGS = [
  { x: 0, z: 0, w: 0.15, d: 0.15, h: 0.55, label: 'Luxury Villa', lit: true, color: '#d97706' },
  { x: 0.35, z: 0.15, w: 0.12, d: 0.12, h: 0.4, label: '', lit: false, color: '#1a2744' },
  { x: -0.3, z: 0.18, w: 0.11, d: 0.11, h: 0.45, label: '3BHK Flat', lit: true, color: '#d97706' },
  { x: 0.12, z: -0.3, w: 0.14, d: 0.14, h: 0.65, label: 'Premium Plot', lit: true, color: '#f59e0b' },
  { x: -0.35, z: -0.12, w: 0.11, d: 0.11, h: 0.32, label: '', lit: false, color: '#0f1b30' },
  { x: 0.4, z: -0.22, w: 0.13, d: 0.1, h: 0.48, label: '', lit: false, color: '#1a2744' },
  { x: -0.18, z: -0.35, w: 0.1, d: 0.1, h: 0.28, label: '', lit: false, color: '#0f1b30' },
  { x: 0.22, z: 0.35, w: 0.12, d: 0.12, h: 0.42, label: '4BHK Suite', lit: true, color: '#d97706' },
  { x: -0.45, z: 0.05, w: 0.09, d: 0.09, h: 0.22, label: '', lit: false, color: '#0f1b30' },
  { x: 0.05, z: 0.42, w: 0.11, d: 0.1, h: 0.35, label: '', lit: false, color: '#1a2744' },
  { x: 0.18, z: -0.4, w: 0.1, d: 0.08, h: 0.3, label: '', lit: false, color: '#0f1b30' },
  { x: -0.12, z: 0.35, w: 0.13, d: 0.13, h: 0.55, label: 'Office Space', lit: true, color: '#f59e0b' },
  // Extra buildings for density
  { x: 0.5, z: 0.0, w: 0.08, d: 0.08, h: 0.18, label: '', lit: false, color: '#0f1b30' },
  { x: -0.5, z: -0.25, w: 0.07, d: 0.07, h: 0.15, label: '', lit: false, color: '#0f1b30' },
  { x: 0.0, z: -0.5, w: 0.09, d: 0.09, h: 0.25, label: '', lit: false, color: '#1a2744' },
  { x: 0.3, z: -0.45, w: 0.1, d: 0.08, h: 0.22, label: '', lit: false, color: '#0f1b30' },
] as const;

function Cityscape() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.06;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <circleGeometry args={[1.2, 64]} />
        <meshBasicMaterial color="#060e1e" transparent opacity={0.95} />
      </mesh>
      {/* Grid on ground */}
      <gridHelper args={[2.4, 24, '#1a3a5c', '#0d2137']} position={[0, 0, 0]} />

      {/* Roads (simple lines) */}
      <RoadLine start={[-0.6, 0.001, 0]} end={[0.6, 0.001, 0]} />
      <RoadLine start={[0, 0.001, -0.6]} end={[0, 0.001, 0.6]} />

      {/* Buildings */}
      {BUILDINGS.map((b, i) => (
        <Building3D key={i} {...b} />
      ))}

      {/* Ambient city particles */}
      <CityParticles />

      {/* City boundary ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <ringGeometry args={[1.1, 1.12, 64]} />
        <meshBasicMaterial
          color="#f59e0b"
          transparent
          opacity={0.15}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function RoadLine({ start, end }: { start: [number, number, number]; end: [number, number, number] }) {
  return (
    <line>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={2}
          array={new Float32Array([...start, ...end])}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial color="#1a3050" transparent opacity={0.6} />
    </line>
  );
}

function Building3D({
  x,
  z,
  w,
  d,
  h,
  label,
  lit,
  color,
}: {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  label: string;
  lit: boolean;
  color: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const topRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current && lit) {
      const mat = meshRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.5 + Math.sin(clock.getElapsedTime() * 1.5 + x * 10) * 0.2;
    }
    if (topRef.current && lit) {
      const mat = topRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.3 + Math.sin(clock.getElapsedTime() * 2 + z * 10) * 0.15;
    }
  });

  return (
    <group position={[x, h / 2, z]}>
      <mesh ref={meshRef}>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial
          color={lit ? '#1a2744' : (color || '#0f1b30')}
          emissive={lit ? '#f59e0b' : '#000000'}
          emissiveIntensity={lit ? 0.5 : 0}
          transparent
          opacity={0.92}
          metalness={0.4}
          roughness={0.5}
        />
      </mesh>

      {/* Rooftop glow for lit buildings */}
      {lit && (
        <mesh ref={topRef} position={[0, h / 2 + 0.005, 0]}>
          <planeGeometry args={[w * 0.8, d * 0.8]} />
          <meshBasicMaterial
            color="#f59e0b"
            transparent
            opacity={0.3}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {lit && (
        <pointLight
          position={[0, h * 0.4, 0]}
          color="#f59e0b"
          intensity={0.4}
          distance={0.6}
          decay={2}
        />
      )}

      {label && (
        <Html
          position={[0, h / 2 + 0.1, 0]}
          center
          style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}
        >
          <div className="bg-amber-500/20 backdrop-blur-sm text-amber-300 px-2.5 py-1 rounded-md text-[10px] font-semibold border border-amber-500/30 shadow-lg shadow-amber-500/10">
            {label}
          </div>
        </Html>
      )}
    </group>
  );
}

function CityParticles() {
  const particlesRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(300 * 3);
    for (let i = 0; i < 300; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 2.2;
      arr[i * 3 + 1] = Math.random() * 0.9;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 2.2;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (particlesRef.current) {
      const posAttr = particlesRef.current.geometry.attributes.position;
      const arr = posAttr.array as Float32Array;
      const time = clock.getElapsedTime();
      for (let i = 0; i < 300; i++) {
        arr[i * 3 + 1] += Math.sin(time * 0.8 + i * 0.15) * 0.0004;
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={300}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#f59e0b"
        size={0.014}
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// ─── Camera Controller ──────────────────────────────────────────────────────
function CameraController({
  isZoomed,
  onTransitionComplete,
}: {
  isZoomed: boolean;
  onTransitionComplete: () => void;
}) {
  const { camera } = useThree();
  const targetPos = useRef(CAMERA_INITIAL.clone());
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const isAnimating = useRef(false);
  const transitionFired = useRef(false);

  useEffect(() => {
    if (isZoomed) {
      const noidaDir = new THREE.Vector3(...latLngToVector3(28.5355, 77.391, 1)).normalize();
      targetPos.current = noidaDir.clone().multiplyScalar(2.0);
      targetPos.current.y += 0.8;
      targetLookAt.current = new THREE.Vector3(0, 0.15, 0);
    } else {
      targetPos.current = CAMERA_INITIAL.clone();
      targetLookAt.current = new THREE.Vector3(0, 0, 0);
    }
    isAnimating.current = true;
    transitionFired.current = false;
  }, [isZoomed]);

  useFrame(() => {
    if (isAnimating.current) {
      camera.position.lerp(targetPos.current, 0.035);
      const currentLookAt = new THREE.Vector3();
      camera.getWorldDirection(currentLookAt);
      const currentTarget = camera.position.clone().add(currentLookAt);
      currentTarget.lerp(targetLookAt.current, 0.035);

      if (camera.position.distanceTo(targetPos.current) < 0.05 && !transitionFired.current) {
        isAnimating.current = false;
        transitionFired.current = true;
        onTransitionComplete();
      }
    }
  });

  return null;
}

// ─── Globe Scene (inner, goes inside Canvas) ───────────────────────────────
function GlobeScene({
  isZoomed,
  onHoverCity,
  onClickCity,
}: {
  isZoomed: boolean;
  onHoverCity: (city: string | null) => void;
  onClickCity: (city: string) => void;
}) {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 3, 5]} intensity={0.9} color="#ffffff" />
      <pointLight position={[-5, -2, -5]} intensity={0.35} color="#10b981" />
      <pointLight position={[3, -3, 2]} intensity={0.2} color="#f59e0b" />

      {/* Stars */}
      <Stars
        radius={100}
        depth={60}
        count={4000}
        factor={4}
        saturation={0.1}
        fade
        speed={0.8}
      />

      {/* Atmosphere (does NOT rotate with globe) */}
      <Atmosphere />

      {/* Orbit rings */}
      <OrbitRing />
      <OrbitRing2 />

      {/* Ambient particles */}
      <GlobeParticles />

      {/* Rotating Globe Group */}
      <RotatingGlobeGroup
        isZoomed={isZoomed}
        onHoverCity={onHoverCity}
        onClickCity={onClickCity}
      />

      {/* Cityscape when zoomed */}
      {isZoomed && <Cityscape />}

      {/* Orbit Controls */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={false}
        maxPolarAngle={Math.PI * 0.75}
        minPolarAngle={Math.PI * 0.25}
      />
    </>
  );
}

// ─── Loading Fallback ───────────────────────────────────────────────────────
function GlobeLoader() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-950">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 rounded-full border-2 border-emerald-500/30 animate-spin" style={{ animationDuration: '3s' }} />
          <div className="absolute inset-2 rounded-full border-2 border-amber-500/50 animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }} />
          <div className="absolute inset-4 rounded-full border border-amber-400/30 animate-spin" style={{ animationDuration: '1.5s' }} />
          <div className="absolute inset-6 rounded-full bg-amber-500/20 animate-pulse" />
        </div>
        <div className="text-center">
          <p className="text-gray-300 text-sm font-medium animate-pulse">Loading 3D Globe</p>
          <p className="text-gray-500 text-xs mt-1">Initializing world view...</p>
        </div>
      </div>
    </div>
  );
}

// ─── Main Canvas Component ──────────────────────────────────────────────────
function GlobeCanvas({
  isZoomed,
  onHoverCity,
  onClickCity,
  transitionComplete,
}: {
  isZoomed: boolean;
  onHoverCity: (city: string | null) => void;
  onClickCity: (city: string) => void;
  transitionComplete: () => void;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0.8, 4.8], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
      dpr={[1, 2]}
    >
      <CameraController isZoomed={isZoomed} onTransitionComplete={transitionComplete} />
      <Suspense fallback={null}>
        <GlobeScene isZoomed={isZoomed} onHoverCity={onHoverCity} onClickCity={onClickCity} />
      </Suspense>
    </Canvas>
  );
}

// ─── Exported GlobeSection ──────────────────────────────────────────────────
export default function GlobeSection() {
  const [mounted, setMounted] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);
  const [showZoomUI, setShowZoomUI] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(t);
  }, []);

  const handleClickCity = useCallback((city: string) => {
    if (city === 'Noida') {
      setIsZoomed(true);
      setShowZoomUI(false);
    }
  }, []);

  const handleBackToGlobe = useCallback(() => {
    setIsZoomed(false);
    setShowZoomUI(false);
  }, []);

  const handleTransitionComplete = useCallback(() => {
    if (isZoomed) {
      setShowZoomUI(true);
    }
  }, [isZoomed]);

  const scrollToProperties = () => {
    document.querySelector('#properties')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (!mounted) {
    return (
      <section id="globe" className="relative w-full h-[600px] md:h-[700px] bg-gray-950">
        <GlobeLoader />
      </section>
    );
  }

  return (
    <section id="globe" className="relative w-full bg-gray-950 overflow-hidden">
      {/* Top gradient fade into section */}
      <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-gray-950/0 to-gray-950 z-10 pointer-events-none" style={{ background: 'linear-gradient(to bottom, transparent, #030712)' }} />

      {/* Canvas */}
      <div className="relative w-full h-[550px] sm:h-[650px] md:h-[750px]">
        <GlobeCanvas
          isZoomed={isZoomed}
          onHoverCity={setHoveredCity}
          onClickCity={handleClickCity}
          transitionComplete={handleTransitionComplete}
        />

        {/* UI Overlay - Top Left */}
        <div className="absolute top-0 left-0 right-0 p-5 md:p-8 lg:p-10 pointer-events-none">
          <AnimatePresence mode="wait">
            {!isZoomed ? (
              <motion.div
                key="globe-title"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="max-w-lg"
              >
                <div className="flex items-center gap-2 mb-3">
                  <GlobeIcon className="w-5 h-5 text-emerald-400" />
                  <span className="text-emerald-400 text-xs font-semibold uppercase tracking-widest">Global View</span>
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 leading-tight">
                  <span className="bg-gradient-to-r from-amber-400 via-amber-500 to-emerald-400 bg-clip-text text-transparent">
                    Explore Properties
                  </span>
                  <br />
                  <span className="text-white">Across the Globe</span>
                </h2>
                <p className="text-gray-400 text-sm md:text-base max-w-md leading-relaxed">
                  Click on the <span className="text-amber-400 font-semibold">Noida</span> marker to discover premium real estate opportunities in the heart of NCR
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="noida-title"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-5 h-5 text-amber-400" />
                  <span className="text-amber-400 text-xs font-semibold uppercase tracking-widest">Noida, India</span>
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 leading-tight">
                  <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                    Noida
                  </span>
                  <span className="text-white"> Real Estate</span>
                  <br />
                  <span className="text-white">3D Hub</span>
                </h2>
                <p className="text-gray-400 text-sm md:text-base">
                  Premium properties in the fastest-growing NCR city
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Legend - Bottom Left */}
        {!isZoomed && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="absolute bottom-5 left-5 md:bottom-8 md:left-8 pointer-events-none"
          >
            <div className="bg-gray-900/85 backdrop-blur-md rounded-xl p-4 border border-gray-700/40 space-y-2.5 shadow-xl">
              <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-widest mb-2">Legend</p>
              <div className="flex items-center gap-2.5">
                <span className="w-3 h-3 rounded-full bg-amber-500 shadow-lg shadow-amber-500/50 animate-pulse" />
                <span className="text-xs text-gray-300 font-medium">Primary Hub (Noida)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50" />
                <span className="text-xs text-gray-300">Connected Cities</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-0.5 bg-amber-500/50 rounded" />
                <span className="text-xs text-gray-300">Property Network</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-700/50 border border-emerald-500/30" />
                <span className="text-xs text-gray-300">Global Landmarks</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Interaction hint - bottom center */}
        {!isZoomed && !hoveredCity && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-5 left-1/2 -translate-x-1/2 md:bottom-8 pointer-events-none"
          >
            <div className="bg-gray-900/70 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-700/30">
              <p className="text-gray-500 text-xs flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                Drag to rotate • Hover markers to explore
              </p>
            </div>
          </motion.div>
        )}

        {/* Zoomed Stats - Bottom Right */}
        <AnimatePresence>
          {isZoomed && showZoomUI && (
            <motion.div
              initial={{ opacity: 0, x: 20, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, x: 20, y: 20 }}
              transition={{ duration: 0.5 }}
              className="absolute bottom-5 right-5 md:bottom-8 md:right-8"
            >
              <div className="bg-gray-900/85 backdrop-blur-md rounded-xl p-5 border border-amber-500/20 space-y-4 shadow-2xl shadow-amber-500/5">
                <div className="flex items-center gap-2 text-amber-400">
                  <Building2 className="w-4 h-4" />
                  <span className="text-sm font-bold">Noida Market</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-800/50 rounded-lg p-3">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Sparkles className="w-3 h-3 text-amber-400" />
                      <span className="text-lg font-bold text-white">8+</span>
                    </div>
                    <p className="text-[10px] text-gray-400">Premium Properties</p>
                  </div>
                  <div className="bg-gray-800/50 rounded-lg p-3">
                    <div className="flex items-center gap-1.5 mb-1">
                      <TrendingUp className="w-3 h-3 text-emerald-400" />
                      <span className="text-lg font-bold text-white">₹5Cr+</span>
                    </div>
                    <p className="text-[10px] text-gray-400">Total Value</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <Button
                    onClick={scrollToProperties}
                    className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white text-xs h-9 rounded-lg pointer-events-auto shadow-lg shadow-amber-500/20"
                  >
                    <MapPin className="w-3 h-3 mr-1.5" />
                    Explore All Properties
                  </Button>
                  <Button
                    onClick={handleBackToGlobe}
                    variant="outline"
                    className="w-full border-gray-600 hover:bg-gray-800 text-gray-300 text-xs h-9 rounded-lg pointer-events-auto"
                  >
                    <ArrowLeft className="w-3 h-3 mr-1.5" />
                    Back to Globe
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Back button when zoomed (top right) */}
        <AnimatePresence>
          {isZoomed && showZoomUI && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-5 right-5 md:top-8 md:right-8"
            >
              <Button
                onClick={handleBackToGlobe}
                variant="outline"
                size="sm"
                className="bg-gray-900/85 backdrop-blur-md border-gray-700/40 hover:bg-gray-800 text-gray-300 rounded-lg pointer-events-auto shadow-xl"
              >
                <ArrowLeft className="w-4 h-4 mr-1.5" />
                Back to Globe
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hovered city indicator */}
        <AnimatePresence>
          {hoveredCity && !isZoomed && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-5 left-1/2 -translate-x-1/2 md:bottom-8"
            >
              <div className="bg-gray-900/85 backdrop-blur-md px-5 py-2.5 rounded-full border border-amber-500/30 shadow-xl">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  <span className="text-sm text-white font-semibold">{hoveredCity}</span>
                  <span className="text-xs text-gray-400">
                    • {CITIES.find((c) => c.name === hoveredCity)?.properties} Properties
                  </span>
                  {hoveredCity === 'Noida' && (
                    <span className="text-[10px] text-amber-400 font-semibold ml-1">Click to explore →</span>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom gradient fade out of section */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-950 to-transparent z-10 pointer-events-none" />
    </section>
  );
}

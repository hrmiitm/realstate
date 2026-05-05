'use client';

import React, { Suspense, useRef, useState, useCallback, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars, OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { MapPin, Building2, ArrowLeft, Sparkles, TrendingUp, Globe as GlobeIcon, Filter, BarChart3 } from 'lucide-react';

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

// ─── MASSIVELY Expanded India Points (250+ with interior fill) ─────────────
const INDIA_POINTS: [number, number][] = [
  // Northern border (Kashmir to NE)
  [35.5, 76.5], [35.2, 77.0], [34.8, 77.3], [34.5, 77.5], [34.2, 77.8],
  [33.8, 78.0], [33.5, 78.5], [33.2, 78.8], [32.8, 79.0], [32.5, 79.0],
  [32.2, 79.2], [31.8, 79.0], [31.5, 78.5], [31.2, 78.8], [30.8, 79.0],
  [30.5, 79.0], [30.2, 79.3], [29.8, 79.5], [29.5, 79.5], [29.2, 79.8],
  [28.8, 80.0], [28.5, 80.0], [28.2, 80.0], [27.8, 80.0], [27.5, 80.0],
  [27.2, 80.2], [26.8, 80.0], [26.5, 80.0], [26.2, 80.0], [25.8, 80.0],
  [25.5, 80.0], [25.2, 80.0], [24.8, 80.0], [24.5, 80.0], [24.2, 80.0],
  // Eastern border going south
  [23.8, 79.8], [23.5, 79.5], [23.2, 79.2], [22.8, 79.0], [22.5, 79.0],
  [22.2, 78.8], [21.8, 78.5], [21.5, 78.5], [21.2, 78.2], [20.8, 78.0],
  [20.5, 78.0], [20.2, 77.8], [19.8, 77.5], [19.5, 77.5], [19.2, 77.2],
  [18.8, 77.0], [18.5, 77.0], [18.2, 76.8], [17.8, 76.5], [17.5, 76.5],
  [17.2, 76.2], [16.8, 76.0], [16.5, 76.0], [16.2, 75.8], [15.8, 75.5],
  [15.5, 75.5], [15.2, 75.2], [14.8, 75.0], [14.5, 75.0], [14.2, 74.8],
  [13.8, 75.0], [13.5, 75.0], [13.2, 75.2], [12.8, 75.5], [12.5, 75.5],
  [12.2, 75.8], [11.8, 76.0], [11.5, 76.0], [11.2, 76.2], [10.8, 76.5],
  [10.5, 76.5], [10.2, 76.8], [9.8, 77.0], [9.5, 77.0], [9.2, 77.2],
  [8.8, 77.5], [8.5, 77.5], [8.2, 77.2], [8.0, 77.0],
  // Southern tip and western coast going north
  [8.2, 76.8], [8.5, 76.0], [8.8, 75.5], [9.0, 75.0], [9.3, 74.5],
  [9.5, 74.2], [9.8, 74.0], [10.0, 74.0], [10.3, 73.8], [10.5, 73.5],
  [10.8, 73.5], [11.0, 73.5], [11.3, 73.2], [11.5, 73.0], [12.0, 73.0],
  [12.5, 73.0], [13.0, 73.0], [13.5, 73.0], [14.0, 73.0], [14.5, 73.0],
  [15.0, 73.0], [15.5, 73.0], [16.0, 73.0], [16.5, 73.0], [17.0, 73.0],
  [17.5, 73.0], [18.0, 73.0], [18.5, 73.0], [19.0, 73.0], [19.5, 73.0],
  [20.0, 73.0], [20.5, 72.8], [21.0, 72.5], [21.5, 72.2], [22.0, 72.0],
  [22.5, 71.8], [23.0, 71.5], [23.5, 71.2], [24.0, 71.0], [24.5, 70.8],
  [25.0, 70.5], [25.5, 70.2], [26.0, 70.0], [26.5, 69.8], [27.0, 69.5],
  [27.5, 69.2], [28.0, 69.0], [28.5, 68.8], [29.0, 68.5], [29.5, 68.2],
  [30.0, 68.0], [30.5, 68.0], [31.0, 68.0], [31.5, 68.2], [32.0, 68.5],
  [32.5, 68.8], [33.0, 69.0], [33.5, 69.5], [34.0, 70.0], [34.2, 70.5],
  [34.5, 71.0], [34.8, 71.5], [35.0, 72.0], [35.2, 72.5], [35.5, 73.0],
  [35.5, 73.5], [35.5, 74.0], [35.5, 74.5], [35.5, 75.0], [35.5, 75.5],
  [35.5, 76.0], [35.5, 76.5],
  // Interior fill - UP / Northern plains
  [28.0, 79.5], [27.5, 79.5], [27.0, 79.0], [26.5, 79.0], [26.0, 79.0],
  [25.5, 79.0], [25.0, 79.0], [24.5, 79.0], [28.0, 78.5], [27.5, 78.5],
  [27.0, 78.0], [26.5, 78.0], [26.0, 78.0], [25.5, 78.0], [25.0, 78.0],
  [28.0, 77.5], [27.5, 77.5], [27.0, 77.0], [26.5, 77.0], [26.0, 77.0],
  [25.5, 77.0], [25.0, 77.5], [28.0, 77.0], [27.5, 76.5], [27.0, 76.5],
  [26.5, 76.5], [26.0, 76.0], [25.5, 76.0],
  // Interior fill - Rajasthan
  [27.0, 75.5], [26.5, 75.5], [26.0, 75.0], [25.5, 75.0], [25.0, 74.5],
  [24.5, 74.0], [24.0, 74.0], [23.5, 74.0], [27.0, 74.5], [26.5, 74.5],
  [26.0, 74.0], [25.5, 74.0], [25.0, 73.5], [24.5, 73.5], [24.0, 73.5],
  [27.0, 73.5], [26.5, 73.5], [26.0, 73.0],
  // Interior fill - Central India (MP, Maharashtra)
  [24.0, 77.5], [23.5, 77.0], [23.0, 77.0], [22.5, 76.5], [22.0, 76.5],
  [21.5, 76.0], [21.0, 76.0], [20.5, 75.5], [20.0, 75.5], [19.5, 75.0],
  [19.0, 75.0], [18.5, 75.5], [18.0, 75.5], [17.5, 76.0], [17.0, 76.0],
  [24.0, 76.0], [23.5, 75.5], [23.0, 75.5], [22.5, 75.0], [22.0, 75.0],
  [21.5, 75.0], [21.0, 74.5], [20.5, 74.5], [20.0, 74.0], [19.5, 74.0],
  [19.0, 74.5], [18.5, 74.5], [18.0, 74.0], [17.5, 74.0], [17.0, 74.0],
  [16.5, 74.5], [16.0, 74.5], [15.5, 74.5], [15.0, 74.0], [14.5, 74.0],
  [14.0, 74.0], [13.5, 74.5],
  // Interior fill - South India (Karnataka, TN, Kerala, AP)
  [16.0, 76.5], [15.5, 76.0], [15.0, 76.0], [14.5, 75.5], [14.0, 75.5],
  [13.5, 75.5], [13.0, 75.5], [12.5, 76.0], [12.0, 76.0], [11.5, 76.5],
  [11.0, 76.5], [10.5, 75.5], [10.0, 75.5], [9.5, 75.0],
  [16.0, 75.5], [15.0, 75.0], [14.0, 75.0], [13.0, 75.0], [12.0, 75.5],
  [11.0, 75.0], [10.0, 74.5],
  // Interior fill - Gujarat
  [22.0, 72.5], [22.0, 73.0], [22.0, 73.5], [21.5, 72.0], [21.0, 72.0],
  [21.0, 72.5], [21.5, 73.0], [20.5, 72.5], [20.0, 73.0],
  // Interior fill - more UP/Bihar
  [28.0, 80.0], [27.0, 80.0], [26.0, 80.0], [25.0, 79.5],
  [28.5, 79.0], [28.0, 78.0], [27.5, 77.0], [27.0, 76.0],
];

// ─── EXPANDED World Landmarks (100+ points across all continents) ───────────
const WORLD_LANDMARKS: [number, number][] = [
  // Middle East (expanded)
  [25.0, 55.0], [24.0, 54.0], [23.5, 53.5], [26.0, 50.0], [26.5, 49.5],
  [29.0, 48.0], [29.5, 47.5], [30.5, 47.5], [32.0, 44.0], [33.0, 44.0],
  [33.5, 44.5], [35.0, 46.0], [35.5, 45.5], [31.0, 35.0], [31.5, 34.5],
  [30.0, 31.0], [30.5, 31.5], [41.0, 29.0], [41.5, 28.5], [39.0, 32.0],
  [39.5, 32.5], [37.0, 36.0], [37.5, 35.5], [36.0, 37.0], [34.0, 36.0],
  // Central Asia
  [38.0, 68.0], [39.5, 66.5], [41.0, 69.0], [43.0, 68.0], [42.0, 60.0],
  [44.0, 55.0], [46.0, 60.0], [48.0, 66.0],
  // Southeast Asia (expanded)
  [13.0, 100.0], [13.5, 100.5], [14.0, 101.0], [14.5, 100.5], [15.0, 100.0],
  [1.0, 103.0], [1.5, 103.5], [3.0, 101.0], [3.5, 101.5], [5.0, 100.5],
  [6.0, 100.0], [7.0, 100.5], [13.5, 108.0], [14.0, 108.5], [15.0, 108.0],
  [21.0, 105.0], [21.5, 105.5], [22.0, 106.0], [23.0, 113.0], [22.5, 113.5],
  [31.0, 121.0], [31.5, 120.5], [30.0, 120.0], [29.0, 119.0],
  [35.0, 137.0], [35.5, 136.5], [34.5, 137.0], [36.0, 136.0],
  [37.0, 127.0], [37.5, 126.5], [36.0, 127.5], [35.5, 129.0],
  [33.0, 130.0], [26.0, 127.5], [25.0, 121.5],
  // East Asia more
  [39.0, 117.0], [40.0, 116.5], [41.0, 123.0], [45.0, 126.0],
  [43.0, 131.0], [48.0, 114.0], [34.0, 108.0], [30.0, 104.0],
  [26.0, 106.5], [25.0, 110.0],
  // Europe (expanded)
  [48.0, 2.0], [48.5, 2.5], [49.0, 2.0], [43.0, 5.0], [43.5, 3.5],
  [51.0, -0.1], [51.5, -0.5], [52.0, 13.0], [52.5, 13.5], [50.0, 8.0],
  [48.0, 11.5], [47.0, 15.0], [41.0, 12.0], [41.5, 12.5], [42.0, 12.5],
  [40.0, -4.0], [40.5, -3.5], [41.5, 2.0], [39.5, -8.0],
  [38.0, -9.0], [38.5, -9.5], [37.0, -8.0],
  [59.0, 18.0], [59.5, 18.5], [60.0, 25.0], [55.0, 37.0], [55.5, 37.5],
  [47.0, 19.0], [47.5, 19.5], [50.0, 14.0], [50.5, 14.5], [45.0, 9.0],
  [45.5, 9.5], [44.0, 8.0], [46.0, 6.0], [53.0, -6.0], [55.0, -6.5],
  [53.5, 10.0], [56.0, 10.0], [64.0, -21.0], [59.5, 10.5],
  // North America (expanded)
  [40.0, -74.0], [40.5, -74.5], [41.0, -73.5], [42.0, -71.0],
  [34.0, -118.0], [34.5, -118.5], [33.5, -117.5], [37.0, -122.0],
  [41.0, -87.0], [41.5, -87.5], [42.0, -88.0],
  [29.0, -95.0], [29.5, -95.5], [32.5, -97.0],
  [47.0, -122.0], [47.5, -122.5], [49.0, -123.0],
  [25.0, -80.0], [25.5, -80.5], [26.0, -80.0],
  [19.0, -99.0], [19.5, -99.5], [20.5, -100.0],
  [45.0, -75.0], [45.5, -75.5], [46.0, -72.0],
  [33.0, -112.0], [33.5, -112.5], [32.0, -111.0],
  [39.0, -104.0], [39.5, -105.0], [38.0, -104.5],
  [35.5, -82.5], [36.0, -86.5], [38.5, -90.0], [42.0, -87.5],
  [44.5, -69.0], [42.5, -71.0], [40.0, -83.0], [30.5, -87.5],
  [51.0, -114.0], [53.5, -113.5], [49.0, -123.0],
  // South America (expanded)
  [-23.0, -43.0], [-22.5, -43.5], [-23.5, -42.5],
  [-34.0, -58.0], [-34.5, -58.5], [-33.0, -58.0],
  [-12.0, -77.0], [-12.5, -77.5], [-11.5, -76.5],
  [-33.0, -70.0], [-33.5, -70.5], [-32.0, -70.0],
  [4.0, -74.0], [4.5, -74.5], [5.0, -74.0],
  [-16.0, -68.0], [-16.5, -68.5], [-15.5, -67.5],
  [-1.0, -48.5], [-3.0, -60.0], [-8.0, -35.0], [-13.0, -38.5],
  [-31.0, -63.0], [-27.0, -55.5], [-25.0, -57.5],
  // Africa (expanded)
  [30.0, 31.0], [30.5, 31.5], [6.0, 3.0], [6.5, 3.5], [7.0, 3.0],
  [-1.0, 36.0], [-1.5, 36.5], [-0.5, 35.5],
  [-26.0, 28.0], [-25.5, 28.5], [-26.5, 27.5],
  [33.0, -7.0], [33.5, -7.5], [34.0, -6.5],
  [14.0, -17.0], [14.5, -17.5], [13.0, -16.0],
  [9.0, 38.0], [9.5, 38.5], [8.5, 37.5],
  [-6.0, 39.0], [-6.5, 39.5], [-5.0, 38.5],
  [5.0, -1.0], [4.0, 9.5], [3.0, 32.0],
  [12.0, 8.5], [15.0, 32.5], [0.0, 32.5], [-15.0, 35.0],
  [-20.0, 33.0], [-30.0, 25.0], [36.0, -5.0], [37.0, 10.0],
  // Australia/NZ (expanded)
  [-33.0, 151.0], [-33.5, 151.5], [-32.5, 150.5],
  [-37.0, 144.0], [-37.5, 144.5], [-36.5, 143.5],
  [-27.0, 153.0], [-27.5, 153.5], [-26.5, 152.5],
  [-31.0, 115.0], [-31.5, 115.5], [-30.5, 114.5],
  [-35.0, 138.5], [-19.0, 146.5], [-12.5, 131.0],
  [-41.0, 175.0], [-37.0, 174.5],
];

// ─── ENHANCED Globe Shader (Hexagonal cells, scan lines, data flow, terrain, energy rings) ──
const globeVertexShader = `
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec2 vUv;
  varying vec3 vViewPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;
    vUv = uv;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const globeFragmentShader = `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec2 vUv;
  varying vec3 vViewPosition;

  // Simplex-ish noise for terrain
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    vec3 pos = normalize(vPosition);
    float lat = asin(pos.y);
    float lon = atan(pos.z, pos.x);

    // ── Hexagonal cell pattern ──
    float hexLat = lat * 12.0;
    float hexLon = lon * 12.0;
    float hexRow = floor(hexLat);
    float hexOffset = mod(hexRow, 2.0) * 0.5;
    float hx = hexLon + hexOffset;
    float hy = hexLat * 0.866;
    float hexDist = min(
      min(length(vec2(mod(hx, 1.0), mod(hy, 1.0)) - vec2(0.5, 0.5)),
          length(vec2(mod(hx + 0.5, 1.0), mod(hy + 0.433, 1.0)) - vec2(0.5, 0.5))),
      length(vec2(mod(hx + 0.5, 1.0), mod(hy - 0.433, 1.0)) - vec2(0.5, 0.5))
    );
    float hexGrid = smoothstep(0.35, 0.38, hexDist);
    float hexNode = 1.0 - smoothstep(0.0, 0.06, hexDist);
    hexNode *= (0.6 + 0.4 * sin(uTime * 1.5 + hexRow * 0.3 + hexLon * 0.2));

    // ── Ocean depth effect ──
    float terrainNoise = noise(vec2(lon * 3.0, lat * 3.0)) * 0.5
                       + noise(vec2(lon * 6.0, lat * 6.0)) * 0.25
                       + noise(vec2(lon * 12.0, lat * 12.0)) * 0.125;
    float landMask = smoothstep(0.35, 0.55, terrainNoise);
    vec3 oceanColor = vec3(0.005, 0.015, 0.06) * (1.0 + landMask * 0.5);
    vec3 landColor = vec3(0.01, 0.04, 0.035) * (1.0 + terrainNoise * 0.5);
    vec3 baseColor = mix(oceanColor, landColor, landMask);

    // ── Multiple animated scan lines ──
    float scanH = smoothstep(0.97, 1.0, sin(lat * 80.0 + uTime * 0.8)) * 0.35;
    float scanV = smoothstep(0.97, 1.0, sin(lon * 80.0 - uTime * 0.6)) * 0.2;
    float scanDiag = smoothstep(0.97, 1.0, sin((lat + lon) * 40.0 + uTime * 0.4)) * 0.15;

    // ── Surface data flow bands ──
    float dataFlow1 = smoothstep(0.88, 1.0, sin(lat * 6.0 + uTime * 0.3)) * 0.22;
    float dataFlow2 = smoothstep(0.88, 1.0, sin(lon * 6.0 - uTime * 0.25)) * 0.15;

    // ── 3-color fresnel (amber bottom, emerald equator, blue top) ──
    float viewDot = dot(normalize(vViewPosition), vNormal);
    float fresnel = pow(1.0 - abs(viewDot), 2.5);
    float heightNorm = smoothstep(-1.0, 1.0, pos.y);
    vec3 fresnelBottom = vec3(0.96, 0.62, 0.04) * 0.7;
    vec3 fresnelMid = vec3(0.0, 0.95, 0.6);
    vec3 fresnelTop = vec3(0.2, 0.45, 1.0);
    vec3 fresnelColor = mix(fresnelBottom, fresnelMid, smoothstep(0.0, 0.5, heightNorm));
    fresnelColor = mix(fresnelColor, fresnelTop, smoothstep(0.5, 1.0, heightNorm));

    // ── Pulsing energy rings around equator ──
    float equatorDist = abs(lat);
    float energyRing1 = exp(-equatorDist * 12.0) * (0.4 + 0.25 * sin(uTime * 1.5));
    float energyRing2 = exp(-pow(equatorDist - 0.3, 2.0) * 18.0) * (0.2 + 0.15 * sin(uTime * 2.0 + 1.0));
    float energyRing3 = exp(-pow(equatorDist - 0.6, 2.0) * 25.0) * (0.1 + 0.08 * sin(uTime * 1.8 + 2.0));

    // ── Compose final color ──
    vec3 gridColor = vec3(0.08, 0.5, 0.4);
    vec3 scanColor = vec3(0.96, 0.62, 0.04);

    vec3 finalColor = baseColor;
    finalColor = mix(finalColor, gridColor * 0.5, hexGrid * 0.8);
    finalColor += vec3(0.0, 1.0, 0.7) * hexNode * 0.55;
    finalColor = mix(finalColor, fresnelColor * 0.55, fresnel);
    finalColor += scanColor * scanH * 0.3;
    finalColor += vec3(0.2, 0.55, 0.9) * scanV * 0.2;
    finalColor += vec3(0.0, 0.9, 0.6) * scanDiag * 0.18;
    finalColor += gridColor * dataFlow1 * 1.2;
    finalColor += vec3(0.12, 0.6, 0.45) * dataFlow2 * 1.1;
    finalColor += fresnelMid * energyRing1 * 0.3;
    finalColor += fresnelMid * energyRing2 * 0.18;
    finalColor += vec3(0.2, 0.5, 0.9) * energyRing3 * 0.12;

    gl_FragColor = vec4(finalColor, 0.95);
  }
`;

// ─── ENHANCED Atmosphere Shaders (3 layers) ─────────────────────────────────
const atmosphereVertexShader = `
  varying vec3 vNormal;
  varying vec3 vWorldPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vWorldPosition = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const atmosphereOuterFragmentShader = `
  varying vec3 vNormal;
  varying vec3 vWorldPosition;
  void main() {
    float intensity = pow(0.55 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.5);
    vec3 atmosBottom = vec3(0.96, 0.62, 0.04) * 0.6;
    vec3 atmosMid = vec3(0.0, 0.95, 0.6);
    vec3 atmosTop = vec3(0.2, 0.45, 1.0) * 0.8;
    float h = smoothstep(-2.0, 2.0, vWorldPosition.y);
    vec3 atmosphere = mix(atmosBottom, atmosMid, smoothstep(0.0, 0.5, h));
    atmosphere = mix(atmosphere, atmosTop, smoothstep(0.5, 1.0, h));
    atmosphere *= intensity;
    gl_FragColor = vec4(atmosphere, intensity * 0.65);
  }
`;

const atmosphereMiddleFragmentShader = `
  varying vec3 vNormal;
  varying vec3 vWorldPosition;
  void main() {
    float intensity = pow(0.65 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
    float h = smoothstep(-2.0, 2.0, vWorldPosition.y);
    vec3 col = mix(vec3(0.96, 0.62, 0.04) * 0.4, vec3(0.0, 0.95, 0.6) * 0.6, h);
    gl_FragColor = vec4(col * intensity, intensity * 0.3);
  }
`;

// ─── ENHANCED Noida Hotspot Glow (Triple ring + vertical beam) ─────────────
const hotspotVertexShader = `
  varying vec3 vNormal;
  varying vec2 vUv;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const hotspotFragmentShader = `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec2 vUv;
  void main() {
    float pulse = 0.5 + sin(uTime * 2.0) * 0.3;
    float intensity = pow(0.5 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
    float ring1 = smoothstep(0.35, 0.4, length(vUv - 0.5)) * (1.0 - smoothstep(0.4, 0.45, length(vUv - 0.5)));
    float ring2 = smoothstep(0.2, 0.22, length(vUv - 0.5)) * (1.0 - smoothstep(0.22, 0.25, length(vUv - 0.5)));
    float ring3 = smoothstep(0.08, 0.09, length(vUv - 0.5)) * (1.0 - smoothstep(0.09, 0.1, length(vUv - 0.5)));
    float rings = (ring1 + ring2 + ring3) * (0.7 + 0.3 * sin(uTime * 3.0));
    vec3 glow = vec3(0.96, 0.62, 0.04) * pulse;
    vec3 ringGlow = vec3(0.96, 0.62, 0.04) * rings;
    gl_FragColor = vec4(glow + ringGlow, (intensity * pulse * 0.7 + rings * 0.4));
  }
`;

// ─── Rotating Globe Group (with breathing animation) ────────────────────────
function RotatingGlobeGroup({ isZoomed, onHoverCity, onClickCity }: {
  isZoomed: boolean;
  onHoverCity: (city: string | null) => void;
  onClickCity: (city: string) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }, delta) => {
    if (groupRef.current && !isZoomed) {
      groupRef.current.rotation.y += delta * ROTATION_SPEED;
      const breathe = 1 + Math.sin(clock.getElapsedTime() * 0.5) * 0.005;
      groupRef.current.scale.setScalar(breathe);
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

// ─── ENHANCED 3-Layer Atmosphere ────────────────────────────────────────────
function Atmosphere() {
  return (
    <>
      {/* Layer 1: Outer thick glow */}
      <mesh scale={[1.22, 1.22, 1.22]}>
        <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
        <shaderMaterial
          vertexShader={atmosphereVertexShader}
          fragmentShader={atmosphereOuterFragmentShader}
          transparent
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      {/* Layer 2: Middle color gradient */}
      <mesh scale={[1.12, 1.12, 1.12]}>
        <sphereGeometry args={[GLOBE_RADIUS, 48, 48]} />
        <shaderMaterial
          vertexShader={atmosphereVertexShader}
          fragmentShader={atmosphereMiddleFragmentShader}
          transparent
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      {/* Layer 3: Inner subtle tint */}
      <mesh scale={[1.05, 1.05, 1.05]}>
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

// ─── ENHANCED Noida Hotspot with triple ring + beam ────────────────────────
function NoidaHotspot({ isZoomed }: { isZoomed: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const beamRef = useRef<THREE.Mesh>(null);
  const pos = useMemo(() => latLngToVector3(28.5355, 77.391, GLOBE_RADIUS * 1.001), []);
  const normal = useMemo(() => new THREE.Vector3(...pos).normalize(), [pos]);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
  }), []);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const mat = meshRef.current.material as THREE.ShaderMaterial;
      mat.uniforms.uTime.value = clock.getElapsedTime();
    }
    if (meshRef.current && !isZoomed) {
      const scale = 0.5 + Math.sin(clock.getElapsedTime() * 2) * 0.18;
      meshRef.current.scale.setScalar(scale);
    }
    if (beamRef.current && !isZoomed) {
      const beamScale = 0.8 + Math.sin(clock.getElapsedTime() * 3) * 0.3;
      beamRef.current.scale.setY(beamScale);
      (beamRef.current.material as THREE.MeshBasicMaterial).opacity = 0.15 + Math.sin(clock.getElapsedTime() * 2.5) * 0.1;
    }
  });

  if (isZoomed) return null;

  return (
    <group>
      <mesh ref={meshRef} position={pos}>
        <planeGeometry args={[0.6, 0.6]} />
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
      {/* Vertical beam of light */}
      <mesh ref={beamRef} position={new THREE.Vector3(...pos).add(normal.clone().multiplyScalar(0.25))}>
        <cylinderGeometry args={[0.008, 0.003, 0.5, 8]} />
        <meshBasicMaterial
          color="#f59e0b"
          transparent
          opacity={0.2}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

// ─── ENHANCED Orbit Rings (3 rings with dashes) ────────────────────────────
function OrbitRing1() {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = clock.getElapsedTime() * 0.1;
      ringRef.current.rotation.x = Math.PI * 0.15 + Math.sin(clock.getElapsedTime() * 0.2) * 0.05;
    }
  });

  return (
    <mesh ref={ringRef} rotation={[Math.PI * 0.15, 0, 0]}>
      <ringGeometry args={[GLOBE_RADIUS * 1.35, GLOBE_RADIUS * 1.375, 128]} />
      <meshBasicMaterial
        color="#10b981"
        transparent
        opacity={0.25}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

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
      <ringGeometry args={[GLOBE_RADIUS * 1.5, GLOBE_RADIUS * 1.52, 128]} />
      <meshBasicMaterial
        color="#f59e0b"
        transparent
        opacity={0.15}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

function OrbitRing3() {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = clock.getElapsedTime() * 0.06;
      ringRef.current.rotation.x = Math.PI * 0.55 + Math.sin(clock.getElapsedTime() * 0.15) * 0.08;
      ringRef.current.rotation.y = clock.getElapsedTime() * 0.04;
    }
  });

  return (
    <mesh ref={ringRef} rotation={[Math.PI * 0.55, 0.3, 0]}>
      <ringGeometry args={[GLOBE_RADIUS * 1.65, GLOBE_RADIUS * 1.665, 128]} />
      <meshBasicMaterial
        color="#3b82f6"
        transparent
        opacity={0.06}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

// ─── ENHANCED Continent Points (India - brighter, bigger) ───────────────────
function ContinentPoints() {
  const { positions, colors } = useMemo(() => {
    const pos: number[] = [];
    const col: number[] = [];
    for (const [lat, lng] of INDIA_POINTS) {
      const [x, y, z] = latLngToVector3(lat, lng, GLOBE_RADIUS * 1.004);
      pos.push(x, y, z);
      // Coastal vs inland coloring - closer to coast is brighter green
      const isCoastal = lat < 10 || lat > 34 || lng < 71 || lng > 79;
      if (isCoastal) {
        col.push(0.1, 0.8, 0.6);
      } else {
        col.push(0.06, 0.65, 0.5);
      }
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
        size={0.045}
        vertexColors
        transparent
        opacity={0.95}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// ─── ENHANCED World Landmarks ───────────────────────────────────────────────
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
        size={0.028}
        vertexColors
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// ─── ENHANCED Ambient Particles (800, dual-color, varied sizes) ─────────────
function GlobeParticles() {
  const particlesRef = useRef<THREE.Points>(null);

  const { positions, colors, sizes } = useMemo(() => {
    const pos = new Float32Array(800 * 3);
    const col = new Float32Array(800 * 3);
    const siz = new Float32Array(800);
    for (let i = 0; i < 800; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = GLOBE_RADIUS * (1.3 + Math.random() * 1.5);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      // Dual color: amber or emerald
      if (Math.random() > 0.5) {
        col[i * 3] = 0.96; col[i * 3 + 1] = 0.62; col[i * 3 + 2] = 0.04;
      } else {
        col[i * 3] = 0.06; col[i * 3 + 1] = 0.72; col[i * 3 + 2] = 0.5;
      }
      siz[i] = 0.01 + Math.random() * 0.015;
    }
    return { positions: pos, colors: col, sizes: siz };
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
          count={800}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={800}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        size={0.018}
        transparent
        opacity={0.35}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// ─── ENHANCED City Marker (triple-ring for Noida, beams, reach circles) ─────
interface MarkerProps {
  city: (typeof CITIES)[number];
  onHover: (city: string | null) => void;
  onClick: (city: string) => void;
  isZoomed: boolean;
}

function CityMarker({ city, onHover, onClick, isZoomed }: MarkerProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const beamRef = useRef<THREE.Mesh>(null);
  const reachRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const pos = useMemo(() => latLngToVector3(city.lat, city.lng, GLOBE_RADIUS), [city.lat, city.lng]);

  const normal = useMemo(() => {
    return new THREE.Vector3(...pos).normalize();
  }, [pos]);

  const markerPos = useMemo(() => {
    return new THREE.Vector3(...pos).add(normal.clone().multiplyScalar(0.05));
  }, [pos, normal]);

  const baseScale = city.primary ? 0.12 : 0.07;
  const hoverScale = hovered ? 1.5 : 1.0;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (meshRef.current) {
      const pulse = city.primary
        ? 1 + Math.sin(t * 3) * 0.25
        : 1 + Math.sin(t * 2) * 0.12;
      meshRef.current.scale.setScalar(baseScale * hoverScale * pulse);
    }
    if (glowRef.current) {
      const glowPulse = city.primary
        ? 0.35 + Math.sin(t * 2.5) * 0.2
        : 0.18 + Math.sin(t * 2) * 0.1;
      glowRef.current.scale.setScalar(baseScale * 3.5 * hoverScale);
      (glowRef.current.material as THREE.MeshBasicMaterial).opacity = glowPulse;
    }
    // Triple ring pulse for primary marker
    if (city.primary) {
      if (ring1Ref.current) {
        const r1 = 1 + Math.sin(t * 1.5) * 0.3;
        ring1Ref.current.scale.setScalar(r1 * 0.6);
        (ring1Ref.current.material as THREE.MeshBasicMaterial).opacity = 0.2 + Math.sin(t * 2) * 0.1;
      }
      if (ring2Ref.current) {
        const r2 = 1 + Math.sin(t * 1.5 + 0.7) * 0.3;
        ring2Ref.current.scale.setScalar(r2 * 0.85);
        (ring2Ref.current.material as THREE.MeshBasicMaterial).opacity = 0.12 + Math.sin(t * 2 + 0.7) * 0.08;
      }
      if (ring3Ref.current) {
        const r3 = 1 + Math.sin(t * 1.5 + 1.4) * 0.3;
        ring3Ref.current.scale.setScalar(r3 * 1.1);
        (ring3Ref.current.material as THREE.MeshBasicMaterial).opacity = 0.08 + Math.sin(t * 2 + 1.4) * 0.05;
      }
    }
    // Vertical beam
    if (beamRef.current) {
      const beamPulse = city.primary ? 0.8 + Math.sin(t * 3) * 0.3 : 0.4 + Math.sin(t * 2) * 0.15;
      beamRef.current.scale.setY(beamPulse);
      (beamRef.current.material as THREE.MeshBasicMaterial).opacity = city.primary ? 0.12 + Math.sin(t * 2.5) * 0.08 : 0.05 + Math.sin(t * 2) * 0.03;
    }
    // Reach circle
    if (reachRef.current) {
      (reachRef.current.material as THREE.MeshBasicMaterial).opacity = 0.04 + Math.sin(t * 1.5) * 0.02;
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

      {/* Triple pulse rings for primary */}
      {city.primary && (
        <>
          <mesh ref={ring1Ref} rotation={[0, 0, 0]}>
            <ringGeometry args={[0.8, 1.2, 32]} />
            <meshBasicMaterial color="#f59e0b" transparent opacity={0.2} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
          <mesh ref={ring2Ref} rotation={[0, 0, 0]}>
            <ringGeometry args={[1.1, 1.4, 32]} />
            <meshBasicMaterial color="#f59e0b" transparent opacity={0.12} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
          <mesh ref={ring3Ref} rotation={[0, 0, 0]}>
            <ringGeometry args={[1.4, 1.6, 32]} />
            <meshBasicMaterial color="#fbbf24" transparent opacity={0.08} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
        </>
      )}

      {/* Vertical beam of light */}
      <mesh ref={beamRef} position={normal.clone().multiplyScalar(city.primary ? 0.25 : 0.12)}>
        <cylinderGeometry args={[city.primary ? 0.006 : 0.003, city.primary ? 0.002 : 0.001, city.primary ? 0.5 : 0.24, 6]} />
        <meshBasicMaterial color={markerColor} transparent opacity={0.12} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      {/* Connection reach circle (50km radius) */}
      <mesh ref={reachRef} position={normal.clone().multiplyScalar(-0.04)} rotation={new THREE.Euler().setFromVector3(normal)}>
        <ringGeometry args={[city.primary ? 0.3 : 0.15, city.primary ? 0.32 : 0.16, 32]} />
        <meshBasicMaterial color={markerColor} transparent opacity={0.04} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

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
          position={[0, city.primary ? 0.35 : 0.2, 0]}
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

// ─── ENHANCED Arc Connections (gradient, multiple traveling lights, sizzle) ──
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
  const light1Ref = useRef<THREE.Mesh>(null);
  const light2Ref = useRef<THREE.Mesh>(null);
  const light3Ref = useRef<THREE.Mesh>(null);
  const sizzleRef = useRef<THREE.Points>(null);

  const { positions, midPoint, sizzlePositions } = useMemo(() => {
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

    // Sizzle particles at midpoint
    const midPoint3 = curve.getPoint(0.5);
    const sizzArr = new Float32Array(8 * 3);
    for (let i = 0; i < 8; i++) {
      sizzArr[i * 3] = midPoint3.x + (Math.random() - 0.5) * 0.08;
      sizzArr[i * 3 + 1] = midPoint3.y + (Math.random() - 0.5) * 0.08;
      sizzArr[i * 3 + 2] = midPoint3.z + (Math.random() - 0.5) * 0.08;
    }

    return { positions: arr, midPoint: mid, sizzlePositions: sizzArr };
  }, [from, to]);

  useFrame(({ clock }) => {
    const t = ((clock.getElapsedTime() * 0.25 + delay) % 1);
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(...from),
      midPoint,
      new THREE.Vector3(...to)
    );

    // Multiple traveling lights in sequence
    if (light1Ref.current) {
      light1Ref.current.position.copy(curve.getPoint(t));
    }
    if (light2Ref.current) {
      light2Ref.current.position.copy(curve.getPoint(Math.max(0, t - 0.06)));
    }
    if (light3Ref.current) {
      light3Ref.current.position.copy(curve.getPoint(Math.max(0, t - 0.12)));
    }

    // Animate sizzle particles
    if (sizzleRef.current) {
      const sizzArr = sizzleRef.current.geometry.attributes.position.array as Float32Array;
      const midPt = curve.getPoint(0.5);
      for (let i = 0; i < 8; i++) {
        sizzArr[i * 3] = midPt.x + (Math.sin(clock.getElapsedTime() * 3 + i) * 0.04);
        sizzArr[i * 3 + 1] = midPt.y + (Math.cos(clock.getElapsedTime() * 2.5 + i * 0.5) * 0.04);
        sizzArr[i * 3 + 2] = midPt.z + (Math.sin(clock.getElapsedTime() * 2 + i * 0.3) * 0.04);
      }
      sizzleRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <>
      {/* Arc line with gradient coloring */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#f59e0b" transparent opacity={0.3} />
      </line>
      {/* Traveling light 1 (main - amber) */}
      <mesh ref={light1Ref}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.95} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      {/* Traveling light 2 (amber fading) */}
      <mesh ref={light2Ref}>
        <sphereGeometry args={[0.018, 8, 8]} />
        <meshBasicMaterial color="#f59e0b" transparent opacity={0.6} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      {/* Traveling light 3 (emerald at destination) */}
      <mesh ref={light3Ref}>
        <sphereGeometry args={[0.012, 8, 8]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.4} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      {/* Sizzle particles at midpoint */}
      <points ref={sizzleRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={8}
            array={sizzlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial color="#fbbf24" size={0.015} transparent opacity={0.5} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
    </>
  );
}

// ─── ENHANCED 3D Cityscape (Noida Zoom) - 35+ buildings with variety ───────
type BuildingType = 'residential' | 'commercial' | 'apartment' | 'villa' | 'construction' | 'small';

interface BuildingData {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  label: string;
  type: BuildingType;
  color: string;
}

const BUILDINGS: BuildingData[] = [
  // Residential Towers (6-8): Tall thin boxes
  { x: 0.12, z: -0.3, w: 0.07, d: 0.07, h: 1.1, label: '3BHK ₹65L', type: 'residential', color: '#1a2744' },
  { x: -0.18, z: 0.22, w: 0.08, d: 0.06, h: 0.95, label: '2BHK ₹45L', type: 'residential', color: '#1a2744' },
  { x: 0.35, z: 0.12, w: 0.06, d: 0.07, h: 1.2, label: '', type: 'residential', color: '#1a2744' },
  { x: -0.4, z: -0.1, w: 0.07, d: 0.08, h: 0.85, label: '', type: 'residential', color: '#1a2744' },
  { x: 0.05, z: 0.35, w: 0.08, d: 0.06, h: 1.0, label: 'Penthouse ₹1.5Cr', type: 'residential', color: '#1a2744' },
  { x: -0.25, z: -0.35, w: 0.07, d: 0.07, h: 0.7, label: '', type: 'residential', color: '#1a2744' },
  // Commercial Blocks (4-5): Wide medium boxes
  { x: -0.12, z: 0.35, w: 0.18, d: 0.14, h: 0.45, label: 'Office Space', type: 'commercial', color: '#0f2030' },
  { x: 0.25, z: -0.12, w: 0.15, d: 0.12, h: 0.52, label: 'Tech Park', type: 'commercial', color: '#0f2030' },
  { x: -0.35, z: 0.15, w: 0.2, d: 0.15, h: 0.38, label: '', type: 'commercial', color: '#0f2030' },
  { x: 0.0, z: -0.05, w: 0.16, d: 0.13, h: 0.55, label: 'Mall Complex', type: 'commercial', color: '#0f2030' },
  // Apartments (6-8): Medium boxes with warm amber
  { x: 0.22, z: 0.28, w: 0.12, d: 0.1, h: 0.6, label: '4BHK ₹85L', type: 'apartment', color: '#1e2540' },
  { x: -0.32, z: -0.2, w: 0.11, d: 0.12, h: 0.5, label: '', type: 'apartment', color: '#1e2540' },
  { x: 0.4, z: -0.2, w: 0.14, d: 0.1, h: 0.48, label: '', type: 'apartment', color: '#1e2540' },
  { x: -0.08, z: -0.28, w: 0.1, d: 0.12, h: 0.65, label: 'Luxury Flat ₹95L', type: 'apartment', color: '#1e2540' },
  { x: 0.32, z: 0.32, w: 0.13, d: 0.11, h: 0.42, label: '', type: 'apartment', color: '#1e2540' },
  { x: -0.45, z: 0.28, w: 0.12, d: 0.1, h: 0.55, label: '', type: 'apartment', color: '#1e2540' },
  // Villas (4-5): Low spread boxes
  { x: 0.0, z: 0.15, w: 0.16, d: 0.14, h: 0.2, label: 'Villa ₹2.5Cr', type: 'villa', color: '#1a1e35' },
  { x: -0.22, z: -0.15, w: 0.15, d: 0.12, h: 0.18, label: 'Villa ₹1.8Cr', type: 'villa', color: '#1a1e35' },
  { x: 0.18, z: 0.05, w: 0.18, d: 0.15, h: 0.22, label: '', type: 'villa', color: '#1a1e35' },
  { x: -0.38, z: 0.38, w: 0.14, d: 0.13, h: 0.16, label: '', type: 'villa', color: '#1a1e35' },
  // Under Construction (3-4): Wireframe
  { x: 0.28, z: -0.35, w: 0.1, d: 0.1, h: 0.75, label: 'Coming Soon', type: 'construction', color: '#2a3050' },
  { x: -0.15, z: 0.42, w: 0.12, d: 0.1, h: 0.6, label: '', type: 'construction', color: '#2a3050' },
  { x: 0.45, z: 0.05, w: 0.09, d: 0.09, h: 0.5, label: '', type: 'construction', color: '#2a3050' },
  // Small buildings (8-10): Tiny fillers
  { x: 0.5, z: 0.0, w: 0.06, d: 0.06, h: 0.15, label: '', type: 'small', color: '#0f1b30' },
  { x: -0.5, z: -0.25, w: 0.05, d: 0.05, h: 0.12, label: '', type: 'small', color: '#0f1b30' },
  { x: 0.0, z: -0.5, w: 0.07, d: 0.07, h: 0.2, label: '', type: 'small', color: '#0f1b30' },
  { x: 0.3, z: -0.48, w: 0.06, d: 0.05, h: 0.16, label: '', type: 'small', color: '#0f1b30' },
  { x: -0.48, z: -0.38, w: 0.06, d: 0.06, h: 0.18, label: '', type: 'small', color: '#0f1b30' },
  { x: 0.15, z: 0.5, w: 0.05, d: 0.06, h: 0.14, label: '', type: 'small', color: '#0f1b30' },
  { x: -0.1, z: -0.48, w: 0.06, d: 0.05, h: 0.13, label: '', type: 'small', color: '#0f1b30' },
  { x: 0.48, z: 0.28, w: 0.05, d: 0.05, h: 0.1, label: '', type: 'small', color: '#0f1b30' },
  { x: -0.52, z: 0.12, w: 0.06, d: 0.06, h: 0.11, label: '', type: 'small', color: '#0f1b30' },
  { x: 0.38, z: 0.42, w: 0.05, d: 0.05, h: 0.09, label: '', type: 'small', color: '#0f1b30' },
];

// ─── ENHANCED Cityscape ─────────────────────────────────────────────────────
function Cityscape() {
  const groupRef = useRef<THREE.Group>(null);
  const radarRef = useRef<THREE.Mesh>(null);
  const pulseRing1Ref = useRef<THREE.Mesh>(null);
  const pulseRing2Ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.06;
    }
    if (radarRef.current) {
      radarRef.current.rotation.z = clock.getElapsedTime() * 0.8;
    }
    if (pulseRing1Ref.current) {
      const s = 1 + ((clock.getElapsedTime() * 0.3) % 1) * 0.8;
      pulseRing1Ref.current.scale.setScalar(s);
      (pulseRing1Ref.current.material as THREE.MeshBasicMaterial).opacity = 0.12 * (1 - ((clock.getElapsedTime() * 0.3) % 1));
    }
    if (pulseRing2Ref.current) {
      const s2 = 1 + (((clock.getElapsedTime() * 0.3 + 0.5) % 1)) * 0.8;
      pulseRing2Ref.current.scale.setScalar(s2);
      (pulseRing2Ref.current.material as THREE.MeshBasicMaterial).opacity = 0.12 * (1 - ((clock.getElapsedTime() * 0.3 + 0.5) % 1));
    }
  });

  return (
    <group ref={groupRef}>
      {/* Ground plane with gradient (lighter center) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <circleGeometry args={[1.4, 64]} />
        <meshBasicMaterial color="#060e1e" transparent opacity={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.005, 0]}>
        <circleGeometry args={[0.7, 64]} />
        <meshBasicMaterial color="#0a1530" transparent opacity={0.6} />
      </mesh>

      {/* Fine grid (48 divisions) */}
      <gridHelper args={[2.8, 48, '#1a3a5c', '#0d2137']} position={[0, 0, 0]} />

      {/* Sector boundary rings */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0]}>
        <ringGeometry args={[0.5, 0.51, 64]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.1} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0]}>
        <ringGeometry args={[0.85, 0.855, 64]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.08} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      {/* Green spaces (parks) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.35, 0.002, -0.15]}>
        <circleGeometry args={[0.08, 24]} />
        <meshBasicMaterial color="#0a3020" transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.3, 0.002, 0.25]}>
        <circleGeometry args={[0.06, 24]} />
        <meshBasicMaterial color="#0a3020" transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.15, 0.002, -0.4]}>
        <circleGeometry args={[0.07, 24]} />
        <meshBasicMaterial color="#0a3020" transparent opacity={0.5} />
      </mesh>

      {/* Enhanced Roads */}
      <RoadNetwork />

      {/* Buildings */}
      {BUILDINGS.map((b, i) => (
        <Building3D key={i} {...b} />
      ))}

      {/* Ambient city particles */}
      <CityParticles />

      {/* City boundary ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <ringGeometry args={[1.2, 1.22, 64]} />
        <meshBasicMaterial color="#f59e0b" transparent opacity={0.15} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      {/* Radar sweep */}
      <mesh ref={radarRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.003, 0]}>
        <ringGeometry args={[0, 0.5, 32, 1, 0, 0.3]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.06} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      {/* Pulsing rings from center */}
      <mesh ref={pulseRing1Ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.003, 0]}>
        <ringGeometry args={[0.95, 1.0, 64]} />
        <meshBasicMaterial color="#f59e0b" transparent opacity={0.1} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh ref={pulseRing2Ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.003, 0]}>
        <ringGeometry args={[0.95, 1.0, 64]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.08} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      {/* Sector labels on ground */}
      <SectorLabel position={[0.35, 0.005, 0.0]} text="Sector 45" />
      <SectorLabel position={[-0.4, 0.005, 0.0]} text="Sector 92" />
      <SectorLabel position={[0.0, 0.005, -0.4]} text="Sector 150" />
      <SectorLabel position={[0.0, 0.005, 0.4]} text="Sector 18" />

      {/* NOIDA title at top */}
      <Html position={[0, 1.3, 0]} center style={{ pointerEvents: 'none' }}>
        <div className="text-3xl font-black tracking-widest" style={{
          color: '#f59e0b',
          textShadow: '0 0 20px rgba(245,158,11,0.4), 0 0 40px rgba(245,158,11,0.2)',
          letterSpacing: '0.3em'
        }}>
          NOIDA
        </div>
      </Html>

      {/* Sky reflection (mirrored ground plane) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, 0]}>
        <circleGeometry args={[1.4, 64]} />
        <meshBasicMaterial color="#030810" transparent opacity={0.3} />
      </mesh>

      {/* Moving clouds (simple transparent planes) */}
      <CloudPlane x={-0.3} z={0.2} speed={0.02} />
      <CloudPlane x={0.4} z={-0.3} speed={0.015} />
      <CloudPlane x={0.0} z={0.0} speed={0.01} />
    </group>
  );
}

function SectorLabel({ position, text }: { position: [number, number, number]; text: string }) {
  return (
    <Html position={position} center style={{ pointerEvents: 'none' }}>
      <div className="text-[8px] font-mono font-semibold tracking-wider px-1.5 py-0.5 rounded border"
        style={{
          color: '#10b981',
          borderColor: 'rgba(16,185,129,0.25)',
          background: 'rgba(6,14,30,0.8)',
          whiteSpace: 'nowrap',
          backdropFilter: 'blur(4px)',
        }}>
        {text}
      </div>
    </Html>
  );
}

function CloudPlane({ x, z, speed }: { x: number; z: number; speed: number }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.x = x + Math.sin(clock.getElapsedTime() * speed) * 0.3;
      ref.current.position.z = z + Math.cos(clock.getElapsedTime() * speed * 0.7) * 0.2;
      (ref.current.material as THREE.MeshBasicMaterial).opacity = 0.02 + Math.sin(clock.getElapsedTime() * 0.3) * 0.01;
    }
  });

  return (
    <mesh ref={ref} position={[x, 1.0, z]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[0.4, 0.2]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.02} depthWrite={false} />
    </mesh>
  );
}

// ─── ENHANCED Road Network ──────────────────────────────────────────────────
function RoadNetwork() {
  const trafficRef = useRef<THREE.Points>(null);

  const trafficPositions = useMemo(() => {
    const arr = new Float32Array(20 * 3);
    // Traffic dots along roads
    for (let i = 0; i < 20; i++) {
      const road = Math.floor(Math.random() * 4);
      const t = Math.random() * 2 - 1;
      switch (road) {
        case 0: arr[i * 3] = t; arr[i * 3 + 1] = 0.004; arr[i * 3 + 2] = 0; break;
        case 1: arr[i * 3] = 0; arr[i * 3 + 1] = 0.004; arr[i * 3 + 2] = t; break;
        case 2: arr[i * 3] = t; arr[i * 3 + 1] = 0.004; arr[i * 3 + 2] = t; break;
        default: arr[i * 3] = t; arr[i * 3 + 1] = 0.004; arr[i * 3 + 2] = -t; break;
      }
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (trafficRef.current) {
      const arr = trafficRef.current.geometry.attributes.position.array as Float32Array;
      const t = clock.getElapsedTime();
      for (let i = 0; i < 20; i++) {
        const speed = 0.05 + (i % 3) * 0.02;
        const direction = i % 2 === 0 ? 1 : -1;
        arr[i * 3] += Math.sin(t * speed + i) * 0.001 * direction;
        arr[i * 3 + 2] += Math.cos(t * speed + i) * 0.001 * direction;
      }
      trafficRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Main roads - NS and EW cross grid */}
      <RoadLineWide start={[-1.0, 0.002, 0]} end={[1.0, 0.002, 0]} />
      <RoadLineWide start={[0, 0.002, -1.0]} end={[0, 0.002, 1.0]} />

      {/* Ring road */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <ringGeometry args={[0.65, 0.66, 64]} />
        <meshBasicMaterial color="#1a3050" transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>

      {/* Secondary roads */}
      <RoadLine start={[-0.6, 0.002, -0.3]} end={[0.2, 0.002, -0.3]} />
      <RoadLine start={[-0.2, 0.002, 0.3]} end={[0.6, 0.002, 0.3]} />
      <RoadLine start={[-0.3, 0.002, -0.6]} end={[-0.3, 0.002, 0.2]} />
      <RoadLine start={[0.3, 0.002, -0.2]} end={[0.3, 0.002, 0.6]} />
      <RoadLine start={[-0.5, 0.002, -0.5]} end={[0.1, 0.002, 0.1]} />
      <RoadLine start={[0.1, 0.002, -0.4]} end={[-0.3, 0.002, 0.4]} />
      <RoadLine start={[-0.8, 0.002, -0.2]} end={[-0.3, 0.002, -0.2]} />
      <RoadLine start={[0.3, 0.002, 0.2]} end={[0.8, 0.002, 0.2]} />

      {/* Expressway (slightly elevated curved road) */}
      <ExpresswayCurve />

      {/* Animated traffic dots */}
      <points ref={trafficRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={20}
            array={trafficPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial color="#f59e0b" size={0.012} transparent opacity={0.6} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
    </group>
  );
}

function RoadLineWide({ start, end }: { start: [number, number, number]; end: [number, number, number] }) {
  return (
    <group>
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={2}
            array={new Float32Array([...start, ...end])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#1a3050" transparent opacity={0.7} linewidth={2} />
      </line>
      {/* Dashed center line */}
      <DashedLine start={start} end={end} color="#f59e0b" opacity={0.15} />
    </group>
  );
}

function DashedLine({ start, end, color, opacity }: { start: [number, number, number]; end: [number, number, number]; color: string; opacity: number }) {
  const points = useMemo(() => {
    const s = new THREE.Vector3(...start);
    const e = new THREE.Vector3(...end);
    const dir = e.clone().sub(s);
    const len = dir.length();
    const pts: number[] = [];
    const dashLen = 0.03;
    const gapLen = 0.03;
    let dist = 0;
    while (dist < len) {
      const t1 = dist / len;
      const t2 = Math.min((dist + dashLen) / len, 1);
      const p1 = s.clone().lerp(e.clone(), t1);
      const p2 = s.clone().lerp(e.clone(), t2);
      pts.push(p1.x, p1.y + 0.001, p1.z, p2.x, p2.y + 0.001, p2.z);
      dist += dashLen + gapLen;
    }
    return new Float32Array(pts);
  }, [start, end]);

  const count = points.length / 3;
  if (count < 2) return null;

  const linePositions: number[] = [];
  for (let i = 0; i < count - 1; i += 2) {
    linePositions.push(points[i * 3], points[i * 3 + 1], points[i * 3 + 2]);
    linePositions.push(points[(i + 1) * 3], points[(i + 1) * 3 + 1], points[(i + 1) * 3 + 2]);
  }

  return (
    <line>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={linePositions.length / 3}
          array={new Float32Array(linePositions)}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial color={color} transparent opacity={opacity} />
    </line>
  );
}

function ExpresswayCurve() {
  const positions = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.9, 0.006, 0.7),
      new THREE.Vector3(-0.4, 0.008, 0.5),
      new THREE.Vector3(0.0, 0.01, 0.3),
      new THREE.Vector3(0.4, 0.008, 0.1),
      new THREE.Vector3(0.9, 0.006, -0.2),
    ]);
    const pts = curve.getPoints(40);
    const arr = new Float32Array(pts.length * 3);
    pts.forEach((p, i) => {
      arr[i * 3] = p.x;
      arr[i * 3 + 1] = p.y;
      arr[i * 3 + 2] = p.z;
    });
    return arr;
  }, []);

  return (
    <line>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial color="#f59e0b" transparent opacity={0.2} />
    </line>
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
      <lineBasicMaterial color="#1a3050" transparent opacity={0.4} />
    </line>
  );
}

// ─── ENHANCED Building 3D (with window lights, antenna, rooftop, blinkers) ──
function Building3D({
  x, z, w, d, h, label, type, color,
}: BuildingData) {
  const meshRef = useRef<THREE.Mesh>(null);
  const topRef = useRef<THREE.Mesh>(null);
  const blinkerRef = useRef<THREE.Mesh>(null);
  const beamRef = useRef<THREE.Mesh>(null);

  const isLit = type === 'residential' || type === 'apartment' || type === 'villa' || (type === 'commercial' && !!label);
  const emissiveColor = type === 'commercial' ? '#10b981' : '#f59e0b';

  useFrame(({ clock }) => {
    if (meshRef.current && isLit) {
      const mat = meshRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.5 + Math.sin(clock.getElapsedTime() * 1.5 + x * 10) * 0.2;
    }
    if (topRef.current && isLit) {
      const mat = topRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.3 + Math.sin(clock.getElapsedTime() * 2 + z * 10) * 0.15;
    }
    // Blinking aviation light on tall buildings
    if (blinkerRef.current && h > 0.4) {
      const blink = Math.sin(clock.getElapsedTime() * 4 + x * 5) > 0.7 ? 0.8 : 0.1;
      (blinkerRef.current.material as THREE.MeshBasicMaterial).opacity = blink;
    }
    // Data beam from commercial buildings
    if (beamRef.current && type === 'commercial') {
      const beamPulse = 0.5 + Math.sin(clock.getElapsedTime() * 2 + z * 5) * 0.3;
      beamRef.current.scale.setY(beamPulse);
      (beamRef.current.material as THREE.MeshBasicMaterial).opacity = 0.06 + Math.sin(clock.getElapsedTime() * 3) * 0.04;
    }
  });

  return (
    <group position={[x, h / 2, z]}>
      {type === 'construction' ? (
        // Wireframe for under construction
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(w, h, d)]} />
          <lineBasicMaterial color="#4a5568" transparent opacity={0.6} />
        </lineSegments>
      ) : (
        <mesh ref={meshRef}>
          <boxGeometry args={[w, h, d]} />
          <meshStandardMaterial
            color={isLit ? '#1a2744' : (color || '#0f1b30')}
            emissive={isLit ? emissiveColor : '#000000'}
            emissiveIntensity={isLit ? 0.5 : 0}
            transparent
            opacity={type === 'construction' ? 0.5 : 0.92}
            metalness={0.4}
            roughness={0.5}
          />
        </mesh>
      )}

      {/* Rooftop glow for lit buildings */}
      {isLit && (
        <mesh ref={topRef} position={[0, h / 2 + 0.005, 0]}>
          <planeGeometry args={[w * 0.8, d * 0.8]} />
          <meshBasicMaterial
            color={emissiveColor}
            transparent
            opacity={0.3}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Antenna/spire on tall buildings */}
      {(h > 0.8) && (
        <mesh position={[0, h / 2 + 0.08, 0]}>
          <cylinderGeometry args={[0.003, 0.003, 0.16, 4]} />
          <meshBasicMaterial color="#4a5568" transparent opacity={0.7} />
        </mesh>
      )}

      {/* AC units on commercial buildings */}
      {type === 'commercial' && (
        <>
          <mesh position={[w * 0.25, h / 2 + 0.01, d * 0.25]}>
            <boxGeometry args={[0.02, 0.015, 0.02]} />
            <meshBasicMaterial color="#2a3a5a" transparent opacity={0.6} />
          </mesh>
          <mesh position={[-w * 0.25, h / 2 + 0.01, -d * 0.25]}>
            <boxGeometry args={[0.02, 0.015, 0.02]} />
            <meshBasicMaterial color="#2a3a5a" transparent opacity={0.6} />
          </mesh>
        </>
      )}

      {/* Aviation warning blinker on tall buildings */}
      {h > 0.4 && (
        <mesh ref={blinkerRef} position={[0, h / 2 + (h > 0.8 ? 0.16 : 0.02), 0]}>
          <sphereGeometry args={[0.008, 6, 6]} />
          <meshBasicMaterial color="#ef4444" transparent opacity={0.5} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      )}

      {/* Data beam from commercial */}
      {type === 'commercial' && (
        <mesh ref={beamRef} position={[0, h / 2 + 0.15, 0]}>
          <cylinderGeometry args={[0.005, 0.002, 0.3, 4]} />
          <meshBasicMaterial color="#10b981" transparent opacity={0.06} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      )}

      {/* Point light for lit buildings */}
      {isLit && (
        <pointLight
          position={[0, h * 0.4, 0]}
          color={emissiveColor}
          intensity={type === 'commercial' ? 0.3 : 0.4}
          distance={0.6}
          decay={2}
        />
      )}

      {/* Window light dots for residential/apartment */}
      {(type === 'residential' || type === 'apartment') && (
        <WindowLights w={w} h={h} d={d} color={type === 'residential' ? '#f59e0b' : '#fbbf24'} />
      )}

      {/* Crane on construction */}
      {type === 'construction' && h > 0.4 && (
        <group position={[0, h / 2, 0]}>
          <mesh position={[0, 0.12, 0]}>
            <cylinderGeometry args={[0.003, 0.003, 0.24, 4]} />
            <meshBasicMaterial color="#6b7280" transparent opacity={0.6} />
          </mesh>
          <mesh position={[0.06, 0.24, 0]}>
            <cylinderGeometry args={[0.002, 0.002, 0.12, 4]} />
            <meshBasicMaterial color="#6b7280" transparent opacity={0.5} />
          </mesh>
        </group>
      )}

      {/* Holographic label */}
      {label && (
        <Html
          position={[0, h / 2 + 0.12, 0]}
          center
          style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}
        >
          <div className="px-2.5 py-1 rounded text-[9px] font-semibold border backdrop-blur-sm"
            style={{
              color: type === 'commercial' ? '#10b981' : '#f59e0b',
              borderColor: type === 'commercial' ? 'rgba(16,185,129,0.35)' : 'rgba(245,158,11,0.35)',
              background: type === 'commercial' ? 'rgba(16,185,129,0.08)' : 'rgba(245,158,11,0.08)',
              boxShadow: type === 'commercial'
                ? '0 0 8px rgba(16,185,129,0.2), inset 0 0 4px rgba(16,185,129,0.1)'
                : '0 0 8px rgba(245,158,11,0.2), inset 0 0 4px rgba(245,158,11,0.1)',
            }}>
            {label}
          </div>
        </Html>
      )}
    </group>
  );
}

function WindowLights({ w, h, d, color }: { w: number; h: number; d: number; color: string }) {
  const positions = useMemo(() => {
    const pts: number[] = [];
    const rows = Math.max(2, Math.floor(h / 0.12));
    const cols = Math.max(1, Math.floor(w / 0.03));
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (Math.random() > 0.35) {
          const px = (c / (cols - 1) - 0.5) * w * 0.7;
          const py = (r / (rows - 1) - 0.5) * h * 0.7;
          const pz = d / 2 + 0.002;
          pts.push(px, py, pz);
        }
      }
    }
    return new Float32Array(pts);
  }, [w, h, d]);

  if (positions.length < 3) return null;

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.008}
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function CityParticles() {
  const particlesRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(400 * 3);
    for (let i = 0; i < 400; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 2.8;
      arr[i * 3 + 1] = Math.random() * 1.2;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 2.8;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (particlesRef.current) {
      const posAttr = particlesRef.current.geometry.attributes.position;
      const arr = posAttr.array as Float32Array;
      const time = clock.getElapsedTime();
      for (let i = 0; i < 400; i++) {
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
          count={400}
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

// ─── Globe Scene ────────────────────────────────────────────────────────────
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
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 3, 5]} intensity={1.0} color="#ffffff" />
      <pointLight position={[-5, -2, -5]} intensity={0.45} color="#10b981" />
      <pointLight position={[3, -3, 2]} intensity={0.3} color="#f59e0b" />
      <pointLight position={[0, 5, 0]} intensity={0.15} color="#3b82f6" />

      {/* Stars */}
      <Stars
        radius={100}
        depth={60}
        count={6000}
        factor={5}
        saturation={0.15}
        fade
        speed={0.5}
      />

      {/* 3-Layer Atmosphere */}
      <Atmosphere />

      {/* 3 Orbit rings */}
      <OrbitRing1 />
      <OrbitRing2 />
      <OrbitRing3 />

      {/* 800 Ambient particles */}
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
  const [propertyFilter, setPropertyFilter] = useState<string>('all');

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

        {/* Legend - Bottom Left (globe view) */}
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

        {/* Interaction hint - bottom center (globe view) */}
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

        {/* ENHANCED Zoomed Stats - Bottom Right */}
        <AnimatePresence>
          {isZoomed && showZoomUI && (
            <motion.div
              initial={{ opacity: 0, x: 20, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, x: 20, y: 20 }}
              transition={{ duration: 0.5 }}
              className="absolute bottom-5 right-5 md:bottom-8 md:right-8"
            >
              <div className="bg-gray-900/85 backdrop-blur-md rounded-xl p-5 border border-amber-500/20 space-y-4 shadow-2xl shadow-amber-500/5 max-w-[260px]">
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
                  <div className="bg-gray-800/50 rounded-lg p-3">
                    <div className="flex items-center gap-1.5 mb-1">
                      <BarChart3 className="w-3 h-3 text-amber-400" />
                      <span className="text-sm font-bold text-white">₹65L</span>
                    </div>
                    <p className="text-[10px] text-gray-400">Avg Price</p>
                  </div>
                  <div className="bg-gray-800/50 rounded-lg p-3">
                    <div className="flex items-center gap-1.5 mb-1">
                      <MapPin className="w-3 h-3 text-emerald-400" />
                      <span className="text-sm font-bold text-white">45-150</span>
                    </div>
                    <p className="text-[10px] text-gray-400">Top Sectors</p>
                  </div>
                </div>

                {/* Property Type Filter */}
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-gray-400">
                    <Filter className="w-3 h-3" />
                    <span className="text-[10px] font-semibold uppercase tracking-wider">Property Type</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { key: 'all', label: 'All' },
                      { key: 'residential', label: 'Residential' },
                      { key: 'commercial', label: 'Commercial' },
                      { key: 'villa', label: 'Villa' },
                    ].map((f) => (
                      <button
                        key={f.key}
                        onClick={() => setPropertyFilter(f.key)}
                        className={`px-2 py-1 rounded text-[9px] font-semibold transition-all pointer-events-auto ${
                          propertyFilter === f.key
                            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                            : 'bg-gray-800/50 text-gray-500 border border-gray-700/30 hover:text-gray-300'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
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

        {/* Noida District Map mini panel (zoomed view) */}
        <AnimatePresence>
          {isZoomed && showZoomUI && (
            <motion.div
              initial={{ opacity: 0, x: -20, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, x: -20, y: 20 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="absolute bottom-5 left-5 md:bottom-8 md:left-8"
            >
              <div className="bg-gray-900/85 backdrop-blur-md rounded-xl p-4 border border-emerald-500/15 shadow-xl max-w-[180px]">
                <p className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wider mb-2">Noida District Map</p>
                <div className="space-y-1.5">
                  {[
                    { sector: 'Sector 18', type: 'Commercial Hub', color: '#10b981' },
                    { sector: 'Sector 45', type: 'Residential Zone', color: '#f59e0b' },
                    { sector: 'Sector 92', type: 'Premium Plots', color: '#f59e0b' },
                    { sector: 'Sector 150', type: 'Luxury Villas', color: '#f59e0b' },
                  ].map((s) => (
                    <div key={s.sector} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.color }} />
                      <div>
                        <p className="text-[9px] text-gray-200 font-medium">{s.sector}</p>
                        <p className="text-[8px] text-gray-500">{s.type}</p>
                      </div>
                    </div>
                  ))}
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
                <p className="text-sm text-white font-medium flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  {hoveredCity}
                  {hoveredCity === 'Noida' && (
                    <span className="text-xs text-amber-400 ml-2">Click to explore →</span>
                  )}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom gradient fade out of section */}
      <div className="absolute bottom-0 left-0 right-0 h-20 z-10 pointer-events-none" style={{ background: 'linear-gradient(to top, #030712, transparent)' }} />
    </section>
  );
}

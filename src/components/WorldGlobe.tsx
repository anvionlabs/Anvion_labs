import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface Marker {
  id: string;
  name: string;
  role: string;
  country: string;
  flag?: string;
  ping?: string;
  lat: number;
  lon: number;
  isPrimary?: boolean;
}

interface ArcRoute {
  from: [number, number];
  to: [number, number];
  altitude: number;
  speed: number;
}

const ARC_ROUTES: ArcRoute[] = [
  { from: [20.59, 78.96], to: [51.5, -0.12], altitude: 0.24, speed: 0.35 },
  { from: [20.59, 78.96], to: [1.35, 103.82], altitude: 0.16, speed: 0.45 },
  { from: [51.5, -0.12], to: [37.77, -122.42], altitude: 0.28, speed: 0.3 },
  { from: [25.2, 55.27], to: [-1.29, 36.82], altitude: 0.18, speed: 0.42 },
  { from: [52.52, 13.4], to: [25.2, 55.27], altitude: 0.2, speed: 0.38 },
];

const MARKERS: Marker[] = [
  { id: "india", name: "Priya K.", role: "Nova Agency", country: "India", flag: "🇮🇳", ping: "24ms", lat: 20.59, lon: 78.96, isPrimary: true },
  { id: "uk", name: "Sarah L.", role: "Bloom Digital", country: "United Kingdom", flag: "🇬🇧", ping: "38ms", lat: 51.5, lon: -0.12 },
  { id: "us", name: "David M.", role: "Vertex Tech", country: "United States", flag: "🇺🇸", ping: "42ms", lat: 37.77, lon: -122.42 },
  { id: "uae", name: "Tariq H.", role: "Crescent AI", country: "UAE", flag: "🇦🇪", ping: "29ms", lat: 25.2, lon: 55.27 },
  { id: "kenya", name: "Amina O.", role: "Apex Systems", country: "Kenya", flag: "🇰🇪", ping: "55ms", lat: -1.29, lon: 36.82 },
  { id: "singapore", name: "Kenji W.", role: "Nexus Labs", country: "Singapore", flag: "🇸🇬", ping: "31ms", lat: 1.35, lon: 103.82 },
  { id: "germany", name: "Lukas B.", role: "Kinetics Gmbh", country: "Germany", flag: "🇩🇪", ping: "35ms", lat: 52.52, lon: 13.4 },
];

function latLonToVector(lat: number, lon: number): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = lon * (Math.PI / 180);
  return [
    Math.sin(phi) * Math.sin(theta),
    -Math.cos(phi),
    Math.sin(phi) * Math.cos(theta),
  ];
}

// ─────────────────────────────────────────────────
// HIGH-DETAIL CONTINENT POLYGONS  [lon, lat]
// Each polygon traced carefully along real coastlines
// ─────────────────────────────────────────────────
const CONTINENTS: [number, number][][] = [
  // ── AFRICA ──
  [
    [-17.5, 14.7], [-17.4, 16.0], [-16.5, 17.1], [-16.0, 18.5], [-16.2, 20.1],
    [-15.0, 21.5], [-13.0, 23.5], [-13.0, 26.0], [-10.0, 29.0], [-8.7, 30.4],
    [-5.9, 32.0], [-2.9, 35.0], [-1.3, 35.8], [0.0, 36.0], [3.0, 37.1],
    [5.0, 36.8], [8.0, 37.0], [9.5, 37.3], [10.5, 37.0], [11.0, 37.1],
    [11.6, 33.2], [12.0, 32.8], [15.0, 32.4], [20.0, 32.0], [23.0, 32.0],
    [25.1, 31.5], [28.0, 31.1], [30.0, 31.5], [32.5, 31.3], [34.2, 31.3],
    [34.9, 29.5], [35.8, 28.0], [36.9, 25.0], [38.5, 21.5], [39.5, 18.5],
    [40.0, 16.0], [42.0, 14.5], [43.0, 12.5], [43.5, 11.5], [45.0, 12.0],
    [47.0, 11.5], [49.0, 11.6], [50.5, 11.0], [51.4, 10.5], [51.0, 8.0],
    [48.0, 5.0], [46.0, 2.5], [44.0, 1.5], [42.0, -1.0], [41.0, -2.0],
    [40.5, -4.5], [39.5, -6.5], [39.3, -8.0], [40.0, -10.5], [40.5, -12.0],
    [40.4, -14.5], [40.6, -15.5], [39.0, -17.0], [36.5, -18.5], [35.5, -21.0],
    [35.0, -24.0], [33.0, -26.5], [32.0, -28.5], [30.0, -30.5], [28.5, -32.0],
    [27.0, -33.5], [25.5, -34.0], [23.0, -34.5], [20.0, -34.8], [18.5, -34.8],
    [18.0, -33.5], [17.0, -32.0], [15.5, -29.0], [13.5, -25.5], [12.0, -22.0],
    [12.0, -18.0], [11.8, -15.5], [12.0, -12.5], [12.5, -8.5], [12.5, -6.0],
    [12.0, -4.5], [11.5, -3.5], [10.5, -2.0], [9.5, -1.0], [9.0, 1.0],
    [9.5, 2.5], [9.8, 4.0], [8.5, 4.5], [7.0, 4.5], [5.0, 5.5],
    [3.5, 6.3], [2.7, 6.3], [1.0, 6.0], [0.0, 5.5], [-2.5, 5.0],
    [-5.0, 5.5], [-7.5, 5.0], [-8.5, 5.5], [-10.0, 6.5], [-11.0, 7.0],
    [-13.0, 8.5], [-14.5, 9.5], [-15.5, 11.0], [-16.5, 12.5], [-17.0, 13.5],
  ],
  // ── MADAGASCAR ──
  [
    [43.2, -12.0], [46.0, -12.2], [49.5, -13.5], [50.0, -16.0],
    [49.5, -18.0], [48.5, -20.5], [47.0, -23.0], [45.0, -25.5],
    [44.0, -25.0], [43.5, -22.5], [43.8, -19.0], [43.5, -16.0],
  ],
  // ── EUROPE (mainland) ──
  [
    [-9.5, 37.0], [-9.0, 38.7], [-8.5, 39.5], [-9.0, 40.0], [-8.5, 42.0],
    [-9.3, 43.0], [-8.0, 43.8], [-3.5, 43.5], [-1.8, 43.4], [0.0, 42.7],
    [3.0, 43.3], [3.5, 43.0], [5.0, 43.3], [6.5, 43.0], [7.5, 43.7],
    [9.5, 44.0], [10.5, 44.0], [12.5, 44.2], [13.5, 43.6], [14.0, 42.5],
    [15.0, 42.0], [15.5, 40.5], [16.5, 40.0], [16.0, 38.5], [15.7, 38.0],
    [16.5, 38.2], [17.0, 39.0], [18.5, 40.2], [18.5, 39.5], [18.0, 38.0],
    [19.5, 39.5], [20.0, 39.8], [19.5, 40.5], [20.0, 41.5], [21.0, 40.8],
    [23.5, 38.0], [24.5, 38.0], [26.0, 40.0], [28.0, 41.0], [29.0, 41.0],
    [30.5, 42.0], [32.0, 42.0], [34.0, 42.0], [37.0, 44.5], [40.0, 44.0],
    [44.0, 42.0], [46.0, 42.0], [50.0, 45.0], [50.0, 47.0], [48.0, 48.0],
    [45.0, 50.0], [40.0, 52.0], [38.0, 54.0], [35.0, 55.0], [32.0, 55.0],
    [30.0, 57.0], [28.0, 57.5], [25.0, 58.0], [24.0, 59.5], [22.5, 60.0],
    [21.0, 59.5], [19.0, 58.0], [18.0, 56.5], [16.0, 56.0], [14.5, 55.5],
    [13.0, 55.0], [12.5, 56.0], [10.5, 57.5], [8.5, 57.0], [8.0, 55.0],
    [7.0, 53.5], [5.0, 53.5], [4.0, 52.0], [3.5, 51.5], [1.5, 51.0],
    [2.0, 50.5], [4.0, 50.0], [6.0, 50.0], [6.0, 49.0], [8.0, 48.5],
    [7.5, 47.5], [6.0, 46.5], [5.5, 46.0], [3.0, 46.5], [1.0, 46.0],
    [-1.0, 46.0], [-1.5, 44.5], [-1.0, 43.5], [-2.0, 43.5],
  ],
  // ── SCANDINAVIA & FINLAND ──
  [
    [5.0, 58.5], [5.3, 60.5], [5.5, 62.0], [6.5, 63.0], [8.0, 63.5],
    [10.5, 64.5], [12.0, 66.0], [14.0, 67.5], [15.0, 69.0], [16.0, 69.3],
    [18.0, 69.0], [20.0, 69.5], [23.0, 70.0], [25.5, 71.0], [27.0, 71.2],
    [28.0, 70.5], [30.0, 70.0], [29.5, 69.0], [30.0, 67.0], [29.0, 66.0],
    [28.0, 64.5], [26.0, 63.0], [25.0, 61.5], [24.0, 60.0], [22.5, 60.0],
    [21.0, 59.5], [19.0, 58.0], [18.0, 56.5], [16.0, 56.0], [14.0, 56.0],
    [12.5, 56.5], [12.0, 57.5], [11.0, 58.5], [10.5, 59.0], [9.0, 58.5],
    [7.5, 58.0],
  ],
  // ── UNITED KINGDOM ──
  [
    [-5.7, 50.0], [-3.5, 50.2], [-1.0, 50.8], [1.0, 51.0], [1.5, 51.8],
    [0.5, 52.5], [0.0, 53.0], [-0.5, 53.5], [-1.0, 54.0], [-2.5, 55.0],
    [-3.0, 56.0], [-4.0, 57.5], [-3.0, 58.5], [-5.0, 58.5], [-5.5, 57.5],
    [-5.0, 56.5], [-5.5, 55.5], [-4.8, 54.5], [-5.0, 53.5], [-3.0, 53.0],
    [-4.5, 52.5], [-5.0, 51.5],
  ],
  // ── IRELAND ──
  [
    [-10.0, 51.5], [-9.5, 52.5], [-10.0, 53.5], [-9.5, 54.0],
    [-8.0, 55.0], [-7.5, 55.3], [-6.0, 54.5], [-6.0, 53.5],
    [-6.5, 52.5], [-7.5, 52.0], [-9.5, 51.5],
  ],
  // ── ICELAND ──
  [
    [-22.0, 63.5], [-20.0, 63.5], [-18.0, 64.0], [-15.0, 65.5],
    [-14.0, 66.0], [-16.0, 66.5], [-19.0, 66.5], [-22.0, 66.0],
    [-24.0, 65.0], [-23.0, 64.0],
  ],
  // ── ARABIAN PENINSULA ──
  [
    [34.8, 29.5], [36.0, 28.0], [37.5, 25.0], [38.5, 22.0], [42.5, 16.5],
    [43.5, 12.5], [45.0, 12.5], [48.0, 14.0], [51.5, 16.5], [53.0, 17.0],
    [55.0, 17.0], [56.0, 20.0], [56.5, 22.5], [56.0, 24.5], [55.0, 26.0],
    [51.5, 25.5], [50.5, 26.0], [50.0, 27.0], [48.0, 29.5], [47.5, 30.0],
    [46.5, 29.5], [44.0, 29.5], [42.0, 31.5], [40.0, 31.5], [36.5, 31.0],
  ],
  // ── INDIA + SRI LANKA ──
  [
    [67.0, 24.0], [66.5, 25.5], [68.0, 28.0], [70.0, 30.5], [71.0, 31.5],
    [73.0, 33.5], [74.5, 34.5], [76.0, 35.0], [77.5, 35.5], [80.0, 34.5],
    [82.0, 32.0], [84.0, 30.5], [86.0, 28.5], [88.0, 28.0], [89.0, 26.5],
    [92.0, 26.0], [92.5, 24.0], [92.5, 22.5], [92.0, 21.0], [90.0, 22.0],
    [89.0, 22.0], [88.0, 22.0], [87.0, 21.5], [86.5, 20.0], [85.5, 19.5],
    [84.0, 18.5], [82.5, 17.0], [81.0, 15.5], [80.0, 13.5], [80.0, 11.5],
    [79.5, 10.0], [78.5, 8.5], [77.5, 8.0], [76.0, 9.0], [75.0, 10.0],
    [74.5, 11.5], [74.0, 13.0], [73.5, 15.5], [73.0, 17.5], [72.5, 19.0],
    [72.0, 21.0], [70.0, 22.5], [68.5, 23.5],
  ],
  // ── SRI LANKA ──
  [
    [79.5, 10.0], [80.5, 9.5], [82.0, 7.5], [81.5, 6.0],
    [80.0, 6.0], [79.5, 7.5], [79.7, 9.0],
  ],
  // ── EAST ASIA (China, Korea, Mongolia) ──
  [
    [73.0, 40.0], [75.0, 42.0], [80.0, 43.0], [83.0, 45.0], [87.0, 49.0],
    [90.0, 50.0], [95.0, 50.0], [98.0, 50.0], [100.0, 48.0], [105.0, 48.0],
    [108.0, 47.5], [112.0, 45.0], [116.0, 47.0], [119.0, 50.0], [117.0, 53.0],
    [120.0, 53.5], [125.0, 53.0], [127.0, 50.5], [130.0, 48.5], [131.0, 47.5],
    [131.5, 43.0], [130.0, 42.5], [129.5, 41.0], [129.0, 39.0], [127.5, 38.5],
    [127.0, 37.0], [126.5, 35.0], [126.0, 34.0], [124.0, 33.0], [122.0, 31.5],
    [121.5, 30.5], [121.0, 28.0], [120.0, 26.5], [118.5, 24.5], [117.0, 23.5],
    [115.0, 22.5], [112.0, 21.5], [110.0, 20.5], [109.0, 18.5], [108.5, 19.0],
    [108.0, 21.5], [107.0, 21.5], [106.5, 22.5], [105.0, 23.5], [103.0, 22.5],
    [100.5, 21.5], [99.0, 21.5], [98.0, 24.0], [97.5, 28.0], [92.5, 28.0],
    [88.0, 28.0], [85.0, 28.5], [81.0, 30.5], [79.0, 32.5], [77.5, 35.5],
    [76.0, 35.5], [74.5, 37.0], [73.5, 39.0],
  ],
  // ── RUSSIA / SIBERIA ──
  [
    [28.0, 70.5], [32.0, 70.0], [38.0, 68.0], [42.0, 67.0], [45.0, 68.0],
    [50.0, 68.5], [55.0, 68.8], [60.0, 69.0], [65.0, 68.0], [70.0, 68.5],
    [73.0, 69.0], [75.0, 72.0], [80.0, 73.5], [85.0, 74.0], [90.0, 74.0],
    [95.0, 76.0], [100.0, 76.5], [105.0, 73.0], [110.0, 73.5], [115.0, 73.5],
    [120.0, 73.0], [125.0, 72.5], [130.0, 73.0], [140.0, 72.0], [145.0, 72.0],
    [150.0, 70.0], [155.0, 71.0], [160.0, 69.5], [165.0, 68.0], [168.0, 65.5],
    [170.0, 63.0], [172.0, 60.0], [175.0, 60.5], [178.0, 63.0], [180.0, 64.0],
    [180.0, 60.0], [172.0, 57.0], [165.0, 59.0], [160.0, 58.0], [156.0, 56.0],
    [153.0, 55.0], [150.0, 54.0], [146.0, 51.0], [143.0, 49.0], [140.0, 48.0],
    [136.0, 47.0], [133.0, 48.0], [131.0, 48.5], [127.0, 51.0], [120.0, 53.5],
    [117.0, 53.0], [119.0, 50.0], [116.0, 47.0], [112.0, 45.0], [108.0, 47.5],
    [105.0, 48.0], [100.0, 48.0], [98.0, 50.0], [95.0, 50.0], [90.0, 50.0],
    [87.0, 49.0], [83.0, 45.0], [80.0, 43.0], [75.0, 42.0], [73.0, 40.0],
    [68.0, 41.0], [66.0, 43.0], [62.0, 44.0], [58.0, 45.5], [55.0, 47.0],
    [52.0, 46.5], [50.0, 45.0], [48.0, 47.0], [46.0, 48.5], [42.0, 48.0],
    [40.0, 49.0], [38.0, 50.0], [35.0, 52.0], [32.0, 54.0], [30.0, 56.0],
    [28.0, 57.5], [27.0, 59.0], [28.0, 61.0], [30.0, 65.0], [30.0, 68.0],
    [29.0, 69.5],
  ],
  // ── JAPAN (main islands) ──
  [
    [130.0, 31.0], [131.0, 33.5], [132.0, 34.0], [133.0, 33.5],
    [134.5, 34.3], [135.5, 35.0], [137.0, 35.5], [140.0, 36.0],
    [140.5, 38.0], [140.0, 39.5], [139.5, 40.0], [140.5, 41.5],
    [141.0, 43.0], [145.0, 43.5], [145.5, 44.5], [143.0, 45.5],
    [142.0, 45.0], [141.5, 43.5], [141.0, 42.0], [140.5, 39.5],
    [140.0, 37.0], [137.0, 34.5], [135.0, 34.0], [133.0, 32.5],
  ],
  // ── SOUTHEAST ASIA (Indochina) ──
  [
    [97.5, 28.0], [98.0, 24.0], [99.0, 21.5], [100.0, 20.0], [101.0, 17.5],
    [101.0, 15.0], [100.5, 14.0], [100.0, 13.5], [100.5, 11.0], [101.0, 7.0],
    [104.0, 1.5], [104.5, 3.0], [103.5, 4.5], [103.0, 5.0], [102.0, 6.0],
    [100.5, 7.0], [99.0, 9.0], [98.5, 10.5], [98.0, 14.0], [97.5, 16.5],
    [96.0, 19.0], [95.0, 21.0], [93.0, 22.0], [92.5, 24.0],
  ],
  // ── INDONESIA (Sumatra, Java, Borneo, Sulawesi, Papua) ──
  [
    [95.5, 5.5], [97.0, 5.0], [98.5, 3.5], [100.0, 2.0], [102.0, 0.5],
    [104.0, -1.0], [105.0, -2.5], [106.0, -5.5], [106.0, -6.5], [107.5, -7.0],
    [110.5, -7.5], [112.5, -8.0], [114.5, -8.5], [116.0, -8.5], [117.5, -8.5],
    [119.0, -8.5], [120.5, -9.5], [122.0, -8.5], [124.0, -9.0], [125.5, -8.5],
    [127.0, -7.5], [128.5, -6.0], [128.5, -3.5], [130.0, -2.5], [132.0, -2.0],
    [134.5, -2.0], [137.0, -2.5], [140.5, -3.0], [141.0, -5.0], [141.0, -8.5],
    [140.0, -9.0], [138.0, -8.0], [134.0, -6.0], [131.0, -4.5], [128.0, -3.5],
    [125.0, -5.5], [122.0, -5.5], [120.0, -5.0], [118.0, -3.5], [117.0, -2.0],
    [116.0, -1.0], [117.0, 1.0], [118.0, 3.0], [118.0, 4.5], [117.0, 6.0],
    [116.0, 7.0], [114.0, 5.0], [112.0, 2.0], [110.0, 1.5], [109.0, 1.5],
    [108.0, 2.5], [106.0, 2.0], [105.0, 3.0], [104.5, 3.0], [104.0, 1.5],
    [103.0, 2.0], [101.0, 3.5], [99.0, 4.5],
  ],
  // ── AUSTRALIA ──
  [
    [114.0, -22.0], [114.0, -25.0], [113.5, -26.5], [114.5, -29.0],
    [115.0, -32.0], [115.5, -34.0], [117.0, -35.0], [119.0, -34.5],
    [121.5, -34.0], [124.0, -33.0], [127.5, -33.0], [130.0, -32.0],
    [132.0, -32.5], [134.0, -34.0], [136.0, -35.5], [137.0, -36.0],
    [139.0, -36.5], [140.5, -37.0], [142.0, -38.5], [145.0, -38.5],
    [147.0, -38.5], [149.5, -37.5], [150.5, -36.0], [152.0, -34.0],
    [153.0, -31.0], [153.5, -28.5], [153.0, -26.0], [151.0, -24.0],
    [149.0, -21.0], [147.0, -19.5], [146.0, -18.0], [145.5, -16.5],
    [145.0, -15.0], [143.5, -14.5], [141.5, -13.0], [139.0, -11.5],
    [136.5, -12.0], [135.0, -12.5], [133.0, -12.0], [131.0, -12.5],
    [129.5, -14.5], [128.0, -15.0], [126.5, -14.0], [125.0, -14.5],
    [124.0, -16.0], [122.5, -17.0], [121.5, -18.5], [119.5, -20.0],
    [117.5, -20.0], [115.5, -21.0],
  ],
  // ── NEW ZEALAND ──
  [
    [172.5, -34.5], [174.0, -35.5], [175.5, -37.0], [176.5, -38.0],
    [178.0, -37.5], [177.0, -39.0], [176.5, -40.0], [175.0, -41.5],
    [174.0, -41.5], [173.0, -40.5], [172.5, -39.5], [172.0, -38.5],
    [172.5, -37.0],
  ],
  [
    [166.5, -46.0], [168.0, -46.5], [170.0, -46.0], [171.5, -44.5],
    [172.5, -43.5], [173.5, -42.5], [173.0, -41.5], [171.0, -42.0],
    [169.5, -43.0], [168.0, -44.0], [167.0, -44.5],
  ],
  // ── NORTH AMERICA (Canada, US, Mexico) ──
  [
    [-168.0, 65.5], [-166.0, 66.0], [-164.0, 66.5], [-162.0, 65.0],
    [-160.0, 63.0], [-156.0, 61.0], [-152.0, 60.0], [-148.0, 60.0],
    [-143.0, 60.0], [-140.0, 60.0], [-137.0, 59.0], [-136.0, 58.5],
    [-134.0, 56.5], [-130.0, 55.0], [-130.0, 54.5], [-133.0, 54.0],
    [-132.0, 52.5], [-128.0, 51.0], [-126.5, 49.5], [-124.5, 48.5],
    [-124.0, 46.0], [-124.5, 43.0], [-124.0, 41.0], [-122.5, 38.0],
    [-120.0, 35.0], [-118.0, 34.0], [-117.0, 32.5], [-115.0, 32.0],
    [-113.0, 31.0], [-111.0, 31.5], [-108.0, 31.5], [-106.5, 31.8],
    [-105.0, 30.0], [-104.0, 29.5], [-103.0, 29.0], [-101.0, 29.5],
    [-100.0, 28.5], [-97.5, 26.0], [-97.0, 25.5], [-97.5, 24.0],
    [-96.0, 22.0], [-95.0, 20.0], [-93.0, 18.5], [-91.0, 18.5],
    [-90.0, 16.0], [-87.5, 15.5], [-86.0, 15.0], [-84.0, 14.5],
    [-83.5, 12.0], [-83.0, 10.0], [-82.5, 8.5], [-80.0, 8.0],
    [-78.0, 8.5], [-77.5, 7.5], [-77.0, 8.0], [-78.0, 9.5],
    [-80.0, 9.5], [-82.0, 9.5], [-83.0, 10.5], [-84.5, 11.0],
    [-85.0, 13.0], [-87.0, 14.0], [-88.0, 16.0], [-89.0, 17.5],
    [-91.0, 19.0], [-91.5, 20.0], [-90.0, 21.5], [-87.5, 21.5],
    [-87.0, 22.0], [-89.5, 25.5], [-88.0, 28.5], [-85.0, 29.5],
    [-84.5, 30.0], [-82.5, 30.0], [-81.5, 31.0], [-80.5, 32.0],
    [-79.0, 33.0], [-77.0, 35.5], [-75.5, 36.0], [-75.5, 37.5],
    [-76.0, 39.0], [-75.0, 39.5], [-74.5, 40.5], [-72.0, 41.0],
    [-70.0, 42.0], [-67.0, 44.5], [-66.0, 44.5], [-64.5, 44.0],
    [-65.0, 43.5], [-66.5, 43.5], [-68.0, 44.5], [-70.0, 43.5],
    [-71.0, 42.5], [-71.0, 41.5], [-72.0, 41.0], [-73.5, 40.5],
    [-74.0, 40.5], [-74.5, 39.5], [-76.0, 38.5], [-76.5, 38.0],
    [-76.0, 37.5], [-77.0, 36.5], [-79.0, 34.5], [-80.5, 32.0],
    // back up the east coast to Canada
    [-65.0, 45.0], [-64.0, 46.0], [-61.0, 46.5], [-60.0, 47.0],
    [-60.5, 49.0], [-57.0, 50.0], [-56.0, 48.5], [-55.0, 47.5],
    [-53.0, 47.0], [-52.5, 47.5], [-53.5, 48.5], [-55.5, 51.5],
    [-56.5, 53.0], [-58.0, 55.0], [-60.0, 56.5], [-62.0, 58.0],
    [-65.0, 60.0], [-68.0, 61.5], [-71.0, 62.5], [-75.0, 63.0],
    [-78.0, 63.5], [-80.0, 63.0], [-82.0, 62.5], [-84.0, 62.0],
    [-86.0, 63.5], [-88.0, 64.0], [-90.0, 64.0], [-92.0, 63.5],
    [-94.0, 63.0], [-95.0, 62.0], [-95.0, 60.0], [-94.0, 58.5],
    [-92.0, 57.0], [-89.0, 56.5], [-87.0, 56.0], [-85.0, 55.5],
    [-82.0, 55.0], [-80.0, 55.5], [-78.0, 55.0], [-79.0, 57.0],
    [-80.0, 58.5], [-82.0, 60.0], [-85.0, 62.0], [-87.0, 64.5],
    [-90.0, 67.0], [-93.0, 68.5], [-96.0, 68.0], [-98.0, 67.5],
    [-100.0, 68.0], [-105.0, 68.0], [-108.0, 68.5], [-112.0, 68.0],
    [-115.0, 68.5], [-118.0, 69.5], [-120.0, 70.0], [-125.0, 70.5],
    [-130.0, 70.0], [-135.0, 69.5], [-138.0, 69.0], [-140.0, 69.5],
    [-143.0, 70.0], [-148.0, 70.5], [-152.0, 71.0], [-155.0, 71.5],
    [-160.0, 71.5], [-164.0, 71.0], [-168.0, 68.0],
  ],
  // ── GREENLAND ──
  [
    [-52.0, 60.0], [-48.0, 60.5], [-44.0, 60.0], [-42.0, 61.0],
    [-40.0, 62.0], [-38.0, 65.0], [-33.0, 67.0], [-28.0, 70.0],
    [-22.0, 72.0], [-18.0, 74.0], [-18.0, 76.5], [-20.0, 78.0],
    [-22.0, 80.0], [-28.0, 81.5], [-35.0, 83.0], [-42.0, 83.5],
    [-50.0, 82.5], [-55.0, 81.0], [-58.0, 78.0], [-60.0, 76.0],
    [-62.0, 74.0], [-60.0, 72.0], [-56.0, 70.0], [-54.0, 68.0],
    [-52.0, 66.0], [-50.0, 64.0], [-48.0, 62.0], [-50.0, 61.0],
  ],
  // ── SOUTH AMERICA ──
  [
    [-77.0, 8.0], [-75.0, 7.0], [-73.0, 7.0], [-72.0, 8.0], [-70.0, 8.0],
    [-67.0, 8.5], [-65.0, 10.5], [-63.0, 10.5], [-61.0, 10.5],
    [-60.0, 9.0], [-58.5, 7.0], [-57.0, 6.0], [-55.0, 6.0],
    [-53.0, 5.0], [-51.5, 4.0], [-51.0, 2.5], [-50.0, 1.5],
    [-49.0, 0.0], [-48.5, -1.5], [-44.5, -2.5], [-42.0, -3.0],
    [-40.0, -3.5], [-37.5, -5.0], [-35.5, -6.5], [-35.0, -8.0],
    [-34.5, -10.0], [-35.0, -12.0], [-37.0, -13.5], [-38.5, -13.5],
    [-39.0, -15.0], [-39.5, -17.5], [-40.0, -20.0], [-41.0, -22.0],
    [-42.0, -23.0], [-44.0, -23.5], [-46.5, -24.0], [-48.5, -25.5],
    [-48.5, -27.5], [-49.0, -29.0], [-50.0, -30.5], [-51.5, -31.0],
    [-52.0, -32.5], [-53.5, -33.5], [-55.0, -34.0], [-56.5, -35.0],
    [-57.5, -35.5], [-58.5, -34.5], [-59.0, -36.0], [-60.5, -38.0],
    [-62.0, -39.0], [-63.5, -40.0], [-65.0, -42.0], [-65.5, -43.5],
    [-67.0, -46.0], [-67.5, -48.0], [-68.5, -50.0], [-69.5, -51.5],
    [-70.5, -52.5], [-72.0, -54.0], [-73.0, -53.5], [-72.5, -51.5],
    [-72.0, -49.5], [-71.5, -47.0], [-72.0, -44.5], [-72.5, -42.0],
    [-73.5, -40.0], [-73.0, -37.5], [-72.0, -34.0], [-71.5, -30.0],
    [-71.0, -27.0], [-70.5, -24.0], [-70.0, -20.0], [-70.0, -18.0],
    [-71.0, -15.0], [-75.0, -14.5], [-76.0, -12.0], [-77.0, -10.0],
    [-78.0, -7.0], [-79.5, -5.0], [-80.0, -3.0], [-80.5, -1.0],
    [-80.0, 0.5], [-79.5, 1.5], [-78.5, 3.0], [-77.5, 5.5],
  ],
  // ── CUBA ──
  [
    [-85.0, 21.5], [-83.0, 22.5], [-81.5, 23.0], [-79.5, 23.0],
    [-77.5, 20.0], [-77.0, 19.5], [-78.5, 19.5], [-81.0, 20.0],
    [-83.0, 21.0],
  ],
  // ── ALASKA (Kamchatka side wrap) ──
  [
    [-168.0, 65.5], [-170.0, 64.0], [-170.0, 60.0], [-168.0, 58.0],
    [-165.0, 56.0], [-162.0, 55.0], [-160.0, 56.0], [-158.0, 57.0],
    [-156.0, 57.5], [-153.0, 58.0], [-152.0, 60.0], [-154.0, 60.0],
    [-157.0, 60.0], [-160.0, 61.0], [-163.0, 63.0], [-166.0, 65.0],
  ],
  // ── PHILIPPINES ──
  [
    [117.0, 7.5], [119.0, 10.0], [121.0, 13.0], [122.5, 14.5],
    [124.0, 17.0], [122.0, 18.5], [120.5, 18.0], [119.5, 16.0],
    [120.0, 14.0], [121.5, 12.0], [122.0, 10.0], [121.0, 7.5],
    [120.0, 5.5], [119.0, 6.0],
  ],
  // ── TAIWAN ──
  [
    [120.5, 22.0], [121.5, 23.0], [122.0, 25.0], [121.0, 25.5],
    [120.0, 24.0], [120.0, 22.5],
  ],
];

function isPointInPolygon(point: [number, number], vs: [number, number][]) {
  const x = point[0], y = point[1];
  let inside = false;
  for (let i = 0, j = vs.length - 1; i < vs.length; j = i++) {
    const xi = vs[i][0], yi = vs[i][1];
    const xj = vs[j][0], yj = vs[j][1];
    const intersect = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

// Pre-generate world dots at module level — run once only
function generateWorldDots(): [number, number][] {
  const dots: [number, number][] = [];
  const latStep = 3;  // finer grid for accurate shape

  for (let lat = -60; lat <= 75; lat += latStep) {
    // Adjust longitude step based on latitude (Mercator correction)
    const lonStep = latStep / Math.max(0.3, Math.cos(lat * Math.PI / 180));
    for (let lon = -180; lon <= 180; lon += lonStep) {
      for (const poly of CONTINENTS) {
        if (isPointInPolygon([lon, lat], poly)) {
          dots.push([lat, lon]);
          break;
        }
      }
    }
  }
  return dots;
}

const WORLD_DOTS = generateWorldDots();

// Pre-compute dot phi/theta for projection (avoid recalc each frame)
const DOT_PRECOMPUTED = WORLD_DOTS.map(([lat, lon]) => {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = lon * (Math.PI / 180);
  return {
    sinPhi: Math.sin(phi),
    cosPhi: Math.cos(phi),
    sinTheta: Math.sin(theta),
    cosTheta: Math.cos(theta),
  };
});

// ─────────────────────────────────────────────────
// BACKGROUND SPACE PARTICLES / STARS
// Precomputed for zero runtime allocation
// ─────────────────────────────────────────────────
interface StarParticle {
  xRel: number;
  yRel: number;
  r: number;
  speed: number;
  phase: number;
  baseAlpha: number;
}

const BACKGROUND_STARS: StarParticle[] = Array.from({ length: 48 }, (_, i) => {
  const angle = (i / 48) * Math.PI * 2 + ((i * 19) % 7) * 0.15;
  const dist = 0.92 + (((i * 37) % 40) / 100) * 0.42; // distance factor 0.92 to 1.34 of radius
  return {
    xRel: Math.cos(angle) * dist,
    yRel: Math.sin(angle) * dist,
    r: 0.75 + ((i * 13) % 15) / 10, // 0.75 to 2.2px
    speed: 1.4 + ((i * 17) % 20) / 10,
    phase: (i * 29) % 10,
    baseAlpha: 0.18 + ((i * 23) % 35) / 100,
  };
});

// Fixed alpha arrays to avoid allocation during render
const dotBucket0: [number, number, number][] = [];
const dotBucket1: [number, number, number][] = [];
const dotBucket2: [number, number, number][] = [];
const dotBucket3: [number, number, number][] = [];

interface WorldGlobeProps {
  className?: string;
  size?: number;
}

export const WorldGlobe = ({ className, size = 480 }: WorldGlobeProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeMarker, setActiveMarker] = useState<Marker>(MARKERS[0]);
  const activeMarkerRef = useRef<Marker>(MARKERS[0]);
  const [hoveredMarker, setHoveredMarker] = useState<Marker | null>(null);

  const rotationRef = useRef<number>(-0.6);
  const velocityRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const startXRef = useRef<number>(0);
  const startYRef = useRef<number>(0);
  const lastXRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const startRotationRef = useRef<number>(0);
  const autoRotateRef = useRef<boolean>(true);
  const targetRotationRef = useRef<number | null>(null);
  const isAnimatingToTargetRef = useRef<boolean>(false);
  const resumeTimerRef = useRef<NodeJS.Timeout | null>(null);

  const pulseTimeRef = useRef<number>(0);
  const isVisibleRef = useRef<boolean>(true);

  // Pause canvas when off-screen for major perf gain
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Keep activeMarkerRef in sync without restarting canvas render loop
  useEffect(() => {
    activeMarkerRef.current = activeMarker;
  }, [activeMarker]);

  // Smoothly focus on a marker
  const handleSelectMarker = (m: Marker) => {
    setActiveMarker(m);
    // Shortest path rotation to bring marker to center
    const targetRot = -m.lon * (Math.PI / 180);
    const diff = (targetRot - rotationRef.current) % (Math.PI * 2);
    const shortestDiff = ((diff + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    targetRotationRef.current = rotationRef.current + shortestDiff;
    isAnimatingToTargetRef.current = true;
    velocityRef.current = 0;
    autoRotateRef.current = false;

    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      autoRotateRef.current = true;
    }, 5000);
  };

  // Auto-cycle active marker every 6 seconds if not manually interacting
  useEffect(() => {
    const timer = setInterval(() => {
      if (isDraggingRef.current || isAnimatingToTargetRef.current) return;
      setActiveMarker((prev) => {
        const idx = MARKERS.findIndex((m) => m.id === prev.id);
        return MARKERS[(idx + 1) % MARKERS.length];
      });
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let lastTime: number | null = null;
    const ROTATION_SPEED = 0.55;

    const render = (now: number) => {
      animId = requestAnimationFrame(render);
      if (!isVisibleRef.current) {
        lastTime = null;
        return;
      }
      if (lastTime === null) {
        lastTime = now;
        return;
      }
      const elapsed = now - lastTime;
      const dt = Math.min(0.04, elapsed / 1000);
      lastTime = now;

      // Inertia & target navigation physics
      if (isAnimatingToTargetRef.current && targetRotationRef.current !== null) {
        const diff = targetRotationRef.current - rotationRef.current;
        rotationRef.current += diff * 0.08;
        if (Math.abs(diff) < 0.001) {
          rotationRef.current = targetRotationRef.current;
          isAnimatingToTargetRef.current = false;
        }
      } else if (!isDraggingRef.current) {
        if (Math.abs(velocityRef.current) > 0.00005) {
          rotationRef.current += velocityRef.current * (dt * 1000);
          velocityRef.current *= Math.pow(0.92, dt * 60);
        } else if (autoRotateRef.current) {
          rotationRef.current += ROTATION_SPEED * dt;
        }
      }

      pulseTimeRef.current += 3.2 * dt;

      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth || size;
      const height = canvas.clientHeight || size;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const radius = (Math.min(width, height) / 2) * 0.80;
      const tilt = 0.18;
      const sinTilt = Math.sin(tilt);
      const cosTilt = Math.cos(tilt);
      const rotation = rotationRef.current;

      const sinRot = Math.sin(rotation);
      const cosRot = Math.cos(rotation);

      const project = (lat: number, lon: number): [number, number, number] => {
        const phi = (90 - lat) * (Math.PI / 180);
        const lambda = lon * (Math.PI / 180) + rotation;
        const sinPhi = Math.sin(phi);
        const cosPhi = Math.cos(phi);
        const x0 = radius * sinPhi * Math.sin(lambda);
        const y0 = -radius * cosPhi;
        const z0 = radius * sinPhi * Math.cos(lambda);
        const x = x0;
        const y = y0 * cosTilt - z0 * sinTilt;
        const z = y0 * sinTilt + z0 * cosTilt;
        return [x, y, z];
      };

      const projectFast = (d: (typeof DOT_PRECOMPUTED)[0]): [number, number, number] => {
        const sinLambda = d.sinTheta * cosRot + d.cosTheta * sinRot;
        const cosLambda = d.cosTheta * cosRot - d.sinTheta * sinRot;
        const x0 = radius * d.sinPhi * sinLambda;
        const y0 = -radius * d.cosPhi;
        const z0 = radius * d.sinPhi * cosLambda;
        const x = x0;
        const y = y0 * cosTilt - z0 * sinTilt;
        const z = y0 * sinTilt + z0 * cosTilt;
        return [x, y, z];
      };

      // ─────────────────────────────────────────
      // 1. BEHIND-GLOBE: Background Stars & Space Dust
      // ─────────────────────────────────────────
      BACKGROUND_STARS.forEach((star) => {
        const sx = cx + star.xRel * radius;
        const sy = cy + star.yRel * radius;
        const twinkle = Math.sin(pulseTimeRef.current * star.speed + star.phase);
        const alpha = Math.max(0.08, star.baseAlpha + twinkle * 0.22);
        ctx.beginPath();
        ctx.arc(sx, sy, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(148, 163, 184, ${alpha.toFixed(3)})`;
        ctx.fill();
      });

      // ─────────────────────────────────────────
      // 2. ORBITAL RING (Pass 1: Behind Globe)
      // ─────────────────────────────────────────
      const rOrb = radius * 1.18;
      const orbSegments = 72;
      const orbPoints: Array<{ x: number; y: number; z: number }> = [];

      for (let i = 0; i <= orbSegments; i++) {
        const t = (i / orbSegments) * Math.PI * 2;
        const ox0 = rOrb * Math.cos(t);
        const oy0 = rOrb * Math.sin(t) * Math.sin(0.4);
        const oz0 = rOrb * Math.sin(t) * Math.cos(0.4);
        // Yaw rotation
        const ox1 = ox0 * Math.cos(0.32) - oz0 * Math.sin(0.32);
        const oy1 = oy0;
        const oz1 = ox0 * Math.sin(0.32) + oz0 * Math.cos(0.32);
        // Tilt
        const x = ox1;
        const y = oy1 * cosTilt - oz1 * sinTilt;
        const z = oy1 * sinTilt + oz1 * cosTilt;
        orbPoints.push({ x: cx + x, y: cy + y, z });
      }

      // Draw rear segment of orbital ring (behind planet)
      ctx.beginPath();
      let rearStarted = false;
      for (let i = 0; i <= orbSegments; i++) {
        const p = orbPoints[i];
        if (p.z <= 0) {
          if (!rearStarted) {
            ctx.moveTo(p.x, p.y);
            rearStarted = true;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        } else {
          rearStarted = false;
        }
      }
      ctx.strokeStyle = "rgba(16, 185, 129, 0.18)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.stroke();
      ctx.setLineDash([]);

      // ─────────────────────────────────────────
      // 3. MULTI-LAYER ATMOSPHERE GLOW
      // ─────────────────────────────────────────
      const outerAura = ctx.createRadialGradient(
        cx, cy, radius * 0.85,
        cx, cy, radius * 1.28,
      );
      outerAura.addColorStop(0, "rgba(52, 211, 153, 0.22)");
      outerAura.addColorStop(0.45, "rgba(16, 185, 129, 0.10)");
      outerAura.addColorStop(1, "rgba(16, 185, 129, 0)");
      ctx.fillStyle = outerAura;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.28, 0, Math.PI * 2);
      ctx.fill();

      // ─────────────────────────────────────────
      // 4. VOLUMETRIC 3D SPHERE BODY
      // ─────────────────────────────────────────
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      // 4A. Daylight gradient (illumination from top-left)
      const sphereBg = ctx.createRadialGradient(
        cx - radius * 0.38,
        cy - radius * 0.42,
        radius * 0.05,
        cx,
        cy,
        radius * 1.05,
      );
      sphereBg.addColorStop(0, "rgba(255, 255, 255, 0.98)");
      sphereBg.addColorStop(0.45, "rgba(248, 250, 252, 0.94)");
      sphereBg.addColorStop(0.80, "rgba(241, 245, 249, 0.88)");
      sphereBg.addColorStop(1, "rgba(226, 232, 240, 0.80)");
      ctx.fillStyle = sphereBg;
      ctx.fill();

      // 4B. Day/Night terminator shadow (darkening lower-right)
      const nightShadow = ctx.createRadialGradient(
        cx + radius * 0.48,
        cy + radius * 0.48,
        radius * 0.2,
        cx + radius * 0.48,
        cy + radius * 0.48,
        radius * 1.18,
      );
      nightShadow.addColorStop(0, "rgba(15, 23, 42, 0.12)");
      nightShadow.addColorStop(0.65, "rgba(15, 23, 42, 0.04)");
      nightShadow.addColorStop(1, "rgba(15, 23, 42, 0)");
      ctx.fillStyle = nightShadow;
      ctx.fill();

      // 4C. Graticule latitude and longitude lines
      const parallels = [-45, -20, 0, 20, 45];
      parallels.forEach((pLat) => {
        ctx.beginPath();
        let first = true;
        for (let pLon = -180; pLon <= 180; pLon += 6) {
          const [x, y, z] = project(pLat, pLon);
          if (z > -radius * 0.05) {
            if (first) {
              ctx.moveTo(cx + x, cy + y);
              first = false;
            } else {
              ctx.lineTo(cx + x, cy + y);
            }
          } else {
            first = true;
          }
        }
        ctx.strokeStyle = "rgba(148, 163, 184, 0.20)";
        ctx.lineWidth = 0.75;
        ctx.stroke();
      });

      const meridians = [0, 45, 90, 135, 180, 225, 270, 315];
      meridians.forEach((mLon) => {
        ctx.beginPath();
        let first = true;
        for (let mLat = -80; mLat <= 80; mLat += 4) {
          const [x, y, z] = project(mLat, mLon);
          if (z > -radius * 0.05) {
            if (first) {
              ctx.moveTo(cx + x, cy + y);
              first = false;
            } else {
              ctx.lineTo(cx + x, cy + y);
            }
          } else {
            first = true;
          }
        }
        ctx.strokeStyle = "rgba(148, 163, 184, 0.16)";
        ctx.lineWidth = 0.7;
        ctx.stroke();
      });

      // ─────────────────────────────────────────
      // 5. WORLD MAP DOTS — Batched for 60FPS
      // ─────────────────────────────────────────
      dotBucket0.length = 0;
      dotBucket1.length = 0;
      dotBucket2.length = 0;
      dotBucket3.length = 0;

      for (let i = 0; i < DOT_PRECOMPUTED.length; i++) {
        const [x, y, z] = projectFast(DOT_PRECOMPUTED[i]);
        if (z > 0) {
          const nz = z / radius;
          const dotRadius = Math.max(1.15, 1.4 + nz * 0.95);
          const px = cx + x;
          const py = cy + y;
          if (nz < 0.28) {
            dotBucket0.push([px, py, dotRadius]);
          } else if (nz < 0.58) {
            dotBucket1.push([px, py, dotRadius]);
          } else if (nz < 0.82) {
            dotBucket2.push([px, py, dotRadius]);
          } else {
            dotBucket3.push([px, py, dotRadius]);
          }
        }
      }

      // Draw Bucket 0: edge dots
      ctx.fillStyle = "rgba(148, 163, 184, 0.44)";
      ctx.beginPath();
      for (let j = 0; j < dotBucket0.length; j++) {
        const b = dotBucket0[j];
        ctx.moveTo(b[0] + b[2], b[1]);
        ctx.arc(b[0], b[1], b[2], 0, Math.PI * 2);
      }
      ctx.fill();

      // Draw Bucket 1: mid-latitude dots
      ctx.fillStyle = "rgba(100, 116, 139, 0.68)";
      ctx.beginPath();
      for (let j = 0; j < dotBucket1.length; j++) {
        const b = dotBucket1[j];
        ctx.moveTo(b[0] + b[2], b[1]);
        ctx.arc(b[0], b[1], b[2], 0, Math.PI * 2);
      }
      ctx.fill();

      // Draw Bucket 2: forward-facing slate dots
      ctx.fillStyle = "rgba(51, 65, 85, 0.88)";
      ctx.beginPath();
      for (let j = 0; j < dotBucket2.length; j++) {
        const b = dotBucket2[j];
        ctx.moveTo(b[0] + b[2], b[1]);
        ctx.arc(b[0], b[1], b[2], 0, Math.PI * 2);
      }
      ctx.fill();

      // Draw Bucket 3: front-most crisp dark dots
      ctx.fillStyle = "rgba(15, 23, 42, 0.96)";
      ctx.beginPath();
      for (let j = 0; j < dotBucket3.length; j++) {
        const b = dotBucket3[j];
        ctx.moveTo(b[0] + b[2], b[1]);
        ctx.arc(b[0], b[1], b[2], 0, Math.PI * 2);
      }
      ctx.fill();

      // ─────────────────────────────────────────
      // 6. ARC ROUTES & PHOTON PULSES
      // ─────────────────────────────────────────
      const projectElevated = (
        vx: number,
        vy: number,
        vz: number,
        altRatio: number,
      ): [number, number, number] => {
        const r = radius * altRatio;
        const x0 = (vx * cosRot + vz * sinRot) * r;
        const y0 = vy * r;
        const z0 = (-vx * sinRot + vz * cosRot) * r;
        const x = x0;
        const y = y0 * cosTilt - z0 * sinTilt;
        const z = y0 * sinTilt + z0 * cosTilt;
        return [x, y, z];
      };

      ARC_ROUTES.forEach((route, routeIdx) => {
        const v1 = latLonToVector(route.from[0], route.from[1]);
        const v2 = latLonToVector(route.to[0], route.to[1]);
        const dot = Math.max(
          -1,
          Math.min(1, v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2]),
        );
        const omega = Math.acos(dot);
        const sinOmega = Math.sin(omega);

        const interpolate = (t: number): [number, number, number] => {
          let vx: number, vy: number, vz: number;
          if (omega < 0.001 || sinOmega < 0.001) {
            vx = v1[0];
            vy = v1[1];
            vz = v1[2];
          } else {
            const s0 = Math.sin((1 - t) * omega) / sinOmega;
            const s1 = Math.sin(t * omega) / sinOmega;
            vx = s0 * v1[0] + s1 * v2[0];
            vy = s0 * v1[1] + s1 * v2[1];
            vz = s0 * v1[2] + s1 * v2[2];
          }
          const altRatio = 1 + route.altitude * Math.sin(t * Math.PI);
          return projectElevated(vx, vy, vz, altRatio);
        };

        // Dashed path line
        ctx.beginPath();
        let hasDrawn = false;
        const segments = 24;
        for (let i = 0; i <= segments; i++) {
          const t = i / segments;
          const [x, y, z] = interpolate(t);
          if (z > -radius * 0.05) {
            if (!hasDrawn) {
              ctx.moveTo(cx + x, cy + y);
              hasDrawn = true;
            } else {
              ctx.lineTo(cx + x, cy + y);
            }
          } else {
            hasDrawn = false;
          }
        }
        ctx.strokeStyle = "rgba(52, 211, 153, 0.48)";
        ctx.lineWidth = 1.3;
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Flying photon packet with comet tail
        const beamProgress =
          (pulseTimeRef.current * route.speed + routeIdx * 0.25) % 1;
        const [bx, by, bz] = interpolate(beamProgress);

        if (bz > 0) {
          const bnz = Math.max(0, bz / radius);

          // 2 comet tail sparks
          for (let trailStep = 1; trailStep <= 2; trailStep++) {
            const trailT = Math.max(0, beamProgress - trailStep * 0.025);
            const [tx, ty, tz] = interpolate(trailT);
            if (tz > 0) {
              ctx.beginPath();
              ctx.arc(cx + tx, cy + ty, 2 - trailStep * 0.5, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(110, 231, 183, ${(
                (0.45 - trailStep * 0.15) *
                bnz
              ).toFixed(3)})`;
              ctx.fill();
            }
          }

          // Main glowing photon head
          ctx.beginPath();
          ctx.arc(cx + bx, cy + by, 5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(52, 211, 153, ${(0.6 * bnz).toFixed(3)})`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(cx + bx, cy + by, 2.6, 0, Math.PI * 2);
          ctx.fillStyle = "#10b981";
          ctx.fill();

          ctx.beginPath();
          ctx.arc(cx + bx, cy + by, 1.2, 0, Math.PI * 2);
          ctx.fillStyle = "#ffffff";
          ctx.fill();
        }
      });

      // ─────────────────────────────────────────
      // 7. MARKERS & RADAR PULSE WAVES
      // ─────────────────────────────────────────
      MARKERS.forEach((marker) => {
        const [x, y, z] = project(marker.lat, marker.lon);
        if (z > 0) {
          const nz = z / radius;
          const isActive = marker.id === activeMarkerRef.current.id;
          const isHovered = hoveredMarker?.id === marker.id;
          const markerX = cx + x;
          const markerY = cy + y;

          if (isActive) {
            // 3 Concentric radar pulse waves
            for (let w = 0; w < 3; w++) {
              const pulseProgress =
                ((pulseTimeRef.current + w * 0.65) % 2) / 2;
              const waveRadius = 7 + pulseProgress * 26;
              const waveAlpha = Math.max(
                0,
                0.55 * (1 - pulseProgress) * nz,
              );
              ctx.beginPath();
              ctx.arc(markerX, markerY, waveRadius, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(34, 197, 94, ${(waveAlpha * 0.28).toFixed(
                3,
              )})`;
              ctx.fill();
              ctx.strokeStyle = `rgba(34, 197, 94, ${waveAlpha.toFixed(3)})`;
              ctx.lineWidth = 1.4;
              ctx.stroke();
            }

            // Central active node
            ctx.beginPath();
            ctx.arc(markerX, markerY, 8.5, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(255, 255, 255, 0.98)";
            ctx.fill();
            ctx.strokeStyle = "#10b981";
            ctx.lineWidth = 2.6;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(markerX, markerY, 4.8, 0, Math.PI * 2);
            ctx.fillStyle = "#10b981";
            ctx.fill();
          } else {
            // Inactive node (with subtle hover expansion)
            const baseR = isHovered ? 6.5 : 5;
            ctx.beginPath();
            ctx.arc(markerX, markerY, baseR, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
            ctx.fill();
            ctx.strokeStyle = isHovered ? "#10b981" : "#34d399";
            ctx.lineWidth = isHovered ? 2.4 : 1.8;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(markerX, markerY, isHovered ? 3.5 : 2.5, 0, Math.PI * 2);
            ctx.fillStyle = "#10b981";
            ctx.fill();
          }
        }
      });

      // ─────────────────────────────────────────
      // 8. INNER FRESNEL RIM GLOW
      // ─────────────────────────────────────────
      const fresnel = ctx.createRadialGradient(
        cx, cy, radius * 0.76,
        cx, cy, radius,
      );
      fresnel.addColorStop(0, "rgba(52, 211, 153, 0)");
      fresnel.addColorStop(0.85, "rgba(52, 211, 153, 0.14)");
      fresnel.addColorStop(1, "rgba(16, 185, 129, 0.35)");
      ctx.fillStyle = fresnel;
      ctx.fill();

      ctx.restore(); // End clipped sphere region

      // ─────────────────────────────────────────
      // 9. ORBITAL RING (Pass 2: Front Globe) & SATELLITE
      // ─────────────────────────────────────────
      ctx.beginPath();
      let frontStarted = false;
      for (let i = 0; i <= orbSegments; i++) {
        const p = orbPoints[i];
        if (p.z > 0) {
          if (!frontStarted) {
            ctx.moveTo(p.x, p.y);
            frontStarted = true;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        } else {
          frontStarted = false;
        }
      }
      ctx.strokeStyle = "rgba(52, 211, 153, 0.55)";
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 5]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Orbiting Satellite Node
      const satT = (pulseTimeRef.current * 0.35) % (Math.PI * 2);
      const sox0 = rOrb * Math.cos(satT);
      const soy0 = rOrb * Math.sin(satT) * Math.sin(0.4);
      const soz0 = rOrb * Math.sin(satT) * Math.cos(0.4);
      const sox1 = sox0 * Math.cos(0.32) - soz0 * Math.sin(0.32);
      const soy1 = soy0;
      const soz1 = sox0 * Math.sin(0.32) + soz0 * Math.cos(0.32);
      const satX = cx + sox1;
      const satY = cy + (soy1 * cosTilt - soz1 * sinTilt);
      const satZ = soy1 * sinTilt + soz1 * cosTilt;

      // Draw satellite when in front of globe or outside horizon
      if (satZ > 0 || Math.hypot(satX - cx, satY - cy) > radius * 0.95) {
        // Satellite comet trail
        for (let trailStep = 1; trailStep <= 4; trailStep++) {
          const tTrail = satT - trailStep * 0.04;
          const tox0 = rOrb * Math.cos(tTrail);
          const toy0 = rOrb * Math.sin(tTrail) * Math.sin(0.4);
          const toz0 = rOrb * Math.sin(tTrail) * Math.cos(0.4);
          const tox1 = tox0 * Math.cos(0.32) - toz0 * Math.sin(0.32);
          const toy1 = toy0;
          const toz1 = tox0 * Math.sin(0.32) + toz0 * Math.cos(0.32);
          const tx = cx + tox1;
          const ty = cy + (toy1 * cosTilt - toz1 * sinTilt);
          const tz = toy1 * sinTilt + toz1 * cosTilt;

          if (tz > 0 || Math.hypot(tx - cx, ty - cy) > radius * 0.95) {
            ctx.beginPath();
            ctx.arc(tx, ty, 2.2 - trailStep * 0.35, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(110, 231, 183, ${(
              0.45 -
              trailStep * 0.09
            ).toFixed(3)})`;
            ctx.fill();
          }
        }

        // Satellite beacon head
        ctx.beginPath();
        ctx.arc(satX, satY, 7.5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(52, 211, 153, 0.35)";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(satX, satY, 3.8, 0, Math.PI * 2);
        ctx.fillStyle = "#10b981";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(satX, satY, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();

        // Mini solar wings
        ctx.beginPath();
        ctx.moveTo(satX - 6, satY);
        ctx.lineTo(satX + 6, satY);
        ctx.strokeStyle = "rgba(16, 185, 129, 0.75)";
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }

      // ─────────────────────────────────────────
      // 10. OUTER CRISP RIM HORIZON
      // ─────────────────────────────────────────
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 2.5, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(110, 231, 183, 0.70)";
      ctx.lineWidth = 3.2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, radius - 0.5, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(16, 185, 129, 0.35)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.restore();
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [size]);

  // Drag & Flick Momentum Handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isDraggingRef.current = true;
    isAnimatingToTargetRef.current = false;
    autoRotateRef.current = false;
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);

    startXRef.current = e.clientX;
    startYRef.current = e.clientY;
    lastXRef.current = e.clientX;
    lastTimeRef.current = performance.now();
    startRotationRef.current = rotationRef.current;
    velocityRef.current = 0;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current) {
      // Hover detection on markers
      checkHover(e.clientX, e.clientY);
      return;
    }
    const deltaX = e.clientX - startXRef.current;
    rotationRef.current = startRotationRef.current + deltaX * 0.0055;

    const now = performance.now();
    const dt = Math.max(1, now - lastTimeRef.current);
    const instVelocity = ((e.clientX - lastXRef.current) / dt) * 0.0055;
    velocityRef.current = velocityRef.current * 0.35 + instVelocity * 0.65;
    lastXRef.current = e.clientX;
    lastTimeRef.current = now;
  };

  const checkHover = (clientX: number, clientY: number) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const clickX = clientX - rect.left;
    const clickY = clientY - rect.top;
    const width = canvasRef.current.clientWidth;
    const height = canvasRef.current.clientHeight;
    const cx = width / 2;
    const cy = height / 2;
    const radius = (Math.min(width, height) / 2) * 0.80;
    const tilt = 0.18;
    const sinTilt = Math.sin(tilt);
    const cosTilt = Math.cos(tilt);
    const rotation = rotationRef.current;

    let hovered: Marker | null = null;
    for (const m of MARKERS) {
      const phi = (90 - m.lat) * (Math.PI / 180);
      const lambda = m.lon * (Math.PI / 180) + rotation;
      const sinPhi = Math.sin(phi);
      const cosPhi = Math.cos(phi);
      const x0 = radius * sinPhi * Math.sin(lambda);
      const y0 = -radius * cosPhi;
      const z0 = radius * sinPhi * Math.cos(lambda);
      const x = x0;
      const y = y0 * cosTilt - z0 * sinTilt;
      const z = y0 * sinTilt + z0 * cosTilt;

      if (z > 0) {
        const markerX = cx + x;
        const markerY = cy + y;
        if (Math.hypot(clickX - markerX, clickY - markerY) < 18) {
          hovered = m;
          break;
        }
      }
    }
    setHoveredMarker(hovered);
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;

    const dist = Math.hypot(
      e.clientX - startXRef.current,
      e.clientY - startYRef.current,
    );
    if (dist < 6 && canvasRef.current) {
      handleClickMarker(e.clientX, e.clientY);
    }

    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      autoRotateRef.current = true;
    }, 4000);
  };

  const handleClickMarker = (clientX: number, clientY: number) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const clickX = clientX - rect.left;
    const clickY = clientY - rect.top;
    const width = canvasRef.current.clientWidth;
    const height = canvasRef.current.clientHeight;
    const cx = width / 2;
    const cy = height / 2;
    const radius = (Math.min(width, height) / 2) * 0.80;
    const tilt = 0.18;
    const sinTilt = Math.sin(tilt);
    const cosTilt = Math.cos(tilt);
    const rotation = rotationRef.current;

    let closestMarker: Marker | null = null;
    let closestDist = 24;

    MARKERS.forEach((m) => {
      const phi = (90 - m.lat) * (Math.PI / 180);
      const lambda = m.lon * (Math.PI / 180) + rotation;
      const sinPhi = Math.sin(phi);
      const cosPhi = Math.cos(phi);
      const x0 = radius * sinPhi * Math.sin(lambda);
      const y0 = -radius * cosPhi;
      const z0 = radius * sinPhi * Math.cos(lambda);
      const x = x0;
      const y = y0 * cosTilt - z0 * sinTilt;
      const z = y0 * sinTilt + z0 * cosTilt;

      if (z > 0) {
        const markerX = cx + x;
        const markerY = cy + y;
        const d = Math.hypot(clickX - markerX, clickY - markerY);
        if (d < closestDist) {
          closestDist = d;
          closestMarker = m;
        }
      }
    });

    if (closestMarker) {
      handleSelectMarker(closestMarker);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    isDraggingRef.current = true;
    isAnimatingToTargetRef.current = false;
    autoRotateRef.current = false;
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);

    startXRef.current = e.touches[0].clientX;
    startYRef.current = e.touches[0].clientY;
    lastXRef.current = e.touches[0].clientX;
    lastTimeRef.current = performance.now();
    startRotationRef.current = rotationRef.current;
    velocityRef.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.touches[0].clientX - startXRef.current;
    rotationRef.current = startRotationRef.current + deltaX * 0.0055;

    const now = performance.now();
    const dt = Math.max(1, now - lastTimeRef.current);
    const instVelocity = ((e.touches[0].clientX - lastXRef.current) / dt) * 0.0055;
    velocityRef.current = velocityRef.current * 0.35 + instVelocity * 0.65;
    lastXRef.current = e.touches[0].clientX;
    lastTimeRef.current = now;
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative flex items-center justify-center select-none",
        className,
      )}
    >
      {/* Floating Info Tooltip Card */}
      <div
        className="absolute top-2 right-2 md:top-4 md:right-4 z-20 rounded-2xl border border-emerald-500/20 bg-white/95 px-4 py-3 shadow-xl shadow-slate-200/60 backdrop-blur-md transition-all duration-300 pointer-events-auto hover:scale-105"
        style={{ minWidth: "160px" }}
      >
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
          <p className="font-display text-sm font-semibold text-slate-900">
            {activeMarker.name}
          </p>
        </div>
        <p className="mt-0.5 text-xs text-slate-500 font-medium pl-4">
          {activeMarker.role}
        </p>
        <p className="mt-0.5 text-xs font-bold text-emerald-700 pl-4">
          {activeMarker.country}
        </p>
      </div>

      {/* Outer Glow Halo Backdrop */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: size * 0.88,
          height: size * 0.88,
          background:
            "radial-gradient(circle, rgba(167, 243, 208, 0.45) 0%, rgba(52, 211, 153, 0.15) 50%, transparent 70%)",
          filter: "blur(28px)",
        }}
      />

      {/* Main 3D Interactive Canvas */}
      <canvas
        ref={canvasRef}
        className={cn(
          "relative z-10",
          hoveredMarker ? "cursor-pointer" : "cursor-grab active:cursor-grabbing",
        )}
        style={{
          width: size,
          height: size,
          maxWidth: "100%",
          maxHeight: "100%",
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
        aria-label="3D Rotating World Map Globe with location beacons"
      />
    </div>
  );
};

export default WorldGlobe;

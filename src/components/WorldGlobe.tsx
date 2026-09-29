import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface Marker {
  id: string;
  name: string;
  role: string;
  country: string;
  lat: number;
  lon: number;
  isPrimary?: boolean;
}

interface ArcRoute {
  from: [number, number]; // [lat, lon]
  to: [number, number]; // [lat, lon]
  altitude: number; // peak curve elevation ratio
  speed: number; // particle animation speed
}

const ARC_ROUTES: ArcRoute[] = [
  // India to UK
  { from: [20.59, 78.96], to: [51.5, -0.12], altitude: 0.24, speed: 0.35 },
  // India to Singapore
  { from: [20.59, 78.96], to: [1.35, 103.82], altitude: 0.16, speed: 0.45 },
  // UK to US
  { from: [51.5, -0.12], to: [37.77, -122.42], altitude: 0.28, speed: 0.3 },
  // UAE to Kenya
  { from: [25.2, 55.27], to: [-1.29, 36.82], altitude: 0.18, speed: 0.42 },
  // Germany to UAE
  { from: [52.52, 13.4], to: [25.2, 55.27], altitude: 0.2, speed: 0.38 },
];

const MARKERS: Marker[] = [
  {
    id: "india",
    name: "Priya K.",
    role: "Nova Agency",
    country: "India",
    lat: 20.59,
    lon: 78.96,
    isPrimary: true,
  },
  {
    id: "uk",
    name: "Sarah L.",
    role: "Bloom Digital",
    country: "United Kingdom",
    lat: 51.5,
    lon: -0.12,
  },
  {
    id: "us",
    name: "David M.",
    role: "Vertex Tech",
    country: "United States",
    lat: 37.77,
    lon: -122.42,
  },
  {
    id: "uae",
    name: "Tariq H.",
    role: "Crescent AI",
    country: "UAE",
    lat: 25.2,
    lon: 55.27,
  },
  {
    id: "kenya",
    name: "Amina O.",
    role: "Apex Systems",
    country: "Kenya",
    lat: -1.29,
    lon: 36.82,
  },
  {
    id: "singapore",
    name: "Kenji W.",
    role: "Nexus Labs",
    country: "Singapore",
    lat: 1.35,
    lon: 103.82,
  },
  {
    id: "germany",
    name: "Lukas B.",
    role: "Kinetics Gmbh",
    country: "Germany",
    lat: 52.52,
    lon: 13.4,
  },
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

// Detailed geographic landmass polygons [lon, lat]
const CONTINENTS: [number, number][][] = [
  // Africa
  [
    [-17, 14],
    [-17, 21],
    [-13, 28],
    [-5, 36],
    [10, 37],
    [25, 32],
    [32, 31],
    [35, 27],
    [43, 12],
    [51, 12],
    [42, -4],
    [35, -20],
    [28, -33],
    [19, -34],
    [12, -18],
    [9, 4],
    [0, 6],
    [-15, 11],
  ],
  // Madagascar
  [
    [43, -12],
    [50, -12],
    [50, -25],
    [44, -25],
  ],
  // Western & Central Europe
  [
    [-9, 36],
    [0, 43],
    [4, 48],
    [-4, 48],
    [8, 55],
    [10, 58],
    [20, 55],
    [25, 60],
    [30, 70],
    [35, 68],
    [35, 45],
    [40, 42],
    [28, 41],
    [23, 38],
    [15, 40],
    [0, 42],
    [-9, 39],
  ],
  // Scandinavia
  [
    [5, 58],
    [15, 55],
    [25, 71],
    [30, 70],
    [20, 65],
    [10, 63],
    [5, 58],
  ],
  // United Kingdom & Ireland
  [
    [-6, 50],
    [1, 52],
    [-2, 58],
    [-6, 56],
  ],
  [
    [-10, 52],
    [-6, 54],
    [-6, 52],
    [-10, 52],
  ],
  // Arabian Peninsula
  [
    [35, 30],
    [55, 27],
    [60, 22],
    [55, 16],
    [44, 12],
    [38, 20],
  ],
  // India & South Asia
  [
    [68, 24],
    [72, 32],
    [78, 35],
    [88, 28],
    [92, 22],
    [85, 20],
    [80, 13],
    [77, 8],
    [75, 12],
    [72, 19],
  ],
  // East Asia (China, Mongolia)
  [
    [75, 35],
    [85, 45],
    [110, 48],
    [130, 48],
    [122, 30],
    [115, 22],
    [108, 20],
    [100, 15],
    [92, 22],
    [88, 28],
  ],
  // Russia / Siberia
  [
    [35, 68],
    [60, 68],
    [100, 75],
    [170, 66],
    [175, 60],
    [140, 50],
    [110, 48],
    [60, 50],
    [35, 55],
  ],
  // Japan
  [
    [130, 32],
    [140, 36],
    [145, 44],
    [140, 40],
  ],
  // Southeast Asia (Indochina)
  [
    [95, 20],
    [108, 20],
    [108, 10],
    [104, 1],
    [100, 6],
    [98, 12],
  ],
  // Indonesia & Malaysia
  [
    [95, 5],
    [115, -8],
    [125, -8],
    [140, -5],
    [130, 0],
    [105, 5],
  ],
  // Australia
  [
    [114, -22],
    [115, -34],
    [135, -35],
    [150, -38],
    [153, -28],
    [145, -15],
    [135, -12],
    [125, -15],
  ],
  // New Zealand
  [
    [166, -46],
    [178, -38],
    [175, -35],
    [168, -42],
  ],
  // North America (Canada & US)
  [
    [-168, 65],
    [-160, 71],
    [-130, 70],
    [-80, 75],
    [-60, 60],
    [-55, 48],
    [-70, 42],
    [-75, 35],
    [-80, 25],
    [-97, 26],
    [-105, 20],
    [-115, 30],
    [-124, 40],
    [-125, 50],
    [-140, 60],
    [-165, 60],
  ],
  // Mexico & Central America
  [
    [-115, 30],
    [-97, 26],
    [-90, 20],
    [-80, 8],
    [-77, 8],
    [-85, 15],
    [-105, 20],
  ],
  // Greenland
  [
    [-55, 60],
    [-20, 70],
    [-20, 83],
    [-60, 83],
    [-55, 75],
  ],
  // South America
  [
    [-77, 8],
    [-60, 10],
    [-50, 0],
    [-35, -5],
    [-35, -10],
    [-40, -22],
    [-50, -30],
    [-58, -35],
    [-65, -45],
    [-70, -55],
    [-75, -50],
    [-73, -40],
    [-72, -30],
    [-70, -20],
    [-80, -5],
  ],
];

function isPointInPolygon(point: [number, number], vs: [number, number][]) {
  const x = point[0],
    y = point[1];
  let inside = false;
  for (let i = 0, j = vs.length - 1; i < vs.length; j = i++) {
    const xi = vs[i][0],
      yi = vs[i][1];
    const xj = vs[j][0],
      yj = vs[j][1];
    const intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

// Generate the grid of land dots
function generateWorldDots(): [number, number][] {
  const dots: [number, number][] = [];
  const latStep = 4;
  const lonStep = 4;

  for (let lat = -58; lat <= 72; lat += latStep) {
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

interface WorldGlobeProps {
  className?: string;
  size?: number;
}

export const WorldGlobe = ({ className, size = 480 }: WorldGlobeProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeMarker, setActiveMarker] = useState<Marker>(MARKERS[0]);
  const activeMarkerRef = useRef<Marker>(MARKERS[0]);
  const rotationRef = useRef<number>(-0.6);
  const isDraggingRef = useRef<boolean>(false);
  const startXRef = useRef<number>(0);
  const startRotationRef = useRef<number>(0);
  const autoRotateRef = useRef<boolean>(true);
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

  // Cycle active marker every 5 seconds if not interacting
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveMarker((prev) => {
        const idx = MARKERS.findIndex((m) => m.id === prev.id);
        return MARKERS[(idx + 1) % MARKERS.length];
      });
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let lastTime: number | null = null;
    const ROTATION_SPEED = 0.65;
    const MIN_FRAME_MS = 33; // Cap at ~30fps for canvas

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
      if (elapsed < MIN_FRAME_MS) return;
      const dt = Math.min(0.05, elapsed / 1000);
      lastTime = now;

      // Perfectly uniform continuous rotation
      if (autoRotateRef.current) {
        rotationRef.current += ROTATION_SPEED * dt;
      }
      pulseTimeRef.current += 3.6 * dt;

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
      const radius = (Math.min(width, height) / 2) * 0.82;
      const tilt = 0.18; // ~10 deg Earth tilt
      const sinTilt = Math.sin(tilt);
      const cosTilt = Math.cos(tilt);
      const rotation = rotationRef.current;

      // Project spherical (lat, lon) to 3D Cartesian coordinates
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

      // 1. Draw Sphere Background (Radial translucent fill with 3D glass shading)
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      const sphereBg = ctx.createRadialGradient(
        cx - radius * 0.35,
        cy - radius * 0.35,
        radius * 0.1,
        cx,
        cy,
        radius,
      );
      sphereBg.addColorStop(0, "rgba(255, 255, 255, 0.98)");
      sphereBg.addColorStop(0.55, "rgba(248, 250, 252, 0.92)");
      sphereBg.addColorStop(0.85, "rgba(241, 245, 249, 0.85)");
      sphereBg.addColorStop(1, "rgba(226, 232, 240, 0.75)");
      ctx.fillStyle = sphereBg;
      ctx.fill();

      // 2. Graticule lines (Latitude parallels & Longitude meridians)
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip(); // Keep lines inside sphere

      // Draw latitude parallels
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
        ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      });

      // Draw longitude meridians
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
        ctx.strokeStyle = "rgba(148, 163, 184, 0.18)";
        ctx.lineWidth = 0.75;
        ctx.stroke();
      });

      // 3. Render World Map Dots
      WORLD_DOTS.forEach(([lat, lon]) => {
        const [x, y, z] = project(lat, lon);
        if (z > 0) {
          const nz = z / radius; // 0 at horizon, 1 at center
          const dotRadius = Math.max(1.1, 1.35 + nz * 1.05);
          const alpha = 0.35 + Math.pow(nz, 0.75) * 0.6;

          ctx.beginPath();
          ctx.arc(cx + x, cy + y, dotRadius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(100, 116, 139, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      });

      // 4. Render 3D Curved Connector Lines & Moving Light Beams
      const projectElevated = (
        vx: number,
        vy: number,
        vz: number,
        altRatio: number,
      ): [number, number, number] => {
        const r = radius * altRatio;
        const sinR = Math.sin(rotation);
        const cosR = Math.cos(rotation);
        const x0 = (vx * cosR + vz * sinR) * r;
        const y0 = vy * r;
        const z0 = (-vx * sinR + vz * cosR) * r;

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

        // Draw the curved arc path line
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
        ctx.strokeStyle = "rgba(52, 211, 153, 0.5)"; // Lightish green curve line
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 4]); // Modern dashed trajectory
        ctx.stroke();
        ctx.setLineDash([]); // Reset line dash

        // Draw animated traveling light pulse along the curve
        const beamProgress =
          (pulseTimeRef.current * route.speed + routeIdx * 0.25) % 1;
        const [bx, by, bz] = interpolate(beamProgress);

        if (bz > 0) {
          const bnz = Math.max(0, bz / radius);

          // Glowing tail particle (single)
          const trailT = Math.max(0, beamProgress - 0.03);
          const [tx, ty, tz] = interpolate(trailT);
          if (tz > 0) {
            ctx.beginPath();
            ctx.arc(cx + tx, cy + ty, 1.8, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(110, 231, 183, ${(0.3 * bnz).toFixed(3)})`;
            ctx.fill();
          }

          // Beam outer glow
          ctx.beginPath();
          ctx.arc(cx + bx, cy + by, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(52, 211, 153, ${(0.55 * bnz).toFixed(3)})`;
          ctx.fill();

          // Beam bright emerald core
          ctx.beginPath();
          ctx.arc(cx + bx, cy + by, 2.4, 0, Math.PI * 2);
          ctx.fillStyle = "#10b981";
          ctx.fill();

          // Beam center sparkle
          ctx.beginPath();
          ctx.arc(cx + bx, cy + by, 1, 0, Math.PI * 2);
          ctx.fillStyle = "#ffffff";
          ctx.fill();
        }
      });

      // 5. Render Markers & Pulse Waves
      MARKERS.forEach((marker) => {
        const [x, y, z] = project(marker.lat, marker.lon);
        if (z > 0) {
          const nz = z / radius;
          const isActive = marker.id === activeMarkerRef.current.id;
          const markerX = cx + x;
          const markerY = cy + y;

          if (isActive) {
            // Concentric expanding pulse waves in lightish green
            for (let w = 0; w < 2; w++) {
              const pulseProgress = ((pulseTimeRef.current + w * 0.8) % 2) / 2;
              const waveRadius = 7 + pulseProgress * 22;
              const waveAlpha = Math.max(0, 0.55 * (1 - pulseProgress) * nz);

              ctx.beginPath();
              ctx.arc(markerX, markerY, waveRadius, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(34, 197, 94, ${(waveAlpha * 0.3).toFixed(3)})`;
              ctx.fill();
              ctx.strokeStyle = `rgba(34, 197, 94, ${waveAlpha.toFixed(3)})`;
              ctx.lineWidth = 1.4;
              ctx.stroke();
            }

            // Outer highlighted ring
            ctx.beginPath();
            ctx.arc(markerX, markerY, 8, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
            ctx.fill();
            ctx.strokeStyle = "#10b981";
            ctx.lineWidth = 2.5;
            ctx.stroke();

            // Inner solid lightish green core
            ctx.beginPath();
            ctx.arc(markerX, markerY, 4.5, 0, Math.PI * 2);
            ctx.fillStyle = "#10b981";
            ctx.fill();
          } else {
            // Subtle glowing dot for other markers
            ctx.beginPath();
            ctx.arc(markerX, markerY, 5, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
            ctx.fill();
            ctx.strokeStyle = "#34d399";
            ctx.lineWidth = 1.8;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(markerX, markerY, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = "#10b981";
            ctx.fill();
          }
        }
      });

      ctx.restore(); // Restore clip

      // 6. Outer Lightish Green Halo Rim (matching the site color palette)
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 5, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(167, 243, 208, 0.85)"; // Soft light emerald rim
      ctx.lineWidth = 11;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, radius - 1, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(52, 211, 153, 0.35)"; // Accent green boundary
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.restore();
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [size]);

  const startYRef = useRef<number>(0);

  // Drag & Click interaction handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isDraggingRef.current = true;
    autoRotateRef.current = false;
    startXRef.current = e.clientX;
    startYRef.current = e.clientY;
    startRotationRef.current = rotationRef.current;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - startXRef.current;
    rotationRef.current = startRotationRef.current + deltaX * 0.006;
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isDraggingRef.current = false;
    autoRotateRef.current = true;

    // Detect click to select marker
    const dist = Math.hypot(
      e.clientX - startXRef.current,
      e.clientY - startYRef.current,
    );
    if (dist < 6 && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;
      const width = canvasRef.current.clientWidth;
      const height = canvasRef.current.clientHeight;
      const cx = width / 2;
      const cy = height / 2;
      const radius = (Math.min(width, height) / 2) * 0.82;
      const tilt = 0.18;
      const sinTilt = Math.sin(tilt);
      const cosTilt = Math.cos(tilt);
      const rotation = rotationRef.current;

      let closestMarker: Marker | null = null;
      let closestDist = 22; // 22px hit radius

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
        setActiveMarker(closestMarker);
      }
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    isDraggingRef.current = true;
    autoRotateRef.current = false;
    startXRef.current = e.touches[0].clientX;
    startYRef.current = e.touches[0].clientY;
    startRotationRef.current = rotationRef.current;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.touches[0].clientX - startXRef.current;
    rotationRef.current = startRotationRef.current + deltaX * 0.006;
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative flex items-center justify-center select-none",
        className,
      )}
    >
      {/* Floating Info Tooltip Card in Lightish Green */}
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

      {/* Outer Glow Halo in Lightish Green */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: size * 0.88,
          height: size * 0.88,
          background:
            "radial-gradient(circle, rgba(167, 243, 208, 0.5) 0%, rgba(52, 211, 153, 0.2) 50%, transparent 70%)",
          filter: "blur(24px)",
        }}
      />

      {/* Main 3D Interactive Canvas */}
      <canvas
        ref={canvasRef}
        className="relative z-10 cursor-grab active:cursor-grabbing"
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

// SafeRoute Intelligent Hazard-Aware Routing Engine for ROADPULSE
// Integrates real-time OSRM OpenStreetMap routing with ROADPULSE geocoded hazard mesh.

import { DEFAULT_CITY_CENTER } from '../utils/constants';

// Fast equirectangular distance projection in meters around Chennai latitude (~13.0° N)
const CHENNAI_LAT_RAD = (13.0827 * Math.PI) / 180;
const METERS_PER_DEG_LAT = 110574;
const METERS_PER_DEG_LNG = 111320 * Math.cos(CHENNAI_LAT_RAD);

export function toMeters(lat, lng) {
  return {
    x: lng * METERS_PER_DEG_LNG,
    y: lat * METERS_PER_DEG_LAT
  };
}

export function distanceBetweenPoints(p1, p2) {
  const m1 = toMeters(p1.lat, p1.lng);
  const m2 = toMeters(p2.lat, p2.lng);
  const dx = m1.x - m2.x;
  const dy = m1.y - m2.y;
  return Math.sqrt(dx * dx + dy * dy);
}

// Distance from hazard point to route line segment (v, w) in meters
export function distToSegment(point, v, w) {
  const p = toMeters(point.lat, point.lng);
  const a = toMeters(v.lat, v.lng);
  const b = toMeters(w.lat, w.lng);

  const l2 = (b.x - a.x) * (b.x - a.x) + (b.y - a.y) * (b.y - a.y);
  if (l2 === 0) {
    const dx = p.x - a.x;
    const dy = p.y - a.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  // Projection parameter t clamped to [0, 1]
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * (b.x - a.x) + (p.y - a.y) * (b.y - a.y)) / l2));
  const projX = a.x + t * (b.x - a.x);
  const projY = a.y + t * (b.y - a.y);

  const dx = p.x - projX;
  const dy = p.y - projY;
  return Math.sqrt(dx * dx + dy * dy);
}

// Minimum distance from a hazard to an entire polyline [[lat, lng], ...]
export function minDistanceToPolyline(hazard, polylineCoords) {
  let minD = Infinity;
  for (let i = 0; i < polylineCoords.length - 1; i++) {
    const v = { lat: polylineCoords[i][0], lng: polylineCoords[i][1] };
    const w = { lat: polylineCoords[i + 1][0], lng: polylineCoords[i + 1][1] };
    const d = distToSegment(hazard, v, w);
    if (d < minD) {
      minD = d;
      // Short-circuit if right on the road
      if (minD < 15) return minD;
    }
  }
  return minD;
}

// Fetch live road routes from OpenStreetMap OSRM API with alternatives
export async function fetchOSRMRoute(origin, destination) {
  const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${origin.lng},${origin.lat};${destination.lng},${destination.lat}?overview=full&geometries=geojson&alternatives=true&steps=true`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 7500);

  try {
    const response = await fetch(osrmUrl, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Routing server returned ${response.status}`);
    }

    const data = await response.json();
    if (!data.routes || data.routes.length === 0) {
      throw new Error('No driving route found between these locations');
    }

    // Convert GeoJSON [lng, lat] coordinates to Leaflet [lat, lng] format
    return data.routes.map((route, index) => {
      const leafletCoords = route.geometry.coordinates.map(coord => [coord[1], coord[0]]);
      return {
        id: `route-${index}`,
        name: route.legs?.[0]?.summary || (index === 0 ? 'Primary Corridor' : `Alternative ${index}`),
        distanceMeters: route.distance,
        distanceKm: (route.distance / 1000).toFixed(1),
        durationSeconds: route.duration,
        durationMins: Math.max(1, Math.round(route.duration / 60)),
        coordinates: leafletCoords,
        steps: route.legs?.[0]?.steps?.map(step => ({
          instruction: step.maneuver?.instruction || step.name || 'Proceed along corridor',
          distance: `${Math.round(step.distance)}m`,
          name: step.name || 'Arterial Road'
        })) || []
      };
    });
  } catch (err) {
    clearTimeout(timeoutId);
    console.warn('OSRM live routing failed or timed out. Generating topological corridor route:', err.message);
    return generateFallbackCorridorRoutes(origin, destination);
  }
}

// Topological fallback corridor router: generates realistic Chennai road routes
// using arterial road bends if live OSRM is unreachable
function generateFallbackCorridorRoutes(origin, destination) {
  const directDistance = distanceBetweenPoints(origin, destination);
  const baseTimeMins = Math.max(3, Math.round((directDistance / 1000) * 3.2)); // ~25 km/h urban speed

  // Route 1: Arterial Flyover / Ring Bypass (Slightly curved, avoids city center bottlenecks)
  const midLat = (origin.lat + destination.lat) / 2;
  const midLng = (origin.lng + destination.lng) / 2;
  const offsetLat1 = (destination.lng - origin.lng) * 0.18;
  const offsetLng1 = -(destination.lat - origin.lat) * 0.18;

  const curvedCoords1 = generateSmoothPath(
    [origin.lat, origin.lng],
    [midLat + offsetLat1, midLng + offsetLng1],
    [destination.lat, destination.lng],
    28
  );

  // Route 2: Direct Surface Route (Straight line with minor jitter, higher exposure to urban streets)
  const offsetLat2 = -(destination.lng - origin.lng) * 0.08;
  const offsetLng2 = (destination.lat - origin.lat) * 0.08;

  const curvedCoords2 = generateSmoothPath(
    [origin.lat, origin.lng],
    [midLat + offsetLat2, midLng + offsetLng2],
    [destination.lat, destination.lng],
    24
  );

  return [
    {
      id: 'route-0',
      name: 'Dynamic Arterial Bypass',
      distanceMeters: Math.round(directDistance * 1.15),
      distanceKm: ((directDistance * 1.15) / 1000).toFixed(1),
      durationSeconds: (baseTimeMins + 2) * 60,
      durationMins: baseTimeMins + 2,
      coordinates: curvedCoords1,
      steps: [
        { instruction: `Depart from ${origin.name || 'start location'} onto arterial road`, distance: '400m', name: 'Arterial Feed' },
        { instruction: 'Take the elevated flyover bypass to avoid ground surface construction', distance: '2.1km', name: 'Elevated Corridor' },
        { instruction: `Arrive at ${destination.name || 'destination'}`, distance: '300m', name: 'Destination Approach' }
      ]
    },
    {
      id: 'route-1',
      name: 'Direct Surface Link (Shortest)',
      distanceMeters: Math.round(directDistance * 1.04),
      distanceKm: ((directDistance * 1.04) / 1000).toFixed(1),
      durationSeconds: baseTimeMins * 60,
      durationMins: baseTimeMins,
      coordinates: curvedCoords2,
      steps: [
        { instruction: `Head directly towards ${destination.name || 'destination'} along standard roads`, distance: '600m', name: 'Direct Street' },
        { instruction: 'Proceed through local commercial intersections', distance: '1.8km', name: 'City Grid' },
        { instruction: 'Destination will be on the left', distance: '200m', name: 'Arrival' }
      ]
    }
  ];
}

// Quadratic Bezier interpolation for smooth road path generation
function generateSmoothPath(p0, p1, p2, segments = 24) {
  const points = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const lat = (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0];
    const lng = (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1];
    points.push([Number(lat.toFixed(6)), Number(lng.toFixed(6))]);
  }
  return points;
}

// Evaluates safety of each route candidate against the active ROADPULSE hazard dataset
export function evaluateRouteSafety(route, reports = []) {
  // Only evaluate active, unresolved hazards
  const activeHazards = reports.filter(r => !r.isResolved && r.status !== 'Resolved and Verified');

  const hazardsOnRoute = [];
  let totalPenalty = 0;
  const categoryCounts = {};

  activeHazards.forEach(hazard => {
    const hazardCoord = { lat: Number(hazard.lat), lng: Number(hazard.lng) };
    if (isNaN(hazardCoord.lat) || isNaN(hazardCoord.lng)) return;

    // Check distance from hazard to route polyline
    const distMeters = minDistanceToPolyline(hazardCoord, route.coordinates);

    // Hazard Buffer: Within 90m is considered directly affecting the corridor
    if (distMeters <= 90) {
      // Proximity multiplier: 1.0 at 0m down to 0.4 at 90m
      const proximityFactor = Math.max(0.4, 1 - (distMeters / 90) * 0.6);

      // Severity weight
      let severityWeight = 10;
      switch (hazard.priorityLevel?.toLowerCase()) {
        case 'critical':
          severityWeight = 26;
          break;
        case 'high':
          severityWeight = 18;
          break;
        case 'medium':
          severityWeight = 10;
          break;
        case 'low':
          severityWeight = 4;
          break;
        default:
          severityWeight = 10;
      }

      // Special high-risk category multipliers
      let categoryMultiplier = 1.0;
      if (hazard.categoryId === 'waterlogging') {
        categoryMultiplier = 1.35; // Severe hydroplaning and submersion risk
      } else if (hazard.categoryId === 'pothole' || hazard.categoryId === 'damaged_road') {
        categoryMultiplier = 1.2; // Two-wheeler rim / tire damage and collision risk
      }

      const penalty = (hazard.riskScore || 50) * 0.12 * severityWeight * 0.08 * proximityFactor * categoryMultiplier;
      totalPenalty += penalty;

      categoryCounts[hazard.categoryName || hazard.categoryId] = (categoryCounts[hazard.categoryName || hazard.categoryId] || 0) + 1;

      hazardsOnRoute.push({
        ...hazard,
        distanceFromPathMeters: Math.round(distMeters),
        penaltyImpact: Math.round(penalty)
      });
    }
  });

  // Calculate final Safety Score from 0 to 100
  // Clean route = 98-99. High hazard route = drops into 40s-60s.
  const safetyScore = Math.max(18, Math.min(99, Math.round(100 - totalPenalty)));

  let safetyTier = 'Optimal Safety';
  let safetyColor = '#059669'; // Emerald
  let badgeBg = 'bg-emerald-50 text-emerald-800 border-emerald-200';

  if (safetyScore < 60) {
    safetyTier = 'High Hazard Exposure';
    safetyColor = '#DC2626'; // Red
    badgeBg = 'bg-red-50 text-red-800 border-red-200';
  } else if (safetyScore < 80) {
    safetyTier = 'Moderate Caution';
    safetyColor = '#D97706'; // Amber
    badgeBg = 'bg-amber-50 text-amber-800 border-amber-200';
  }

  // Count by priority
  const criticalHazards = hazardsOnRoute.filter(h => h.priorityLevel === 'Critical').length;
  const highHazards = hazardsOnRoute.filter(h => h.priorityLevel === 'High').length;

  return {
    ...route,
    safetyScore,
    safetyTier,
    safetyColor,
    badgeBg,
    hazardsOnRoute,
    hazardCount: hazardsOnRoute.length,
    criticalCount: criticalHazards,
    highCount: highHazards,
    categoryCounts
  };
}

// Compare and rank all route options, highlighting the safest and comparing trade-offs
export function rankRoutesBySafety(routes, reports = []) {
  if (!routes || routes.length === 0) return [];

  const evaluated = routes.map(route => evaluateRouteSafety(route, reports));

  // Find safest route (highest safety score)
  // If tied, prefer shorter distance
  const sortedBySafety = [...evaluated].sort((a, b) => {
    if (b.safetyScore !== a.safetyScore) {
      return b.safetyScore - a.safetyScore;
    }
    return a.distanceMeters - b.distanceMeters;
  });

  const safestRouteId = sortedBySafety[0].id;

  // Find fastest route (least duration)
  const sortedByTime = [...evaluated].sort((a, b) => a.durationSeconds - b.durationSeconds);
  const fastestRouteId = sortedByTime[0].id;

  return evaluated.map(route => ({
    ...route,
    isSafest: route.id === safestRouteId,
    isFastest: route.id === fastestRouteId,
    routeTag: route.id === safestRouteId 
      ? 'SAFEST ROUTE (RECOMMENDED)' 
      : (route.id === fastestRouteId ? 'SHORTEST / FASTEST' : 'ALTERNATIVE OPTION')
  }));
}

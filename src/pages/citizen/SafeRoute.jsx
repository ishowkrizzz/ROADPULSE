import React, { useState, useEffect, useMemo, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  Navigation, 
  ShieldCheck, 
  AlertTriangle, 
  MapPin, 
  CheckCircle2, 
  ArrowRight,
  ArrowLeftRight,
  Crosshair, 
  RotateCcw, 
  Zap, 
  Clock, 
  Check, 
  Eye, 
  ThumbsUp, 
  Layers, 
  Info,
  ShieldAlert,
  Car,
  Footprints,
  Waves,
  Lightbulb,
  Search,
  Sliders,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DEFAULT_CITY_CENTER } from '../../utils/constants';
import StatusBadge from '../../components/common/StatusBadge';
import ReportDetailModal from '../../components/common/ReportDetailModal';
import RoadImage from '../../components/common/RoadImage';
import { fetchOSRMRoute, rankRoutesBySafety } from '../../services/routingService';

// All 25 Major Chennai Transit & Arterial Hubs
const CHENNAI_HUBS = [
  { name: 'Anna Salai (Mount Road)', lat: 13.0569, lng: 80.2525, locality: 'Thousand Lights' },
  { name: 'T. Nagar (Usman Road)', lat: 13.0418, lng: 80.2341, locality: 'T. Nagar' },
  { name: 'Adyar (Sardar Patel Road)', lat: 13.0064, lng: 80.2575, locality: 'Adyar' },
  { name: 'Velachery (Bypass Road)', lat: 12.9815, lng: 80.2180, locality: 'Velachery' },
  { name: 'Guindy (Kathipara Junction)', lat: 13.0067, lng: 80.2030, locality: 'Guindy' },
  { name: 'Tambaram (GST Road)', lat: 12.9249, lng: 80.1280, locality: 'Tambaram' },
  { name: 'Porur (Mount-Poonamallee Rd)', lat: 13.0382, lng: 80.1565, locality: 'Porur' },
  { name: 'Kodambakkam (Arcot Road)', lat: 13.0524, lng: 80.2255, locality: 'Kodambakkam' },
  { name: 'Anna Nagar (Roundtana)', lat: 13.0850, lng: 80.2101, locality: 'Anna Nagar' },
  { name: 'Nungambakkam (High Road)', lat: 13.0595, lng: 80.2425, locality: 'Nungambakkam' },
  { name: 'Mylapore (Luz Church Road)', lat: 13.0368, lng: 80.2676, locality: 'Mylapore' },
  { name: 'Besant Nagar (Elliot Beach)', lat: 13.0001, lng: 80.2667, locality: 'Besant Nagar' },
  { name: 'Perungudi (OMR Toll Plaza)', lat: 12.9654, lng: 80.2461, locality: 'Perungudi' },
  { name: 'Sholinganallur (OMR Junction)', lat: 12.9010, lng: 80.2279, locality: 'Sholinganallur' },
  { name: 'Chromepet (MIT Bridge)', lat: 12.9516, lng: 80.1462, locality: 'Chromepet' },
  { name: 'Pallavaram (GST Road)', lat: 12.9675, lng: 80.1491, locality: 'Pallavaram' },
  { name: 'Ambattur (Industrial Estate)', lat: 13.1143, lng: 80.1548, locality: 'Ambattur' },
  { name: 'Vadapalani (100 Feet Road)', lat: 13.0500, lng: 80.2121, locality: 'Vadapalani' },
  { name: 'Egmore (Poonamallee High Rd)', lat: 13.0732, lng: 80.2609, locality: 'Egmore' },
  { name: 'Royapettah (Express Avenue)', lat: 13.0544, lng: 80.2610, locality: 'Royapettah' },
  { name: 'Thiruvanmiyur (ECR Start)', lat: 12.9830, lng: 80.2594, locality: 'Thiruvanmiyur' },
  { name: 'Koyambedu (CMBT)', lat: 13.0694, lng: 80.1948, locality: 'Koyambedu' },
  { name: 'Marina Beach (Kamarajar Salai)', lat: 13.0475, lng: 80.2825, locality: 'Marina Beach' },
  { name: 'Chennai Central Railway Station', lat: 13.0827, lng: 80.2757, locality: 'Park Town' },
  { name: 'Chennai International Airport', lat: 12.9840, lng: 80.1630, locality: 'Meenambakkam' }
];

// Custom Start / Finish Pin Icons
const startIcon = L.divIcon({
  className: 'custom-start-marker',
  html: `
    <div style="position: relative; width: 34px; height: 34px; cursor: pointer;">
      <div style="position: absolute; inset: -4px; border-radius: 50%; background: rgba(5, 150, 105, 0.25); animation: pulse 2s infinite;"></div>
      <div style="width: 34px; height: 34px; border-radius: 50%; background: #059669; border: 3px solid #ffffff; box-shadow: 0 4px 10px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; color: white;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="4"/>
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2"/>
        </svg>
      </div>
    </div>
  `,
  iconSize: [34, 34],
  iconAnchor: [17, 17],
  popupAnchor: [0, -20]
});

const finishIcon = L.divIcon({
  className: 'custom-finish-marker',
  html: `
    <div style="position: relative; width: 36px; height: 44px; cursor: pointer;">
      <svg width="36" height="44" viewBox="0 0 32 42" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter: drop-shadow(0 4px 8px rgba(0,0,0,0.35));">
        <path d="M16 0C7.163 0 0 7.163 0 16C0 26 13.7 40.5 14.9 41.6C15.5 42.1 16.5 42.1 17.1 41.6C18.3 40.5 32 26 32 16C32 7.163 24.837 0 16 0Z" fill="#DC2626" stroke="#ffffff" stroke-width="2.2"/>
        <circle cx="16" cy="15" r="9" fill="#991B1B"/>
        <g transform="translate(10, 9)" stroke="#ffffff" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/>
          <line x1="4" y1="22" x2="4" y2="15"/>
        </g>
      </svg>
    </div>
  `,
  iconSize: [36, 44],
  iconAnchor: [18, 44],
  popupAnchor: [0, -44]
});

// Hazard corridor pin creator
function createCorridorHazardIcon(priorityLevel, categoryId) {
  const isCritical = priorityLevel === 'Critical';
  const color = isCritical ? '#DC2626' : (priorityLevel === 'High' ? '#EA580C' : '#EAB308');

  return L.divIcon({
    className: 'custom-hazard-corridor-marker',
    html: `
      <div style="position: relative; width: 28px; height: 36px; cursor: pointer;">
        ${isCritical ? '<div style="position: absolute; inset: -4px; border-radius: 50%; border: 2px solid #EF4444; opacity: 0.8; animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>' : ''}
        <svg width="28" height="36" viewBox="0 0 32 42" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter: drop-shadow(0 3px 6px rgba(0,0,0,0.3));">
          <path d="M16 0C7.163 0 0 7.163 0 16C0 26 13.7 40.5 14.9 41.6C15.5 42.1 16.5 42.1 17.1 41.6C18.3 40.5 32 26 32 16C32 7.163 24.837 0 16 0Z" fill="${color}" stroke="#ffffff" stroke-width="2"/>
          <circle cx="16" cy="15" r="7" fill="#0F172A" fill-opacity="0.4"/>
          <circle cx="16" cy="15" r="4" fill="#FFFFFF"/>
        </svg>
      </div>
    `,
    iconSize: [28, 36],
    iconAnchor: [14, 36],
    popupAnchor: [0, -36]
  });
}

// Map bounds controller to automatically fit route in view
function RouteBoundsController({ coordinates, origin, destination }) {
  const map = useMap();

  useEffect(() => {
    if (!coordinates || coordinates.length === 0) {
      if (origin && destination) {
        const bounds = L.latLngBounds([
          [origin.lat, origin.lng],
          [destination.lat, destination.lng]
        ]);
        map.fitBounds(bounds, { padding: [70, 70], maxZoom: 15 });
      }
      return;
    }

    const bounds = L.latLngBounds(coordinates);
    if (bounds.isValid()) {
      map.fitBounds(bounds, {
        padding: [60, 60],
        maxZoom: 16,
        animate: true,
        duration: 0.8
      });
    }
  }, [coordinates, origin, destination, map]);

  return null;
}

export default function SafeRoute() {
  const { reports, verifyIssue, userVotes } = useApp();

  // Selection states
  const [originIndex, setOriginIndex] = useState(0); // Anna Salai
  const [destIndex, setDestIndex] = useState(1);   // T. Nagar
  const [customOrigin, setCustomOrigin] = useState(null); // GPS location if used
  
  // Routing data states
  const [routes, setRoutes] = useState([]);
  const [selectedRouteId, setSelectedRouteId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [routeError, setRouteError] = useState(null);
  const [showTurnByTurn, setShowTurnByTurn] = useState(false);
  const [selectedHazardModal, setSelectedHazardModal] = useState(null);

  // Origin & Destination coordinates
  const origin = useMemo(() => {
    if (customOrigin) return customOrigin;
    return CHENNAI_HUBS[originIndex] || CHENNAI_HUBS[0];
  }, [customOrigin, originIndex]);

  const destination = useMemo(() => {
    return CHENNAI_HUBS[destIndex] || CHENNAI_HUBS[1];
  }, [destIndex]);

  // Compute live safest route whenever origin, destination, or hazards change
  const calculateRoute = async () => {
    if (!origin || !destination) return;
    setIsLoading(true);
    setRouteError(null);

    try {
      const rawRoutes = await fetchOSRMRoute(origin, destination);
      if (!rawRoutes || rawRoutes.length === 0) {
        throw new Error('No driving route found between these locations.');
      }

      // Rank routes with ROADPULSE hazard safety engine
      const evaluatedRoutes = rankRoutesBySafety(rawRoutes, reports);
      setRoutes(evaluatedRoutes);

      // Default to the recommended safest route
      const safest = evaluatedRoutes.find(r => r.isSafest) || evaluatedRoutes[0];
      setSelectedRouteId(safest.id);
    } catch (err) {
      console.error('Route calculation error:', err);
      setRouteError(err.message || 'Unable to compute route. Please try another pair of locations.');
    } finally {
      setIsLoading(false);
    }
  };

  // Run route calculation on initial load or location swap
  useEffect(() => {
    calculateRoute();
  }, [originIndex, destIndex, customOrigin]);

  // Active selected route object
  const activeRoute = useMemo(() => {
    return routes.find(r => r.id === selectedRouteId) || routes[0] || null;
  }, [routes, selectedRouteId]);

  // Alternative route object (for comparison)
  const alternativeRoute = useMemo(() => {
    if (routes.length <= 1) return null;
    return routes.find(r => r.id !== activeRoute?.id) || null;
  }, [routes, activeRoute]);

  // Handle GPS Locate Me
  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    setIsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setCustomOrigin({
          name: 'My Current Location (GPS)',
          lat: latitude,
          lng: longitude,
          locality: 'GPS Position'
        });
      },
      (err) => {
        setIsLoading(false);
        alert('Could not retrieve your GPS location. Please ensure location permissions are enabled.');
      },
      { timeout: 8000, enableHighAccuracy: true }
    );
  };

  // Swap Origin and Destination
  const handleSwapLocations = () => {
    if (customOrigin) {
      setCustomOrigin(null);
    }
    const temp = originIndex;
    setOriginIndex(destIndex);
    setDestIndex(temp);
  };

  // Active hazards in city grid
  const activeHazardsTotal = useMemo(() => {
    return reports.filter(r => !r.isResolved && r.status !== 'Resolved and Verified').length;
  }, [reports]);

  return (
    <div className="w-full space-y-6 animate-fade-in pb-16">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#DCE4E1]">
        <div className="space-y-1.5 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#047857] uppercase tracking-wider">
            <span className="w-2.5 h-2.5 rounded-full bg-[#059669] animate-pulse" />
            <span>Hazard-Aware Navigation & Corridor Telemetry</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight leading-tight">
            SafeRoute Commute Navigator
          </h1>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            Standard GPS engines minimize distance through unpaved potholes, waterlogged trenches, and dark zones. SafeRoute calculates live physical road vulnerability and guides you through the safest verified corridors.
          </p>
        </div>

        <div className="flex items-center gap-2.5 bg-white px-4 py-2.5 rounded-xl border border-[#DCE4E1] shadow-subtle shrink-0">
          <ShieldAlert className="w-5 h-5 text-[#047857]" />
          <div className="text-xs">
            <span className="text-slate-500 block">Municipal Hazard Mesh</span>
            <span className="text-[#047857] font-bold font-mono text-sm">{activeHazardsTotal} Active Defects</span>
          </div>
        </div>
      </div>

      {/* Origin, Destination & Action Controls Bar */}
      <div className="bg-white border border-[#DCE4E1] rounded-2xl p-5 sm:p-6 shadow-subtle space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center">
          {/* Origin Selector */}
          <div className="lg:col-span-5 space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#059669]" />
                <span>Start Point</span>
              </label>
              <button
                type="button"
                onClick={handleUseCurrentLocation}
                className="text-[11px] font-semibold text-[#047857] hover:text-[#065F46] flex items-center gap-1 transition-colors cursor-pointer"
                title="Use current GPS location"
              >
                <Crosshair className="w-3 h-3" />
                <span>Use My Location</span>
              </button>
            </div>
            
            <div className="relative">
              <MapPin className="w-4 h-4 text-[#059669] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              {customOrigin ? (
                <div className="flex items-center justify-between bg-emerald-50/80 border border-emerald-300 rounded-xl pl-10 pr-3 py-2.5 text-xs sm:text-sm text-emerald-950 font-medium">
                  <span className="truncate">{customOrigin.name}</span>
                  <button
                    onClick={() => setCustomOrigin(null)}
                    className="text-xs text-emerald-700 hover:text-emerald-900 font-bold ml-2 underline cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              ) : (
                <select
                  value={originIndex}
                  onChange={(e) => setOriginIndex(Number(e.target.value))}
                  className="w-full bg-[#F8FAFC] border border-[#DCE4E1] rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-[#0F172A] font-medium focus:outline-none focus:border-[#047857] focus:bg-white transition-colors cursor-pointer"
                >
                  {CHENNAI_HUBS.map((hub, idx) => (
                    <option key={hub.name} value={idx}>
                      {hub.name} ({hub.locality})
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>

          {/* Swap Button */}
          <div className="lg:col-span-1 flex justify-center py-1">
            <button
              type="button"
              onClick={handleSwapLocations}
              className="p-2.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-600 transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-2xs"
              title="Reverse origin and destination"
            >
              <ArrowLeftRight className="w-4 h-4" />
            </button>
          </div>

          {/* Destination Selector */}
          <div className="lg:col-span-4 space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
              <span>Destination</span>
            </label>
            <div className="relative">
              <Navigation className="w-4 h-4 text-[#DC2626] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={destIndex}
                onChange={(e) => setDestIndex(Number(e.target.value))}
                className="w-full bg-[#F8FAFC] border border-[#DCE4E1] rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-[#0F172A] font-medium focus:outline-none focus:border-[#047857] focus:bg-white transition-colors cursor-pointer"
              >
                {CHENNAI_HUBS.map((hub, idx) => (
                  <option key={hub.name} value={idx}>
                    {hub.name} ({hub.locality})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Find Safest Route CTA */}
          <div className="lg:col-span-2 flex items-end pt-2 lg:pt-5">
            <button
              type="button"
              onClick={calculateRoute}
              disabled={isLoading}
              className="w-full py-2.5 px-4 bg-[#047857] hover:bg-[#065F46] active:bg-[#064E3B] text-white font-semibold text-xs sm:text-sm rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm hover:shadow cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Scanning...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Find Safest</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Error Notification if any */}
        {routeError && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded-xl flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 text-red-600" />
            <span>{routeError}</span>
          </div>
        )}
      </div>

      {/* Main Navigation Workspace: Map + Route Info Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Interactive Leaflet Road Route Map */}
        <div className="lg:col-span-8 bg-white border border-[#DCE4E1] rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[580px] sm:h-[620px] relative">
          {/* Map Top Status Pill */}
          <div className="absolute top-3.5 left-14 z-[500] bg-white/95 backdrop-blur-md border border-[#DCE4E1] rounded-xl px-3.5 py-1.5 shadow-md flex items-center gap-2.5 text-xs pointer-events-auto">
            <div className="flex items-center gap-1.5 font-semibold text-[#0F172A]">
              <Car className="w-3.5 h-3.5 text-[#047857]" />
              <span>{origin.name?.split('(')[0]}</span>
              <ArrowRight className="w-3 h-3 text-slate-400" />
              <span>{destination.name?.split('(')[0]}</span>
            </div>
            <span className="text-slate-300">|</span>
            <span className="text-emerald-700 font-mono font-bold">
              {activeRoute ? `${activeRoute.distanceKm} km · ${activeRoute.durationMins} min` : 'Calculating...'}
            </span>
          </div>

          <MapContainer
            center={[DEFAULT_CITY_CENTER.lat, DEFAULT_CITY_CENTER.lng]}
            zoom={13}
            scrollWheelZoom={true}
            style={{ height: '100%', width: '100%' }}
          >
            {/* OpenStreetMap Real-Road Tile Layer */}
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
              maxZoom={19}
            />

            {/* Auto-fit map viewport to active route */}
            <RouteBoundsController 
              coordinates={activeRoute?.coordinates} 
              origin={origin} 
              destination={destination} 
            />

            {/* Draw Secondary / Alternative Route (if available) */}
            {alternativeRoute && (
              <Polyline
                positions={alternativeRoute.coordinates}
                pathOptions={{
                  color: '#64748B',
                  weight: 5,
                  opacity: 0.65,
                  dashArray: '8, 8'
                }}
                eventHandlers={{
                  click: () => setSelectedRouteId(alternativeRoute.id)
                }}
              />
            )}

            {/* Draw Primary Selected Route Polyline (Emerald Glow) */}
            {activeRoute && (
              <>
                {/* Outer Glow Path */}
                <Polyline
                  positions={activeRoute.coordinates}
                  pathOptions={{
                    color: activeRoute.isSafest ? '#10B981' : '#F59E0B',
                    weight: 10,
                    opacity: 0.35
                  }}
                />
                {/* Core Polyline */}
                <Polyline
                  positions={activeRoute.coordinates}
                  pathOptions={{
                    color: activeRoute.isSafest ? '#047857' : '#D97706',
                    weight: 6,
                    opacity: 0.95
                  }}
                />
              </>
            )}

            {/* Origin Pin */}
            {origin && (
              <Marker position={[origin.lat, origin.lng]} icon={startIcon}>
                <Popup className="roadpulse-incident-popup">
                  <div className="p-3 text-xs font-sans">
                    <span className="text-[10px] font-bold text-[#059669] uppercase tracking-wider block">Trip Origin</span>
                    <strong className="text-sm text-slate-900 block mt-0.5">{origin.name}</strong>
                    <span className="text-slate-500 font-mono text-[10px] block mt-1">
                      GPS: {origin.lat.toFixed(5)}, {origin.lng.toFixed(5)}
                    </span>
                  </div>
                </Popup>
              </Marker>
            )}

            {/* Destination Pin */}
            {destination && (
              <Marker position={[destination.lat, destination.lng]} icon={finishIcon}>
                <Popup className="roadpulse-incident-popup">
                  <div className="p-3 text-xs font-sans">
                    <span className="text-[10px] font-bold text-[#DC2626] uppercase tracking-wider block">Trip Destination</span>
                    <strong className="text-sm text-slate-900 block mt-0.5">{destination.name}</strong>
                    <span className="text-slate-500 font-mono text-[10px] block mt-1">
                      GPS: {destination.lat.toFixed(5)}, {destination.lng.toFixed(5)}
                    </span>
                  </div>
                </Popup>
              </Marker>
            )}

            {/* Interactive Hazard Markers along the Active Route Corridor */}
            {activeRoute?.hazardsOnRoute?.map(hazard => {
              const hazardIcon = createCorridorHazardIcon(hazard.priorityLevel, hazard.categoryId);
              return (
                <React.Fragment key={hazard.id}>
                  {/* Danger Proximity Pulse Ring for Critical Hazards */}
                  {hazard.priorityLevel === 'Critical' && (
                    <Circle
                      center={[Number(hazard.lat), Number(hazard.lng)]}
                      radius={50}
                      pathOptions={{
                        color: '#EF4444',
                        fillColor: '#EF4444',
                        fillOpacity: 0.15,
                        weight: 1.5,
                        dashArray: '4, 4'
                      }}
                    />
                  )}

                  <Marker
                    position={[Number(hazard.lat), Number(hazard.lng)]}
                    icon={hazardIcon}
                  >
                    <Popup className="roadpulse-incident-popup" maxWidth={310} minWidth={280}>
                      <div className="p-3 space-y-2 text-xs font-sans">
                        <div className="flex items-center justify-between gap-1.5 border-b border-slate-100 pb-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                            {hazard.priorityLevel} Defect
                          </span>
                          <span className="font-mono text-[11px] font-bold text-slate-800">
                            Risk {hazard.riskScore}/100
                          </span>
                        </div>

                        <div>
                          <strong className="text-slate-900 text-xs block leading-snug">
                            {hazard.title}
                          </strong>
                          <p className="text-[11px] text-slate-600 mt-1 line-clamp-2">
                            {hazard.description}
                          </p>
                        </div>

                        <div className="bg-amber-50 p-2 rounded-lg border border-amber-200/80 text-[10.5px] text-amber-900 space-y-0.5">
                          <span className="font-bold block">Corridor Safety Impact:</span>
                          <span>Located within {hazard.distanceFromPathMeters}m of this driving path.</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedHazardModal(hazard)}
                          className="w-full py-1.5 bg-[#047857] hover:bg-[#065F46] text-white text-[11px] font-semibold rounded-lg flex items-center justify-center gap-1 transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Full Defect Report</span>
                        </button>
                      </div>
                    </Popup>
                  </Marker>
                </React.Fragment>
              );
            })}
          </MapContainer>

          {/* Floating Map Legend */}
          <div className="absolute bottom-3 left-3 z-[500] bg-white/95 backdrop-blur-md border border-[#DCE4E1] rounded-xl p-2.5 shadow-md text-[11px] space-y-1.5 pointer-events-auto hidden sm:block">
            <span className="font-bold text-slate-800 block text-[11px]">Map Legend</span>
            <div className="flex items-center gap-2">
              <span className="w-4 h-1.5 rounded-full bg-[#047857]" />
              <span className="text-slate-600 font-medium">SafeRoute Corridor</span>
            </div>
            {alternativeRoute && (
              <div className="flex items-center gap-2">
                <span className="w-4 h-1.5 rounded-full bg-[#64748B] border border-dashed border-slate-700" />
                <span className="text-slate-600">Alternative Direct Path</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626]" />
              <span className="text-slate-600">Active Road Hazard</span>
            </div>
          </div>
        </div>

        {/* Right Side: Route Information & Safety Evaluation Panel */}
        <div className="lg:col-span-4 space-y-4">
          {/* Active Route Overview Card */}
          {activeRoute && (
            <div className={`p-5 rounded-2xl border transition-all shadow-subtle ${
              activeRoute.isSafest
                ? 'bg-gradient-to-b from-emerald-50/70 to-white border-emerald-300 ring-2 ring-emerald-500/20'
                : 'bg-white border-slate-200'
            }`}>
              {/* Badge & Safety Score Banner */}
              <div className="flex items-center justify-between mb-3.5">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider border ${
                  activeRoute.isSafest
                    ? 'bg-emerald-100 text-[#047857] border-emerald-300'
                    : 'bg-amber-100 text-amber-800 border-amber-300'
                }`}>
                  {activeRoute.isSafest ? 'Safest Route Recommended' : 'Direct Path Selected'}
                </span>

                <div className="flex items-center gap-1.5 font-mono font-bold text-sm">
                  <ShieldCheck className="w-4 h-4 text-[#047857]" />
                  <span style={{ color: activeRoute.safetyColor }}>
                    Score: {activeRoute.safetyScore}/100
                  </span>
                </div>
              </div>

              {/* Travel Time & Distance */}
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-4xl font-extrabold text-[#0F172A] font-mono">
                  {activeRoute.durationMins}
                </span>
                <span className="text-base text-slate-600 font-medium">min</span>
                <span className="text-sm text-slate-400 font-mono">
                  ({activeRoute.distanceKm} km)
                </span>
              </div>

              {/* Safety Evaluation Tagline */}
              <p className={`text-xs font-semibold mb-4 ${
                activeRoute.isSafest ? 'text-[#047857]' : 'text-amber-800'
              }`}>
                {activeRoute.isSafest
                  ? 'Optimal surface condition · Dynamically steered around active hazards'
                  : 'Shorter distance with elevated defect & pothole exposure'}
              </p>

              {/* Hazard Count Statistics Row */}
              <div className="grid grid-cols-2 gap-2 p-3 bg-white rounded-xl border border-slate-200 text-xs mb-4">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Path Hazards
                  </span>
                  <span className={`font-mono font-bold text-sm ${
                    activeRoute.hazardCount === 0 ? 'text-[#047857]' : 'text-rose-600'
                  }`}>
                    {activeRoute.hazardCount} Encountered
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Critical Severity
                  </span>
                  <span className="font-mono font-bold text-sm text-slate-800">
                    {activeRoute.criticalCount} Critical
                  </span>
                </div>
              </div>

              {/* Route Alternatives Selection Pills */}
              {routes.length > 1 && (
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Compare Available Routes:
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {routes.map(r => {
                      const isSelected = r.id === activeRoute.id;
                      return (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => setSelectedRouteId(r.id)}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-emerald-50/90 border-[#047857] shadow-xs'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-bold text-slate-900 truncate">
                              {r.isSafest ? 'Safest' : 'Direct'}
                            </span>
                            <span className="font-mono font-semibold" style={{ color: r.safetyColor }}>
                              {r.safetyScore}%
                            </span>
                          </div>
                          <div className="text-[10.5px] text-slate-500 font-mono mt-0.5">
                            {r.durationMins}m · {r.distanceKm}km
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Hazards on Active Corridor List */}
          <div className="bg-white border border-[#DCE4E1] rounded-2xl p-4 shadow-subtle space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                <span>Hazards on this Corridor ({activeRoute?.hazardsOnRoute?.length || 0})</span>
              </h3>
            </div>

            {activeRoute?.hazardsOnRoute?.length === 0 ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-1">
                <CheckCircle2 className="w-6 h-6 text-[#047857] mx-auto" />
                <p className="text-xs font-bold text-emerald-950">100% Clear Corridor</p>
                <p className="text-[11px] text-emerald-800">
                  Zero active potholes or flooding detected along this selected road path.
                </p>
              </div>
            ) : (
              <div className="space-y-2 max-h-[170px] overflow-y-auto pr-1">
                {activeRoute?.hazardsOnRoute?.map(hazard => (
                  <div
                    key={hazard.id}
                    onClick={() => setSelectedHazardModal(hazard)}
                    className="p-2.5 rounded-xl border border-slate-100 hover:border-slate-300 bg-slate-50/70 hover:bg-white transition-all cursor-pointer space-y-1"
                  >
                    <div className="flex items-center justify-between gap-1 text-[11px]">
                      <span className="font-bold text-slate-800 truncate">
                        {hazard.categoryName || hazard.categoryId}
                      </span>
                      <span className={`text-[9px] font-bold uppercase px-1.5 py-0.2 rounded border ${
                        hazard.priorityLevel === 'Critical' 
                          ? 'bg-rose-50 text-rose-700 border-rose-200' 
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}>
                        {hazard.priorityLevel}
                      </span>
                    </div>
                    <p className="text-[10.5px] text-slate-600 truncate">
                      {hazard.title}
                    </p>
                    <div className="text-[9.5px] text-slate-400 font-mono flex items-center justify-between">
                      <span>Proximity: {hazard.distanceFromPathMeters}m from road</span>
                      <span className="text-[#047857] font-semibold">Click to inspect</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Turn-by-Turn Safety Guidance Accordion */}
          {activeRoute?.steps?.length > 0 && (
            <div className="bg-white border border-[#DCE4E1] rounded-2xl p-4 shadow-subtle space-y-2.5">
              <button
                type="button"
                onClick={() => setShowTurnByTurn(!showTurnByTurn)}
                className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-700 cursor-pointer"
              >
                <span className="flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5 text-[#047857]" />
                  <span>Turn Guidance ({activeRoute.steps.length} Steps)</span>
                </span>
                {showTurnByTurn ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {showTurnByTurn && (
                <div className="space-y-2 pt-2 border-t border-slate-100 max-h-[180px] overflow-y-auto pr-1">
                  {activeRoute.steps.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                      <span className="w-5 h-5 rounded-full bg-slate-100 border border-slate-200 text-slate-600 flex items-center justify-center text-[10px] font-mono font-bold shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-800 leading-tight">{step.instruction}</p>
                        <span className="text-[10px] text-slate-400 font-mono">{step.distance}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Full Hazard Inspection Modal when clicking hazard from map or list */}
      {selectedHazardModal && (
        <ReportDetailModal
          report={selectedHazardModal}
          onClose={() => setSelectedHazardModal(null)}
        />
      )}
    </div>
  );
}

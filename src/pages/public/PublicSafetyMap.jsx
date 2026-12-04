import React, { useState, useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  MapPin, 
  Eye, 
  Info, 
  RotateCcw, 
  Maximize2, 
  Crosshair, 
  Search, 
  X, 
  ThumbsUp, 
  Navigation, 
  Wrench, 
  Clock, 
  Building2, 
  Users
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ISSUE_CATEGORIES, DEFAULT_CITY_CENTER } from '../../utils/constants';
import StatusBadge from '../../components/common/StatusBadge';
import ReportDetailModal from '../../components/common/ReportDetailModal';
import RoadImage from '../../components/common/RoadImage';

// Fix Leaflet default icon path issues in React / Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Severity-based colors as required:
// Critical: Red, High: Orange, Medium: Yellow, Low: Green
function getSeverityColor(priorityLevel, isResolved = false) {
  if (isResolved) return '#059669'; // Verified Resolved Emerald
  switch (priorityLevel?.toLowerCase()) {
    case 'critical':
      return '#DC2626'; // Red
    case 'high':
      return '#EA580C'; // Orange
    case 'medium':
      return '#EAB308'; // Yellow
    case 'low':
      return '#16A34A'; // Green
    default:
      return '#EA580C';
  }
}

// Severity badge classes
function getSeverityBadgeStyle(priorityLevel) {
  switch (priorityLevel?.toLowerCase()) {
    case 'critical':
      return 'bg-red-50 text-red-700 border-red-200';
    case 'high':
      return 'bg-orange-50 text-orange-700 border-orange-200';
    case 'medium':
      return 'bg-amber-50 text-amber-800 border-amber-200';
    case 'low':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    default:
      return 'bg-slate-50 text-slate-700 border-slate-200';
  }
}

// Category-specific icons:
// - Pothole: pothole/road damage icon
// - Damaged Road: cracked road icon
// - Waterlogging: water droplet icon
// - Broken Streetlight: streetlight icon
// - Damaged Footpath: pedestrian/sidewalk icon
// - Unsafe Crossing: pedestrian crossing icon
function getCategoryIconSvg(categoryId, isResolved) {
  if (isResolved) {
    return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`;
  }

  switch (categoryId) {
    case 'pothole':
      return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M2 13h5l2 5 6-10 3 5h4"/><circle cx="12" cy="18" r="1.5" fill="#ffffff"/></svg>`;

    case 'damaged_road':
      return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22L7 2M20 22L17 2"/><path d="M12 2l1.5 5-3 5 3 6-1.5 4"/></svg>`;

    case 'waterlogging':
      return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`;

    case 'broken_streetlight':
    case 'streetlight':
      return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4"/><path d="M15 14c.2-.8.6-1.5 1.3-2.1A5 5 0 0 0 17 8a5 5 0 0 0-9.8-1.5"/><path d="M7 11.9c.7.6 1.1 1.3 1.3 2.1"/><line x1="2" y1="2" x2="22" y2="22" stroke="#ffffff" stroke-width="2.5"/></svg>`;

    case 'damaged_footpath':
    case 'footpath':
      return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4" r="2" fill="#ffffff"/><path d="M8 20l3-6 2 2v4"/><path d="M6 13l4-3 3 2 4-2"/><line x1="3" y1="21" x2="21" y2="21" stroke-dasharray="2 3"/></svg>`;

    case 'unsafe_crossing':
    case 'crossing':
      return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4" r="2" fill="#ffffff"/><path d="M9 17l3-5 2 2v3"/><path d="M7 10l3-2 3 2 3-1"/><line x1="4" y1="19" x2="8" y1="19" stroke-width="2.5"/><line x1="10" y1="19" x2="14" y2="19" stroke-width="2.5"/><line x1="16" y1="19" x2="20" y2="19" stroke-width="2.5"/></svg>`;

    default:
      return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
  }
}

// Icon cache dictionary prevents re-instantiating L.divIcon on every render,
// eliminating visual icon glitching and DOM node replacement cycles.
const PIN_ICON_CACHE = {};

function createStaticPinIcon(priorityLevel, categoryId, isResolved = false) {
  const pinColor = getSeverityColor(priorityLevel, isResolved);
  const isCritical = priorityLevel === 'Critical' && !isResolved;
  const isHigh = priorityLevel === 'High' && !isResolved;
  const iconSvg = getCategoryIconSvg(categoryId, isResolved);

  // Clean, high-performance SVG pin without any jittering CSS keyframe animations
  const pinHtml = `
    <div style="width: 32px; height: 42px; position: relative; cursor: pointer;">
      ${isCritical ? `
        <div style="position: absolute; top: -3px; left: -3px; width: 38px; height: 38px; border-radius: 50%; border: 2.5px solid #EF4444; opacity: 0.9; pointer-events: none;"></div>
      ` : isHigh ? `
        <div style="position: absolute; top: -2px; left: -2px; width: 36px; height: 36px; border-radius: 50%; border: 2px solid #F97316; opacity: 0.7; pointer-events: none;"></div>
      ` : ''}
      <svg width="32" height="42" viewBox="0 0 32 42" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter: drop-shadow(0 4px 6px rgba(0,0,0,0.35)); display: block;">
        <path d="M16 0C7.163 0 0 7.163 0 16C0 26 13.7 40.5 14.9 41.6C15.5 42.1 16.5 42.1 17.1 41.6C18.3 40.5 32 26 32 16C32 7.163 24.837 0 16 0Z" fill="${pinColor}" stroke="#ffffff" stroke-width="${isCritical ? '2.4' : '1.8'}"/>
        <circle cx="16" cy="15" r="10.5" fill="#0B1120" fill-opacity="0.35"/>
        <g transform="translate(8.5, 7.5)">
          ${iconSvg}
        </g>
      </svg>
    </div>
  `;

  return L.divIcon({
    className: 'custom-RoadPulse-marker',
    html: pinHtml,
    iconSize: [32, 42],
    iconAnchor: [16, 42],
    popupAnchor: [0, -42]
  });
}

function getMarkerIcon(priorityLevel, categoryId, isResolved = false) {
  const key = `${isResolved ? 'resolved' : priorityLevel?.toLowerCase() || 'medium'}_${categoryId}`;
  if (!PIN_ICON_CACHE[key]) {
    PIN_ICON_CACHE[key] = createStaticPinIcon(priorityLevel, categoryId, isResolved);
  }
  return PIN_ICON_CACHE[key];
}

// Formats incident reported date and time into clean, human-readable text
function formatIncidentDate(isoString) {
  if (!isoString) return 'Recently logged';
  try {
    const d = new Date(isoString);
    if (isNaN(d.getTime())) return isoString;
    return d.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  } catch {
    return isoString;
  }
}

// Derives actionable corrective action for each category
function getRecommendedAction(report) {
  if (report.recommendedAction) return report.recommendedAction;

  switch (report.categoryId) {
    case 'pothole':
      return 'Inspect road cavity depth and deploy immediate cold/hot-mix asphalt patch with safety barriers.';
    case 'damaged_road':
      return 'Inspect structural sub-base subsidence and arrange asphalt overlay milling and resurfacing.';
    case 'waterlogging':
      return 'Clear choked roadside catch basins, pump standing water, and restore proper stormwater flow gradient.';
    case 'broken_streetlight':
    case 'streetlight':
      return 'Replace non-functioning LED luminaire fixtures and repair damaged underground wiring connection.';
    case 'damaged_footpath':
    case 'footpath':
      return 'Re-lay cracked pedestrian tiles and restore even concrete walking grade.';
    case 'unsafe_crossing':
    case 'crossing':
      return 'Repaint high-visibility thermoplastic pedestrian zebra stripes and install advance warning signs.';
    default:
      return 'Inspect the damaged road section and arrange appropriate municipal engineering repairs.';
  }
}

// Controller component for programmatic map viewport updates
function MapController({ viewTarget, fitBoundsTarget }) {
  const map = useMap();

  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 200);
    return () => clearTimeout(timer);
  }, [map]);

  useEffect(() => {
    if (viewTarget && viewTarget.lat && viewTarget.lng) {
      map.flyTo([viewTarget.lat, viewTarget.lng], viewTarget.zoom || 14, {
        duration: 1.2,
        easeLinearity: 0.25
      });
    }
  }, [viewTarget, map]);

  useEffect(() => {
    if (fitBoundsTarget && fitBoundsTarget.length > 0) {
      const bounds = L.latLngBounds(fitBoundsTarget.map(r => [Number(r.lat), Number(r.lng)]));
      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
      }
    }
  }, [fitBoundsTarget, map]);

  return null;
}

// Keeps map clicks clean: clicking the empty map closes open popups,
// while clicking inside the popup or on pins never accidentally dismisses it.
function MapPopupManager() {
  const map = useMap();
  React.useEffect(() => {
    const handleMapClick = (e) => {
      if (e.originalEvent && e.originalEvent.target) {
        if (
          e.originalEvent.target.closest('.leaflet-popup') || 
          e.originalEvent.target.closest('.leaflet-marker-icon')
        ) {
          return;
        }
      }
      map.closePopup();
    };
    map.on('click', handleMapClick);
    return () => {
      map.off('click', handleMapClick);
    };
  }, [map]);
  return null;
}

// Compact, sleek, and high-performance interactive incident popup card
function IncidentPopupCard({
  report,
  isResolved,
  severityColor,
  severityBadgeClass,
  recommendedAction,
  formattedDate,
  onSelectReport,
  onVerify,
  hasVoted
}) {
  const cardRef = React.useRef(null);
  const map = useMap();

  React.useEffect(() => {
    if (cardRef.current) {
      // Disable scroll propagation so scrolling within the card does not zoom the map
      L.DomEvent.disableScrollPropagation(cardRef.current);
    }
  }, []);

  return (
    <div 
      ref={cardRef}
      className="w-[295px] sm:w-[315px] bg-white text-[#0F172A] rounded-2xl overflow-hidden font-sans select-text shadow-sm"
      onMouseDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      onDoubleClick={(e) => e.stopPropagation()}
    >
      {/* Top Accent Gradient Bar matching incident severity */}
      <div 
        className="h-1.5 w-full shrink-0" 
        style={{ 
          background: isResolved 
            ? 'linear-gradient(90deg, #059669, #10B981)' 
            : severityColor === '#DC2626' 
            ? 'linear-gradient(90deg, #DC2626, #EF4444)' 
            : severityColor === '#EA580C' 
            ? 'linear-gradient(90deg, #EA580C, #F97316)' 
            : severityColor === '#EAB308' 
            ? 'linear-gradient(90deg, #D97706, #F59E0B)' 
            : 'linear-gradient(90deg, #16A34A, #22C55E)' 
        }}
      />

      {/* Header: Category Badge, Name, Severity & Ticket */}
      <div className="p-3 pb-2 bg-gradient-to-b from-slate-50/90 to-white border-b border-slate-100 pr-9">
        <div className="flex items-center justify-between gap-1.5 mb-1">
          <div className="flex items-center gap-1.5 min-w-0">
            <span 
              className="w-5 h-5 rounded-md flex items-center justify-center text-white shrink-0 shadow-xs" 
              style={{ backgroundColor: severityColor }}
              dangerouslySetInnerHTML={{ __html: getCategoryIconSvg(report.categoryId, isResolved) }}
            />
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 truncate">
              {report.categoryName}
            </span>
          </div>

          <span 
            className={`text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border shadow-2xs shrink-0 ${severityBadgeClass}`}
          >
            {report.priorityLevel}
          </span>
        </div>

        <h3 className="text-[13px] font-bold text-[#0F172A] leading-snug tracking-tight line-clamp-2">
          {report.title}
        </h3>
      </div>

      {/* Compact Content: Thumbnail + Location & Metrics */}
      <div className="p-3 space-y-2 text-xs">
        <div className="flex items-start gap-2.5">
          {/* Photo Thumbnail if available */}
          {report.imageUrl && (
            <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200/80 shadow-2xs">
              <RoadImage
                src={report.resolutionImageUrl || report.imageUrl}
                alt={report.title}
                categoryId={report.categoryId}
                isResolved={report.isResolved}
                containerClassName="w-16 h-16"
                aspectRatio="aspect-square"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              <div 
                className="absolute bottom-0.5 left-0.5 right-0.5 text-[8.5px] font-mono font-bold text-center text-white bg-black/60 rounded px-0.5"
              >
                {report.riskScore}/100
              </div>
            </div>
          )}

          {/* Details Column */}
          <div className="flex-1 min-w-0 space-y-1">
            <div className="flex items-start gap-1 text-slate-800 font-medium text-[11.5px] leading-tight">
              <MapPin className="w-3.5 h-3.5 text-[#047857] shrink-0 mt-0.5" />
              <span className="line-clamp-2">{report.locationName}</span>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
              <StatusBadge status={report.status} size="xs" />
              <span className="text-[10px] text-slate-500 font-medium flex items-center gap-1">
                <Users className="w-3 h-3 text-[#047857]" />
                {report.communityConfirmations} verified
              </span>
            </div>
          </div>
        </div>

        {/* Short observation preview */}
        <p className="text-slate-600 text-[11px] leading-relaxed line-clamp-2 border-l-2 border-emerald-500/50 pl-2 bg-slate-50/60 py-1 rounded-r-md">
          {report.description}
        </p>

        {/* Action Buttons: View Full Report, Directions, +1 */}
        <div className="flex items-center gap-1.5 pt-1 border-t border-slate-100">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              map.closePopup();
              onSelectReport(report);
            }}
            className="flex-1 py-1.5 px-2 bg-[#047857] hover:bg-[#065F46] active:bg-[#064E3B] text-white font-semibold text-xs rounded-xl transition-all flex items-center justify-center gap-1 shadow-sm hover:shadow active:scale-[0.98] cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View Full Report</span>
          </button>

          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${report.lat},${report.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="py-1.5 px-2.5 bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-700 font-semibold text-xs rounded-xl border border-slate-300 hover:border-slate-400 transition-colors flex items-center justify-center gap-1 cursor-pointer shadow-2xs active:scale-[0.98]"
            title="Open navigation directions in Google Maps"
          >
            <Navigation className="w-3.5 h-3.5 text-[#047857]" />
            <span>Directions</span>
          </a>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onVerify(report.id);
            }}
            disabled={hasVoted}
            className={`py-1.5 px-2 text-xs font-semibold rounded-xl border transition-all flex items-center justify-center gap-1 active:scale-[0.98] ${
              hasVoted
                ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                : 'bg-emerald-50 hover:bg-emerald-100 active:bg-emerald-200 text-[#047857] border-emerald-300 hover:border-emerald-400 cursor-pointer shadow-2xs'
            }`}
            title="Confirm this hazard report"
          >
            <ThumbsUp className="w-3.5 h-3.5" />
            <span>{hasVoted ? '✓' : '+1'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// All 24 Chennai Metropolitan Localities
const CHENNAI_HUBS = [
  { name: 'Anna Salai', lat: 13.0569, lng: 80.2525, zoom: 15 },
  { name: 'T. Nagar', lat: 13.0418, lng: 80.2341, zoom: 15 },
  { name: 'Adyar', lat: 13.0064, lng: 80.2575, zoom: 15 },
  { name: 'Velachery', lat: 12.9815, lng: 80.2180, zoom: 15 },
  { name: 'Guindy', lat: 13.0067, lng: 80.2030, zoom: 15 },
  { name: 'Tambaram', lat: 12.9249, lng: 80.1280, zoom: 14 },
  { name: 'Porur', lat: 13.0358, lng: 80.1585, zoom: 15 },
  { name: 'Kodambakkam', lat: 13.0528, lng: 80.2245, zoom: 15 },
  { name: 'Anna Nagar', lat: 13.0850, lng: 80.2101, zoom: 15 },
  { name: 'Nungambakkam', lat: 13.0604, lng: 80.2415, zoom: 15 },
  { name: 'Mylapore', lat: 13.0368, lng: 80.2676, zoom: 15 },
  { name: 'Besant Nagar', lat: 12.9982, lng: 80.2707, zoom: 15 },
  { name: 'Perungudi', lat: 12.9654, lng: 80.2461, zoom: 15 },
  { name: 'OMR', lat: 12.9415, lng: 80.2380, zoom: 14 },
  { name: 'Sholinganallur', lat: 12.9010, lng: 80.2279, zoom: 14 },
  { name: 'Chromepet', lat: 12.9516, lng: 80.1410, zoom: 15 },
  { name: 'Pallavaram', lat: 12.9675, lng: 80.1491, zoom: 15 },
  { name: 'Ambattur', lat: 13.1143, lng: 80.1548, zoom: 15 },
  { name: 'Vadapalani', lat: 13.0500, lng: 80.2120, zoom: 15 },
  { name: 'Egmore', lat: 13.0784, lng: 80.2608, zoom: 15 },
  { name: 'Royapettah', lat: 13.0537, lng: 80.2625, zoom: 15 },
  { name: 'Thiruvanmiyur', lat: 12.9830, lng: 80.2594, zoom: 15 },
  { name: 'Koyambedu', lat: 13.0694, lng: 80.1948, zoom: 15 },
  { name: 'Kathipara Junction', lat: 13.0080, lng: 80.2030, zoom: 16 }
];

export default function PublicSafetyMap() {
  const { reports, verifyIssue, userVotes, refreshReports } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [severityFilter, setSeverityFilter] = useState('ALL');
  const [selectedLocality, setSelectedLocality] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReport, setSelectedReport] = useState(null);
  const [viewTarget, setViewTarget] = useState({
    lat: DEFAULT_CITY_CENTER.lat,
    lng: DEFAULT_CITY_CENTER.lng,
    zoom: DEFAULT_CITY_CENTER.zoom || 13,
    timestamp: Date.now()
  });
  const [fitBoundsTrigger, setFitBoundsTrigger] = useState(null);
  const [locationStatus, setLocationStatus] = useState(null);

  // Sync latest reports on mount and listen to cross-tab storage changes
  useEffect(() => {
    if (refreshReports) {
      refreshReports();
    }

    const handleStorageChange = (e) => {
      if (e.key && e.key.includes('RoadPulse_reports')) {
        if (refreshReports) refreshReports();
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [refreshReports]);

  // Validate coordinates
  const isValidCoordinate = (lat, lng) => {
    const nLat = Number(lat);
    const nLng = Number(lng);
    return !isNaN(nLat) && !isNaN(nLng) && nLat >= -90 && nLat <= 90 && nLng >= -180 && nLng <= 180;
  };

  const validReports = useMemo(() => {
    return reports.filter(r => r && isValidCoordinate(r.lat, r.lng));
  }, [reports]);

  // Compute category counts dynamically for every category in ISSUE_CATEGORIES
  const categoryCounts = useMemo(() => {
    const counts = { ALL: validReports.length, resolved: 0 };
    ISSUE_CATEGORIES.forEach(cat => {
      counts[cat.id] = 0;
    });

    validReports.forEach(r => {
      if (r.isResolved || r.status === 'Resolved and Verified') {
        counts.resolved += 1;
      }
      if (counts[r.categoryId] !== undefined && !r.isResolved && r.status !== 'Resolved and Verified') {
        counts[r.categoryId] += 1;
      }
    });
    return counts;
  }, [validReports]);

  // Filter markers based on category, severity, status, locality and search query
  const filteredReports = useMemo(() => {
    return validReports.filter((r) => {
      // Category filter
      const matchesCategory = 
        selectedCategory === 'ALL' || 
        (selectedCategory === 'resolved' ? (r.isResolved || r.status === 'Resolved and Verified') : r.categoryId === selectedCategory);
      
      // Status filter
      let matchesStatus = true;
      if (statusFilter === 'ACTIVE') {
        matchesStatus = !r.isResolved && r.status !== 'Resolved and Verified';
      } else if (statusFilter === 'RESOLVED') {
        matchesStatus = r.isResolved || r.status === 'Resolved and Verified';
      } else if (statusFilter !== 'ALL') {
        matchesStatus = r.status === statusFilter;
      }

      // Severity filter
      const matchesSeverity = 
        severityFilter === 'ALL' || r.priorityLevel === severityFilter;

      // Locality filter
      const matchesLocality = 
        selectedLocality === 'ALL' || 
        (r.locationName && r.locationName.toLowerCase().includes(selectedLocality.toLowerCase()));

      // Search query
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch = !query || 
        (r.title && r.title.toLowerCase().includes(query)) ||
        (r.locationName && r.locationName.toLowerCase().includes(query)) ||
        (r.categoryName && r.categoryName.toLowerCase().includes(query)) ||
        (r.id && r.id.toLowerCase().includes(query));

      return matchesCategory && matchesStatus && matchesSeverity && matchesLocality && matchesSearch;
    });
  }, [validReports, selectedCategory, statusFilter, severityFilter, selectedLocality, searchQuery]);

  const handleRecenterChennai = () => {
    setSelectedLocality('ALL');
    setViewTarget({
      lat: DEFAULT_CITY_CENTER.lat,
      lng: DEFAULT_CITY_CENTER.lng,
      zoom: 13,
      timestamp: Date.now()
    });
  };

  const handleFitAllMarkers = () => {
    if (filteredReports.length > 0) {
      setFitBoundsTrigger([...filteredReports]);
    } else if (validReports.length > 0) {
      setFitBoundsTrigger([...validReports]);
    }
  };

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      setLocationStatus('Geolocation not supported on this device');
      setTimeout(() => setLocationStatus(null), 3000);
      return;
    }

    setLocationStatus('Locating GPS...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setViewTarget({
          lat: latitude,
          lng: longitude,
          zoom: 15,
          timestamp: Date.now()
        });
        setLocationStatus('Centered to your GPS location');
        setTimeout(() => setLocationStatus(null), 3000);
      },
      (err) => {
        console.warn('Geolocation error:', err);
        setLocationStatus('GPS unavailable or permission denied');
        setTimeout(() => setLocationStatus(null), 3000);
      },
      { timeout: 8000, enableHighAccuracy: true }
    );
  };

  const handleLocalitySelect = (localityName) => {
    // If the user clicks the currently selected locality again or selects 'ALL',
    // toggle off / unselect and show all incidents across all Chennai localities
    if (selectedLocality === localityName || localityName === 'ALL') {
      setSelectedLocality('ALL');
      setViewTarget({
        lat: DEFAULT_CITY_CENTER.lat,
        lng: DEFAULT_CITY_CENTER.lng,
        zoom: 12.5,
        timestamp: Date.now()
      });
      setLocationStatus('Viewing all Chennai localities');
      setTimeout(() => setLocationStatus(null), 2500);
    } else {
      // Filter to the clicked locality and fly to its coordinates
      setSelectedLocality(localityName);
      const hub = CHENNAI_HUBS.find(h => h.name.toLowerCase() === localityName.toLowerCase());
      if (hub) {
        setViewTarget({ lat: hub.lat, lng: hub.lng, zoom: hub.zoom || 15, timestamp: Date.now() });
        setLocationStatus(`Filtered to ${localityName} · Click again to show all`);
        setTimeout(() => setLocationStatus(null), 2500);
      }
    }
  };

  return (
    <div className="space-y-3.5 animate-fade-in flex flex-col min-h-[640px] h-[calc(100vh-7.5rem)]">
      {/* Top Map Filter & Action Controls */}
      <div className="bg-white border border-[#DCE4E1] rounded-2xl p-4 shrink-0 shadow-subtle space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-50 text-[#047857] border border-emerald-100">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-lg sm:text-xl font-bold text-[#0F172A] leading-tight tracking-tight">
                  Public Safety Geospatial Map
                </h1>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#047857] border border-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-[#059669] animate-pulse" />
                  Live Sync
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#475569] mt-0.5">
                Click any incident icon to view detailed hazard telemetry, severity rating, and recommended repair procedure.
              </p>
            </div>
          </div>

          {/* Search, Filters & Quick Actions */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#475569] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search street or defect..."
                className="bg-[#F8FAFC] border border-[#DCE4E1] rounded-xl pl-9 pr-7 py-1.5 text-xs sm:text-sm text-[#0F172A] placeholder:text-[#475569] focus:outline-none focus:border-[#047857] transition-colors w-40 sm:w-52"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#475569] hover:text-[#0F172A]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Chennai Locality Dropdown */}
            <select
              value={selectedLocality}
              onChange={(e) => handleLocalitySelect(e.target.value)}
              className="bg-[#F8FAFC] border border-[#DCE4E1] rounded-xl px-2.5 py-1.5 text-xs text-[#0F172A] focus:outline-none focus:border-[#047857] transition-colors cursor-pointer"
            >
              <option value="ALL">All Localities (24)</option>
              {CHENNAI_HUBS.map(hub => (
                <option key={hub.name} value={hub.name}>{hub.name}</option>
              ))}
            </select>

            {/* Severity Filter */}
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="bg-[#F8FAFC] border border-[#DCE4E1] rounded-xl px-2.5 py-1.5 text-xs text-[#0F172A] focus:outline-none focus:border-[#047857] transition-colors cursor-pointer"
            >
              <option value="ALL">All Severities</option>
              <option value="Critical">Critical (Red)</option>
              <option value="High">High (Orange)</option>
              <option value="Medium">Medium (Yellow)</option>
              <option value="Low">Low (Green)</option>
            </select>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-[#F8FAFC] border border-[#DCE4E1] rounded-xl px-2.5 py-1.5 text-xs text-[#0F172A] focus:outline-none focus:border-[#047857] transition-colors cursor-pointer"
            >
              <option value="ALL">All Statuses ({validReports.length})</option>
              <option value="ACTIVE">Active Hazards</option>
              <option value="Reported">Reported</option>
              <option value="Under Verification">Under Verification</option>
              <option value="Assigned">Assigned</option>
              <option value="Work in Progress">Work in Progress</option>
              <option value="RESOLVED">Verified Repaired</option>
              <option value="Reopened">Reopened</option>
            </select>

            {/* Navigation Actions */}
            <div className="flex items-center gap-1 bg-[#F1F5F4] p-1 rounded-xl border border-[#DCE4E1]">
              <button
                onClick={handleRecenterChennai}
                title="Recenter on Chennai Central"
                className="px-2 py-1 text-[#475569] hover:text-[#047857] hover:bg-white rounded-lg transition-colors flex items-center gap-1 text-xs font-medium cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Reset</span>
              </button>

              <button
                onClick={handleFitAllMarkers}
                title="Fit map bounds to all markers"
                className="px-2 py-1 text-[#475569] hover:text-[#047857] hover:bg-white rounded-lg transition-colors flex items-center gap-1 text-xs font-medium cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Fit All</span>
              </button>

              <button
                onClick={handleLocateMe}
                title="Center to my device GPS"
                className="px-2 py-1 text-[#475569] hover:text-amber-700 hover:bg-white rounded-lg transition-colors flex items-center gap-1 text-xs font-medium cursor-pointer"
              >
                <Crosshair className="w-3.5 h-3.5" />
                <span className="hidden md:inline">GPS</span>
              </button>
            </div>

            {/* Plotted Badge */}
            <span className="text-xs font-mono font-medium text-[#047857] bg-[#ECFDF5] px-2.5 py-1 rounded-xl border border-emerald-200 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#059669]" />
              {filteredReports.length} Plotted
            </span>
          </div>
        </div>

        {/* Category Filter Pills (All 10 Categories + All + Repaired) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5 text-xs no-scrollbar pt-2 border-t border-[#DCE4E1]">
          <button
            onClick={() => setSelectedCategory('ALL')}
            className={`px-3 py-1.5 rounded-xl font-medium transition-colors whitespace-nowrap flex items-center gap-2 cursor-pointer ${
              selectedCategory === 'ALL'
                ? 'bg-[#ECFDF5] text-[#047857] border border-emerald-300 font-semibold shadow-sm'
                : 'bg-[#F1F5F4] text-[#475569] hover:text-[#0F172A] border border-[#DCE4E1] hover:bg-white'
            }`}
          >
            <span>All Issues</span>
            <span className={`text-[11px] px-1.5 py-0.5 rounded font-mono ${selectedCategory === 'ALL' ? 'bg-emerald-100 text-[#047857]' : 'bg-white text-[#475569] border border-[#DCE4E1]'}`}>
              {categoryCounts.ALL}
            </span>
          </button>

          {ISSUE_CATEGORIES.map(cat => {
            const count = categoryCounts[cat.id] || 0;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl font-medium transition-colors whitespace-nowrap flex items-center gap-2 cursor-pointer ${
                  isSelected
                    ? `${cat.bgLight} font-semibold shadow-sm border`
                    : 'bg-[#F1F5F4] text-[#475569] hover:text-[#0F172A] border border-[#DCE4E1] hover:bg-white'
                }`}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                <span>{cat.name}</span>
                <span className="text-[11px] px-1.5 py-0.5 rounded bg-white/80 font-mono font-medium border border-black/5">
                  {count}
                </span>
              </button>
            );
          })}

          <button
            onClick={() => setSelectedCategory('resolved')}
            className={`px-3 py-1.5 rounded-xl font-medium transition-colors whitespace-nowrap flex items-center gap-2 cursor-pointer ${
              selectedCategory === 'resolved'
                ? 'bg-emerald-50 text-[#047857] border border-emerald-300 font-semibold shadow-sm'
                : 'bg-[#F1F5F4] text-[#475569] hover:text-[#047857] border border-[#DCE4E1] hover:bg-white'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#059669]" />
            <span>Verified Repaired</span>
            <span className="text-[11px] px-1.5 py-0.5 rounded bg-emerald-100 text-[#047857] font-mono font-medium">
              {categoryCounts.resolved}
            </span>
          </button>
        </div>
      </div>

      {/* Chennai Neighborhood Quick-Jump Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs no-scrollbar shrink-0 px-1">
        <span className="text-[#475569] font-medium text-xs whitespace-nowrap">
          24 Hubs:
        </span>
        {CHENNAI_HUBS.map((hub) => {
          const isSelected = selectedLocality === hub.name;
          return (
            <button
              key={hub.name}
              onClick={() => handleLocalitySelect(hub.name)}
              className={`px-2.5 py-1 rounded-lg border text-xs whitespace-nowrap transition-colors shadow-xs cursor-pointer flex items-center gap-1 ${
                isSelected
                  ? 'bg-[#047857] text-white border-[#047857] font-semibold'
                  : 'bg-white hover:bg-[#F1F5F4] border-[#DCE4E1] text-[#0F172A]'
              }`}
              title={isSelected ? `Click again to unselect ${hub.name} and show all cities` : `Filter to ${hub.name}`}
            >
              <span>{hub.name}</span>
              {isSelected && <span className="text-[10px] opacity-80 font-bold">✕</span>}
            </button>
          );
        })}
      </div>

      {/* Status banner */}
      {locationStatus && (
        <div className="bg-emerald-50 border border-emerald-200 text-[#047857] text-xs px-3 py-1.5 rounded-xl flex items-center gap-2">
          <Info className="w-3.5 h-3.5 shrink-0" />
          <span>{locationStatus}</span>
        </div>
      )}

      {/* Main Map Container */}
      <div className="flex-1 rounded-2xl overflow-hidden border border-[#DCE4E1] relative shadow-2xl bg-white">
        <MapContainer
          center={[DEFAULT_CITY_CENTER.lat, DEFAULT_CITY_CENTER.lng]}
          zoom={DEFAULT_CITY_CENTER.zoom || 13}
          scrollWheelZoom={true}
          style={{ height: '100%', width: '100%' }}
        >
          {/* OpenStreetMap Real-Road Tile Layer */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            maxZoom={19}
          />

          {/* Dynamic Map Controller for smooth centering and fitting bounds */}
          <MapController 
            viewTarget={viewTarget} 
            fitBoundsTarget={fitBoundsTrigger} 
          />

          {/* Map Popup Manager ensures map clicks close popups while internal popup clicks work seamlessly */}
          <MapPopupManager />

          {/* Render All Individual Incident Pins with Exact Severity Colors & Category Glyphs */}
          {filteredReports.map((report) => {
            const isResolved = report.isResolved || report.status === 'Resolved and Verified';
            const severityColor = getSeverityColor(report.priorityLevel, isResolved);
            const severityBadgeClass = getSeverityBadgeStyle(report.priorityLevel);
            const markerIcon = getMarkerIcon(report.priorityLevel, report.categoryId, isResolved);
            const hasVoted = !!userVotes[report.id];
            const recommendedAction = getRecommendedAction(report);
            const formattedDate = formatIncidentDate(report.reportedAt);

            return (
              <Marker
                key={report.id}
                position={[Number(report.lat), Number(report.lng)]}
                icon={markerIcon}
              >
                {/* Clean, Modern, Speech-Bubble Leaflet Information Popup */}
                <Popup 
                  className="roadpulse-incident-popup" 
                  maxWidth={325} 
                  minWidth={285}
                  autoPan={true}
                  autoPanPaddingTopLeft={[20, 75]}
                  autoPanPaddingBottomRight={[20, 20]}
                  keepInView={true}
                  closeOnClick={false}
                >
                  <IncidentPopupCard
                    report={report}
                    isResolved={isResolved}
                    severityColor={severityColor}
                    severityBadgeClass={severityBadgeClass}
                    recommendedAction={recommendedAction}
                    formattedDate={formattedDate}
                    onSelectReport={setSelectedReport}
                    onVerify={verifyIssue}
                    hasVoted={hasVoted}
                  />
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>

        {/* Floating Incident Legend */}
        <div className="absolute bottom-4 right-4 z-[1000] bg-white/95 backdrop-blur-md border border-[#DCE4E1] rounded-xl p-3.5 shadow-lg max-w-xs text-xs space-y-2.5 hidden sm:block pointer-events-auto">
          {/* Severity Colors Section */}
          <div>
            <span className="text-xs font-semibold text-[#0F172A] block flex items-center gap-1.5 mb-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#047857]" />
              <span>Severity Legend</span>
            </span>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626] shrink-0" />
                <span className="text-[#475569]">Critical (Red)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EA580C] shrink-0" />
                <span className="text-[#475569]">High (Orange)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EAB308] shrink-0" />
                <span className="text-[#475569]">Medium (Yellow)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] shrink-0" />
                <span className="text-[#475569]">Low (Green)</span>
              </div>
            </div>
          </div>

          {/* Category Glyphs Section */}
          <div className="pt-2 border-t border-[#DCE4E1]">
            <span className="text-[11px] font-semibold text-[#0F172A] block mb-1.5">
              6 Category Symbols
            </span>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[10px] text-slate-600">
              <span className="truncate">Crater: Pothole</span>
              <span className="truncate">Fracture: Damaged Rd</span>
              <span className="truncate">Droplet: Waterlogging</span>
              <span className="truncate">Lamp: Streetlight</span>
              <span className="truncate">Pedestrian: Footpath</span>
              <span className="truncate">Crossing: Unsafe X-ing</span>
            </div>
          </div>
        </div>

        {/* Real-time synchronization indicator */}
        <div className="absolute top-4 left-14 z-[1000] bg-white/95 backdrop-blur-md border border-[#DCE4E1] rounded-lg px-2.5 py-1 text-xs text-[#0F172A] shadow-md hidden md:flex items-center gap-1.5 pointer-events-none">
          <span className="w-2 h-2 rounded-full bg-[#059669] animate-pulse" />
          <span>Click any marker to open incident popup</span>
        </div>
      </div>

      {/* Full Report Details Modal */}
      {selectedReport && (
        <ReportDetailModal
          report={selectedReport}
          onClose={() => setSelectedReport(null)}
        />
      )}
    </div>
  );
}

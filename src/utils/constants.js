export const ISSUE_CATEGORIES = [
  {
    id: 'pothole',
    name: 'Pothole',
    description: 'Road surface cavity or crater causing vehicular damage or accident hazard',
    baseSeverity: 75,
    icon: 'AlertTriangle',
    color: '#DC2626',
    bgLight: 'bg-red-50 text-red-700 border-red-200',
    defaultSLA: '48 Hours',
    department: 'Public Works Department (Roads)',
    image: '/assets/pothole.jpg'
  },
  {
    id: 'damaged_road',
    name: 'Damaged Road',
    description: 'Cracked, eroded, uneven asphalt or sinking road surface',
    baseSeverity: 70,
    icon: 'AlertOctagon',
    color: '#EA580C',
    bgLight: 'bg-orange-50 text-orange-700 border-orange-200',
    defaultSLA: '72 Hours',
    department: 'Civil Infrastructure Division',
    image: '/assets/damaged-road.jpg'
  },
  {
    id: 'broken_streetlight',
    name: 'Broken Streetlight',
    description: 'Non-functioning or flickering light creating dangerous dark spots at night',
    baseSeverity: 60,
    icon: 'LightbulbOff',
    color: '#EAB308',
    bgLight: 'bg-amber-50 text-amber-700 border-amber-200',
    defaultSLA: '24 Hours',
    department: 'Electrical & Lighting Board',
    image: '/assets/broken-streetlight.jpg'
  },
  {
    id: 'waterlogging',
    name: 'Waterlogging',
    description: 'Standing stormwater inundation concealing underwater hazards',
    baseSeverity: 80,
    icon: 'Waves',
    color: '#2563EB',
    bgLight: 'bg-blue-50 text-blue-700 border-blue-200',
    defaultSLA: '24 Hours',
    department: 'Stormwater & Drainage Division',
    image: '/assets/waterlogging.jpg'
  },
  {
    id: 'damaged_footpath',
    name: 'Damaged Footpath',
    description: 'Broken pavement tiles, open drainage slabs or obstructed walkways',
    baseSeverity: 50,
    icon: 'Footprints',
    color: '#7C3AED',
    bgLight: 'bg-purple-50 text-purple-700 border-purple-200',
    defaultSLA: '96 Hours',
    department: 'Pedestrian Infrastructure Wing',
    image: '/assets/damaged-footpath.jpg'
  },
  {
    id: 'unsafe_crossing',
    name: 'Unsafe Crossing',
    description: 'Faded zebra crossing, missing signage or high-speed pedestrian conflict zone',
    baseSeverity: 85,
    icon: 'ShieldAlert',
    color: '#7C3AED',
    bgLight: 'bg-purple-50 text-purple-700 border-purple-200',
    defaultSLA: '48 Hours',
    department: 'Traffic Safety Police & Engineering',
    image: '/assets/unsafe-crossing.jpg'
  }
];

export const STATUS_TYPES = {
  REPORTED: {
    label: 'Reported',
    color: '#0284C7',
    bg: 'bg-sky-50 text-sky-800 border-sky-200',
    step: 1
  },
  UNDER_VERIFICATION: {
    label: 'Under Verification',
    color: '#7C3AED',
    bg: 'bg-purple-50 text-purple-800 border-purple-200',
    step: 2
  },
  ASSIGNED: {
    label: 'Assigned',
    color: '#4F46E5',
    bg: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    step: 3
  },
  WORK_IN_PROGRESS: {
    label: 'Work in Progress',
    color: '#B45309',
    bg: 'bg-amber-50 text-amber-800 border-amber-200',
    step: 4
  },
  AWAITING_COMMUNITY_VALIDATION: {
    label: 'Awaiting Community Validation',
    color: '#0F766E',
    bg: 'bg-teal-50 text-teal-800 border-teal-200',
    step: 5
  },
  RESOLVED: {
    label: 'Resolved and Verified',
    color: '#047857',
    bg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    step: 6
  },
  REOPENED: {
    label: 'Reopened',
    color: '#B91C1C',
    bg: 'bg-rose-50 text-rose-800 border-rose-200',
    step: 0
  }
};

export const DEFAULT_CITY_CENTER = {
  lat: 13.0827, // Chennai, Tamil Nadu
  lng: 80.2707,
  zoom: 13,
  cityName: 'Chennai, Tamil Nadu'
};

export const POPULAR_LOCATIONS = [
  { name: 'Anna Salai (Mount Road), Thousand Lights, Chennai', lat: 13.0569, lng: 80.2525, zone: 'Commercial / Transit Corridor' },
  { name: 'Usman Road, T. Nagar, Chennai', lat: 13.0418, lng: 80.2341, zone: 'High Density Commercial' },
  { name: 'Kamarajar Salai (Marina Beach Road), Chennai', lat: 13.0475, lng: 80.2825, zone: 'Coastal Arterial Highway' },
  { name: 'Kathipara Junction, Guindy, Chennai', lat: 13.0067, lng: 80.2030, zone: 'Major Transit Hub' },
  { name: 'Rajiv Gandhi IT Expressway (OMR), Tidel Park, Chennai', lat: 12.9892, lng: 80.2458, zone: 'IT Corridor / Heavy Freight' },
  { name: 'Poonamallee High Road (Near Central), Chennai', lat: 13.0827, lng: 80.2757, zone: 'Central Business District' },
  { name: 'Sardar Patel Road, Adyar, Chennai', lat: 13.0064, lng: 80.2575, zone: 'Hospital & School Zone' }
];

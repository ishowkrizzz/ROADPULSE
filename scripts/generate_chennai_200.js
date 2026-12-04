import fs from 'fs';
import path from 'path';

const LOCALITIES = [
  { name: 'Anna Salai', lat: 13.0569, lng: 80.2525, streets: ['Near Thousand Lights Mosque Signal', 'Opposite Spencer Plaza', 'Near DMS Metro Station', 'Nandanam YMCA Junction', 'Near Gemini Flyover Descent', 'Near Saidapet Maraimalai Adigal Bridge', 'Near Anand Theatre Junction', 'Near Simpson & Co Poompuhar Stretch'] },
  { name: 'T. Nagar', lat: 13.0418, lng: 80.2341, streets: ['South Usman Road Flyover Ramp', 'North Usman Road near Panagal Park', 'Pondy Bazaar Pedestrian Plaza', 'Ranganathan Street Market Entrance', 'GN Chetty Road near Vani Mahal', 'Venkatanarayana Road near Natesan Park', 'Burkit Road Corner', 'Bazullah Road Residential Stretch'] },
  { name: 'Adyar', lat: 13.0064, lng: 80.2575, streets: ['Sardar Patel Road near IIT Main Gate', 'Lattice Bridge (LB) Road near Depot', 'Gandhi Nagar 2nd Main Road', 'Malar Hospital Junction near Adyar Bridge', 'Kasturibai Nagar 3rd Cross Street', 'Indira Nagar Water Tank Corner', 'Canal Bank Road along Buckingham Canal', 'Besant Avenue Road'] },
  { name: 'Velachery', lat: 12.9815, lng: 80.2180, streets: ['Velachery Bypass Road near Phoenix Marketcity', '100 Feet Inner Ring Road near Vijayanagar Terminus', 'Taramani Link Road MRTS Underpass', 'Dhandeeswaram Main Road', 'Baby Nagar Stormwater Culvert', 'Guru Nanak College Outer Curve', 'Kaiveli Junction towards Madipakkam', 'Bhuvaneshwari Nagar 1st Main Road'] },
  { name: 'Guindy', lat: 13.0067, lng: 80.2030, streets: ['Guindy Industrial Estate Ekkattuthangal Ramp', 'GST Road near Guindy Railway Station', 'Race Course Road Outer Perimeter', 'CIPET Junction on TVK Industrial Estate', 'Halda Junction near Raj Bhavan', 'Alandur Metro Feeder Road', 'Five Furlong Road Intersection', 'Labour Colony Road'] },
  { name: 'Tambaram', lat: 12.9249, lng: 80.1280, streets: ['GST Road near Tambaram Sanatorium', 'Mudichur Road Railway Level Crossing', 'Tambaram West Bus Terminus Approach', 'Shanmugam Road Commercial Area', 'Velachery Main Road East Tambaram Corner', 'Camp Road Junction near Selaiyur', 'Kadapperi Lake Bund Road', 'Gandhi Road West Tambaram'] },
  { name: 'Porur', lat: 13.0358, lng: 80.1585, streets: ['Mount-Poonamallee Road near Porur Roundtana', 'Kundrathur Main Road near Porur Lake', 'Ramachandra Hospital Emergency Gate', 'Karambakkam 1st Main Road', 'Arcot Road Porur Signal Junction', 'DLF Cybercity Service Road', 'Maduravoyal Bypass Flyover Underpass', 'Mugalivakkam Main Road'] },
  { name: 'Kodambakkam', lat: 13.0528, lng: 80.2245, streets: ['Arcot Road near Power House Signal', 'Station Road near Kodambakkam Railway Station', 'Meenakshi College Subway Approach', 'Rangarajapuram Flyover Ramp', 'United India Colony 4th Main Road', 'Puliyur 1st Lane near Trustpuram', 'Viswanathapuram Main Road', 'Zackaria Colony 2nd Street'] },
  { name: 'Anna Nagar', lat: 13.0850, lng: 80.2101, streets: ['2nd Avenue near Roundtana Signal', 'Shanthi Colony 4th Avenue Commercial Strip', '3rd Avenue near Anna Nagar East Metro', '6th Avenue near K4 Police Station', '12th Main Road Western Corridor', 'Thirumangalam Flyover Junction', 'Blue Star Signal on 2nd Avenue', 'Anna Nagar West Depot Approach'] },
  { name: 'Nungambakkam', lat: 13.0604, lng: 80.2415, streets: ['College Road outside Women’s Christian College', 'Sterling Road near Loyola College Gate', 'Haddows Road near Shastri Bhavan', 'Kothari Road Residential Bend', 'Tank Bund Road Railway Boundary', 'Mahalingapuram Main Road Underpass', 'Uthamar Gandhi Salai (Nungambakkam High Rd)', 'Wheatcrofts Road Corner'] },
  { name: 'Mylapore', lat: 13.0368, lng: 80.2676, streets: ['Luz Church Road near Luz Corner', 'RK Mutt Road near Kapaleeshwarar Temple Tank', 'Kutchery Road Heritage Corridor', 'Santhome High Road near Cathedral', 'Alwarpet Flyover Base on TTK Road', 'Oliver Road near PS Senior Secondary', 'Royapettah High Road Mylapore Border', 'Luz Avenue Residential Street'] },
  { name: 'Besant Nagar', lat: 12.9982, lng: 80.2707, streets: ['Elliot’s Beach 6th Avenue Promenade', '4th Main Road near Annai Velankanni Shrine', 'Tiger Varadachari Road Tree Avenue', 'MG Road Junction towards Olcott Kuppam', 'Urur Olcott Kuppam Beach Link', 'Customs Colony 2nd Cross Street', 'CPWD Quarters Road', 'Besant Nagar 2nd Avenue'] },
  { name: 'Perungudi', lat: 12.9654, lng: 80.2461, streets: ['Rajiv Gandhi IT Expressway near Perungudi Toll', 'Kandanchavadi Junction on OMR', 'Perungudi Industrial Estate 3rd Phase', 'Kallukuttai Canal Link Street', 'MGR Main Road Tech Park Access', 'Corporation Road Perungudi Lake Border', 'Burma Colony 1st Cross', 'OMR Service Lane near RMZ Millenia'] },
  { name: 'OMR', lat: 12.9415, lng: 80.2380, streets: ['SRP Tools Junction near Thiruvanmiyur MRTS', 'Thoraipakkam Radial Road Flyover Confluence', 'Karapakkam Tech Corridor near TCS', 'Okkiyam Thoraipakkam Canal Bridge', 'Sholinganallur Link near Dollar Bus Stop', 'Navalur Junction near Marina Mall', 'Siruseri SIPCOT IT Park Entrance', 'Semmancheri Signal Junction'] },
  { name: 'Sholinganallur', lat: 12.9010, lng: 80.2279, streets: ['Sholinganallur 4-Way Junction Signal', 'ECR Link Road connecting to Akkarai', 'Medavakkam-Sholinganallur Main Road', 'ELCOT SEZ Gate 2 Entrance', 'Classic Farms Road Crossing', 'Kumaran Nagar Main Road', 'Ponniamman Koil Street', 'Wipro Tech Park Access Lane'] },
  { name: 'Chromepet', lat: 12.9516, lng: 80.1410, streets: ['GST Road near MIT Bridge Ramp', 'Radha Nagar Main Road Commercial Stretch', 'Hasthinapuram Main Road Bus Route', 'Station Road Pedestrian Subway Entrance', 'Kumaran Kundram Hill Temple Road', 'Vaishnava College Gate Corridor', 'New Colony 5th Cross Street', 'Nemilichery High Road'] },
  { name: 'Pallavaram', lat: 12.9675, lng: 80.1491, streets: ['GST Road outside Pallavaram Bus Stand', 'Dharga Road towards Thirisulam', 'Pammal Main Road Signal Intersection', 'Cantonment Market Road', 'Old Trunk Road Commercial Bend', 'Mariamman Koil Street', 'Zamin Pallavaram 2nd Main Road', 'Keelkattalai Radial Road Entry'] },
  { name: 'Ambattur', lat: 13.1143, lng: 80.1548, streets: ['Madras-Tiruvallur High (MTH) Road near OT', 'Ambattur Industrial Estate 3rd Main Road', 'Telephone Exchange Road near Dunlop', 'Menambedu Road near TI Cycles', 'Ambattur OT Bus Terminus Exit', 'SIDCO Industrial Estate South Phase', 'Pattaravakkam Railway Station Approach', 'Red Hills Road Intersection'] },
  { name: 'Vadapalani', lat: 13.0500, lng: 80.2120, streets: ['100 Feet Jawaharlal Nehru Road Forum Mall Signal', 'Arcot Road outside Vadapalani Murugan Temple', 'Vadapalani Metro Station Undercroft', 'Kumaran Colony 7th Street', 'Sivan Koil South Street', 'Doshi Symphony Corridor', 'Palaniandavar Koil Street', 'Saligramam Boundary on Arcot Road'] },
  { name: 'Egmore', lat: 13.0784, lng: 80.2608, streets: ['EVR Periyar Salai outside Egmore Station', 'Pantheon Road near Government Museum', 'Kennet Lane Railway Station Exit', 'Gandhi Irwin Road Bus Stand Corridor', 'Montieth Road Commercial Corner', 'Raja Muthiah Salai Intersection', 'Whannels Road near Maternity Hospital', 'Halls Road Residential Area'] },
  { name: 'Royapettah', lat: 13.0537, lng: 80.2625, streets: ['Royapettah High Road near Clock Tower', 'Whites Road near Express Avenue Mall', 'Westcott Road near Royapettah Hospital', 'Balaji Nagar 1st Street', 'Peters Road Junction', 'Gaudiya Mutt Road', 'Gopalapuram Boundary on Peters Road', 'Avvai Shanmugam Salai (Lloyds Road)'] },
  { name: 'Thiruvanmiyur', lat: 12.9830, lng: 80.2594, streets: ['East Coast Road (ECR) Starting Flyover', 'South Avenue near Marundeeswarar Temple', 'Valmiki Nagar Beachfront Link', 'LB Road Thiruvanmiyur Bus Terminus', 'Jayaram Nagar 1st Main Road', 'Kottivakkam Link on ECR', 'Kamaraj Nagar 3rd East Street', 'Thiruvanmiyur RTO Road'] },
  { name: 'Koyambedu', lat: 13.0694, lng: 80.1948, streets: ['Koyambedu Wholesale Market A Road', '100 Feet Inner Ring Road near CMBT Terminus', 'Poonamallee High Road Grade Separator', 'SAF Games Village Perimeter Road', 'Kaliamman Koil Street Junction', 'Nerkundram Path near Vegetable Market', 'Flower Market Entry Corridor', 'Koyambedu Metro Station Link'] },
  { name: 'Kathipara Junction', lat: 13.0080, lng: 80.2030, streets: ['Kathipara Grade Separator Inner Cloverleaf', 'Guindy-Porur Flyover Ramp', 'GST-Airport Underpass Descent', 'Inner Ring Road Entry Loop', 'Butt Road Confluence near St. Thomas Mount', 'Mount-Poonamallee Road Connector', 'Alandur Grade Splitter', 'Cantonment Board Boundary Ramp'] }
];

const CATEGORIES = [
  { id: 'pothole', name: 'Pothole', department: 'Greater Chennai Corporation (Roads Division)', sla: 24, image: '/assets/pothole.jpg' },
  { id: 'damaged_road', name: 'Damaged Road', department: 'Civil Infrastructure Division (Highways)', sla: 48, image: '/assets/damaged-road.jpg' },
  { id: 'waterlogging', name: 'Waterlogging', department: 'Stormwater & Drainage Division', sla: 24, image: '/assets/waterlogging.jpg' },
  { id: 'broken_streetlight', name: 'Broken Streetlight', department: 'Electrical & Lighting Board (TANGEDCO)', sla: 24, image: '/assets/broken-streetlight.jpg' },
  { id: 'damaged_footpath', name: 'Damaged Footpath', department: 'Pedestrian Infrastructure Wing', sla: 72, image: '/assets/damaged-footpath.jpg' },
  { id: 'unsafe_crossing', name: 'Unsafe Crossing', department: 'Traffic Safety Police & Engineering', sla: 48, image: '/assets/unsafe-crossing.jpg' },
  { id: 'open_drainage', name: 'Open Drainage', department: 'Stormwater & Drainage Division', sla: 24, image: '/assets/waterlogging.jpg' },
  { id: 'missing_signage', name: 'Missing Road Signs', department: 'Traffic Safety Police & Engineering', sla: 48, image: '/assets/unsafe-crossing.jpg' },
  { id: 'roadside_obstruction', name: 'Roadside Obstructions', department: 'Manholes, Debris & Safety Barriers', sla: 24, image: '/assets/uncovered-manhole.jpg' },
  { id: 'damaged_manhole', name: 'Damaged Manhole Covers', department: 'Metro Water & Sewerage Board', sla: 24, image: '/assets/uncovered-manhole.jpg' }
];

const STATUS_DISTRIBUTION = [
  { status: 'Reported', isResolved: false, weight: 20 },
  { status: 'Under Verification', isResolved: false, weight: 20 },
  { status: 'Assigned', isResolved: false, weight: 20 },
  { status: 'Work in Progress', isResolved: false, weight: 20 },
  { status: 'Resolved and Verified', isResolved: true, weight: 15 },
  { status: 'Reopened', isResolved: false, weight: 5 }
];

const SEVERITIES = ['Low', 'Medium', 'High', 'Critical'];

const CITIZEN_NAMES = [
  'Arjun Varma', 'Kavita Sundaram', 'Rahul Menon', 'Siddharth Rao', 'Pooja Krishnan',
  'Deepa Balachandran', 'Vikramaditya Iyer', 'Nandini Rajagopal', 'Anand Kumar', 'Swetha Subramanian',
  'Gautham Chandrasekar', 'Meenakshi Raman', 'Harish Narayanan', 'Divya Rangarajan', 'Suresh Pattabiraman',
  'Preeti Venkatesh', 'Karthik Seshadri', 'Aishwarya Natarajan', 'Madhavan Srinivasan', 'Lakshmi Narayana'
];

const CONTRACTORS = [
  'Apex Infra Urban Roadways Ltd.', 'Coromandel Civil Constructions', 'Chola Municipal Works',
  'MetroGrid Electrical Contractors', 'Pallava Paving Solutions', 'Tamil Nadu Highways Repair Corp',
  'SunCity Urban Civil Infrastructure', 'Southern Hydro Drainage Systems'
];

function pickWeightedStatus(index) {
  const mod = index % 100;
  if (mod < 20) return { status: 'Reported', isResolved: false };
  if (mod < 40) return { status: 'Under Verification', isResolved: false };
  if (mod < 60) return { status: 'Assigned', isResolved: false };
  if (mod < 80) return { status: 'Work in Progress', isResolved: false };
  if (mod < 95) return { status: 'Resolved and Verified', isResolved: true };
  return { status: 'Reopened', isResolved: false };
}

function generateDataset() {
  const records = [];

  for (let i = 1; i <= 200; i++) {
    const idNum = String(100 + i).padStart(4, '0');
    const id = `RP-2025-${idNum}`;

    // Select category (each category gets exactly 20 records)
    const category = CATEGORIES[(i - 1) % CATEGORIES.length];
    
    // Select locality and street
    const locality = LOCALITIES[(i - 1) % LOCALITIES.length];
    const streetIndex = (Math.floor((i - 1) / LOCALITIES.length)) % locality.streets.length;
    const street = locality.streets[streetIndex];

    // Coordinate jitter within +/- 0.003 (~300m) to represent distinct spots along the street
    const latOffset = ((i * 37) % 17 - 8) * 0.00045;
    const lngOffset = ((i * 43) % 19 - 9) * 0.00045;
    const lat = parseFloat((locality.lat + latOffset).toFixed(6));
    const lng = parseFloat((locality.lng + lngOffset).toFixed(6));

    // Status
    const { status, isResolved } = pickWeightedStatus(i);

    // Severity & Risk Score sensible pairing
    const severityIndex = (i * 7) % 4;
    const priorityLevel = SEVERITIES[severityIndex];
    let baseScore = priorityLevel === 'Critical' ? 85 : priorityLevel === 'High' ? 70 : priorityLevel === 'Medium' ? 52 : 34;
    const riskScore = Math.min(99, Math.max(25, baseScore + ((i * 13) % 14) - 6));

    // Dates
    const day = (i % 60) + 1;
    const month = day > 30 ? '04' : '05';
    const dayStr = String(day > 30 ? day - 30 : day).padStart(2, '0');
    const hourStr = String(8 + (i % 12)).padStart(2, '0');
    const reportedAt = `2025-${month}-${dayStr}T${hourStr}:${String((i * 11) % 60).padStart(2, '0')}:00Z`;

    // Titles based on category and street
    let title = '';
    let description = '';

    switch (category.id) {
      case 'pothole':
        title = `Severe ${(i % 12) + 10}cm asphalt pothole on ${street}`;
        description = `Deep asphalt cavity with jagged sharp perimeter edges reported on ${street}, ${locality.name}. Causes heavy steering deviation and severe tyre impact for two-wheelers.`;
        break;
      case 'damaged_road':
        title = `Extensive alligator cracking and road subsidence at ${street}`;
        description = `Carriageway sub-base failure with widespread longitudinal fractures and surface raveling along ${street}, ${locality.name}. Heavy transit axle loads accelerating collapse.`;
        break;
      case 'waterlogging':
        title = `${(i % 15) + 15}cm standing stormwater pooling along ${street}`;
        description = `Overwhelmed curb catch-basins causing persistent stormwater inundation across travel lanes near ${street}, ${locality.name}. Submerged pavement hazards concealed.`;
        break;
      case 'broken_streetlight':
        title = `Non-functional streetlights causing dark corridor on ${street}`;
        description = `Failed luminaire fixtures and damaged mounting arms creating zero illumination for 80 meters along ${street}, ${locality.name}. Severe nighttime commuter risk.`;
        break;
      case 'damaged_footpath':
        title = `Fractured concrete walkway slabs and missing pavers on ${street}`;
        description = `Broken, uneven pedestrian tiles and exposed utility trench on sidewalk near ${street}, ${locality.name}. Pedestrians forced to walk on live vehicular carriageway.`;
        break;
      case 'unsafe_crossing':
        title = `Severely faded zebra crossing markings at ${street}`;
        description = `Eroded thermoplastic reflective paint at busy pedestrian intersection near ${street}, ${locality.name}. Vehicles fail to yield due to poor marking visibility.`;
        break;
      case 'open_drainage':
        title = `Open concrete stormwater drain canal near ${street}`;
        description = `Missing reinforced cover slab on main roadside stormwater channel along ${street}, ${locality.name}. Immediate fall hazard for pedestrians and cyclists.`;
        break;
      case 'missing_signage':
        title = `Damaged and missing speed limit / stop sign at ${street}`;
        description = `Bent post and missing regulatory traffic warning sign at high-conflict turn on ${street}, ${locality.name}. Frequent blind intersection near-misses reported.`;
        break;
      case 'roadside_obstruction':
        title = `Fallen branch and construction debris obstructing lane on ${street}`;
        description = `Unattended building debris and fallen tree limbs blocking left vehicular lane near ${street}, ${locality.name}. Requires mechanical road clearing.`;
        break;
      case 'damaged_manhole':
        title = `Displaced rattling heavy-duty manhole cover on ${street}`;
        description = `Sunken circular sewer chamber cover with 8cm grade depression directly on wheel path of ${street}, ${locality.name}. High axle breakage and rollover risk.`;
        break;
    }

    const confirmations = ((i * 7) % 36) + 3;
    const citizen = CITIZEN_NAMES[(i - 1) % CITIZEN_NAMES.length];
    const contractor = CONTRACTORS[(i - 1) % CONTRACTORS.length];

    const statusHistory = [
      { status: 'Reported', timestamp: reportedAt, note: 'Citizen logged incident with geocoded field telemetry.' }
    ];

    if (status !== 'Reported') {
      statusHistory.push({ status: 'Under Verification', timestamp: reportedAt.replace(/T\d\d/, 'T11'), note: `Validated by ${confirmations} verified area commuters.` });
    }
    if (status === 'Assigned' || status === 'Work in Progress' || status === 'Resolved and Verified' || status === 'Reopened') {
      statusHistory.push({ status: 'Assigned', timestamp: reportedAt.replace(/T\d\d/, 'T14'), note: `Assigned to ${category.department} (${contractor}).` });
    }
    if (status === 'Work in Progress' || status === 'Resolved and Verified' || status === 'Reopened') {
      statusHistory.push({ status: 'Work in Progress', timestamp: reportedAt.replace(/T\d\d/, 'T16'), note: 'Crews deployed on-site with safety barriers and repair plant.' });
    }
    if (status === 'Resolved and Verified') {
      statusHistory.push({ status: 'Resolved and Verified', timestamp: reportedAt.replace(/T\d\d/, 'T20'), note: 'Permanent structural restoration verified and community audit closed.' });
    }
    if (status === 'Reopened') {
      statusHistory.push({ status: 'Reopened', timestamp: reportedAt.replace(/T\d\d/, 'T22'), note: 'Surface settled post-repair. Dispatched for secondary compaction inspection.' });
    }

    const zoneType = (i % 5 === 0) ? 'school_hospital' : (i % 3 === 0) ? 'high_traffic' : (i % 2 === 0) ? 'transit' : 'commercial';

    records.push({
      id,
      categoryId: category.id,
      categoryName: category.name,
      title,
      description,
      locationName: `${street}, ${locality.name}, Chennai`,
      lat,
      lng,
      zoneType,
      isSchoolOrHospitalZone: zoneType === 'school_hospital',
      isMonsoonOrNight: (i % 4 === 0),
      status,
      statusHistory,
      imageUrl: category.image,
      resolutionImageUrl: isResolved ? (category.id === 'broken_streetlight' ? '/assets/streetlight_repaired.jpg' : '/assets/road_repaired.jpg') : null,
      riskScore,
      priorityLevel,
      reportedBy: citizen,
      reportedAt,
      communityConfirmations: confirmations,
      assignedDepartment: category.department,
      assignedContractor: contractor,
      slaTargetHours: category.sla,
      slaDeadline: new Date(new Date(reportedAt).getTime() + category.sla * 3600 * 1000).toISOString(),
      isResolved,
      isSimulated: true,
      isDemoData: true,
      demoNotice: 'DEMO DATA — Simulated road incidents for demonstration.'
    });
  }

  return records;
}

const all200Records = generateDataset();

const fileContent = `/**
 * Comprehensive Chennai Road Infrastructure Incident Dataset (200 Records)
 * 
 * Geographic Coverage: 24 Chennai Metropolitan Localities:
 * Anna Salai, T. Nagar, Adyar, Velachery, Guindy, Tambaram, Porur, Kodambakkam,
 * Anna Nagar, Nungambakkam, Mylapore, Besant Nagar, Perungudi, OMR, Sholinganallur,
 * Chromepet, Pallavaram, Ambattur, Vadapalani, Egmore, Royapettah, Thiruvanmiyur,
 * Koyambedu, and Kathipara Junction.
 * 
 * Categories (10 Types):
 * Pothole, Damaged Road, Waterlogging, Broken Streetlight, Damaged Footpath,
 * Unsafe Crossing, Open Drainage, Missing Road Signs, Roadside Obstructions,
 * and Damaged Manhole Covers.
 * 
 * Statuses:
 * Reported, Under Verification, Assigned, Work in Progress, Resolved and Verified, Reopened.
 * 
 * Transparency:
 * All records are marked as simulated demo data with isSimulated: true & isDemoData: true.
 */

export const CHENNAI_SEED_REPORTS = ${JSON.stringify(all200Records, null, 2)};
`;

fs.writeFileSync(path.resolve('src/services/chennaiReports.js'), fileContent, 'utf-8');
console.log(`Successfully generated ${all200Records.length} records into src/services/chennaiReports.js`);

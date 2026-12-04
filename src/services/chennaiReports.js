/**
 * Comprehensive Chennai Road Infrastructure Incident Dataset (200 Records)
 * 
 * Geographic Coverage: 24 Chennai Metropolitan Localities:
 * Anna Salai, T. Nagar, Adyar, Velachery, Guindy, Tambaram, Porur, Kodambakkam,
 * Anna Nagar, Nungambakkam, Mylapore, Besant Nagar, Perungudi, OMR, Sholinganallur,
 * Chromepet, Pallavaram, Ambattur, Vadapalani, Egmore, Royapettah, Thiruvanmiyur,
 * Koyambedu, and Kathipara Junction.
 * 
 * Categories (6 Types):
 * Pothole, Damaged Road, Waterlogging, Broken Streetlight, Damaged Footpath,
 * and Unsafe Crossing.
 * 
 * Statuses:
 * Reported, Under Verification, Assigned, Work in Progress, Resolved and Verified, Reopened.
 * 
 * Transparency:
 * All records are marked as simulated demo data with isSimulated: true & isDemoData: true.
 */

export const CHENNAI_SEED_REPORTS = [
  {
    "id": "RP-2025-0101",
    "categoryId": "pothole",
    "categoryName": "Pothole",
    "title": "Severe 11cm asphalt pothole on Near Thousand Lights Mosque Signal",
    "description": "Deep asphalt cavity with jagged sharp perimeter edges reported on Near Thousand Lights Mosque Signal, Anna Salai. Causes heavy steering deviation and severe tyre impact for two-wheelers.",
    "locationName": "Near Thousand Lights Mosque Signal, Anna Salai, Chennai",
    "lat": 13.05465,
    "lng": 80.2507,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-02T09:11:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/pothole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 92,
    "priorityLevel": "Critical",
    "reportedBy": "Arjun Varma",
    "reportedAt": "2025-05-02T09:11:00Z",
    "communityConfirmations": 10,
    "assignedDepartment": "Greater Chennai Corporation (Roads Division)",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-03T09:11:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0102",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Extensive alligator cracking and road subsidence at South Usman Road Flyover Ramp",
    "description": "Carriageway sub-base failure with widespread longitudinal fractures and surface raveling along South Usman Road Flyover Ramp, T. Nagar. Heavy transit axle loads accelerating collapse.",
    "locationName": "South Usman Road Flyover Ramp, T. Nagar, Chennai",
    "lat": 13.0409,
    "lng": 80.23455,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-03T10:22:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/damaged-road.jpg",
    "resolutionImageUrl": null,
    "riskScore": 76,
    "priorityLevel": "High",
    "reportedBy": "Kavita Sundaram",
    "reportedAt": "2025-05-03T10:22:00Z",
    "communityConfirmations": 17,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-05T10:22:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0103",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "18cm standing stormwater pooling along Sardar Patel Road near IIT Main Gate",
    "description": "Overwhelmed curb catch-basins causing persistent stormwater inundation across travel lanes near Sardar Patel Road near IIT Main Gate, Adyar. Submerged pavement hazards concealed.",
    "locationName": "Sardar Patel Road near IIT Main Gate, Adyar, Chennai",
    "lat": 13.00685,
    "lng": 80.2602,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-04T11:33:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 57,
    "priorityLevel": "Medium",
    "reportedBy": "Rahul Menon",
    "reportedAt": "2025-05-04T11:33:00Z",
    "communityConfirmations": 24,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-05T11:33:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0104",
    "categoryId": "broken_streetlight",
    "categoryName": "Broken Streetlight",
    "title": "Non-functional streetlights causing dark corridor on Velachery Bypass Road near Phoenix Marketcity",
    "description": "Failed luminaire fixtures and damaged mounting arms creating zero illumination for 80 meters along Velachery Bypass Road near Phoenix Marketcity, Velachery. Severe nighttime commuter risk.",
    "locationName": "Velachery Bypass Road near Phoenix Marketcity, Velachery, Chennai",
    "lat": 12.9833,
    "lng": 80.2144,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-05T12:44:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/broken-streetlight.jpg",
    "resolutionImageUrl": null,
    "riskScore": 38,
    "priorityLevel": "Low",
    "reportedBy": "Siddharth Rao",
    "reportedAt": "2025-05-05T12:44:00Z",
    "communityConfirmations": 31,
    "assignedDepartment": "Electrical & Lighting Board (TANGEDCO)",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-06T12:44:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0105",
    "categoryId": "damaged_footpath",
    "categoryName": "Damaged Footpath",
    "title": "Fractured concrete walkway slabs and missing pavers on Guindy Industrial Estate Ekkattuthangal Ramp",
    "description": "Broken, uneven pedestrian tiles and exposed utility trench on sidewalk near Guindy Industrial Estate Ekkattuthangal Ramp, Guindy. Pedestrians forced to walk on live vehicular carriageway.",
    "locationName": "Guindy Industrial Estate Ekkattuthangal Ramp, Guindy, Chennai",
    "lat": 13.00985,
    "lng": 80.20165,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-06T13:55:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/damaged-footpath.jpg",
    "resolutionImageUrl": null,
    "riskScore": 88,
    "priorityLevel": "Critical",
    "reportedBy": "Pooja Krishnan",
    "reportedAt": "2025-05-06T13:55:00Z",
    "communityConfirmations": 38,
    "assignedDepartment": "Pedestrian Infrastructure Wing",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 72,
    "slaDeadline": "2025-05-09T13:55:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0106",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Severely faded zebra crossing markings at GST Road near Tambaram Sanatorium",
    "description": "Eroded thermoplastic reflective paint at busy pedestrian intersection near GST Road near Tambaram Sanatorium, Tambaram. Vehicles fail to yield due to poor marking visibility.",
    "locationName": "GST Road near Tambaram Sanatorium, Tambaram, Chennai",
    "lat": 12.92175,
    "lng": 80.1289,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-07T14:06:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 72,
    "priorityLevel": "High",
    "reportedBy": "Deepa Balachandran",
    "reportedAt": "2025-05-07T14:06:00Z",
    "communityConfirmations": 9,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-09T14:06:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0107",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Open concrete stormwater drain canal near Mount-Poonamallee Road near Porur Roundtana",
    "description": "Missing reinforced cover slab on main roadside stormwater channel along Mount-Poonamallee Road near Porur Roundtana, Porur. Immediate fall hazard for pedestrians and cyclists.",
    "locationName": "Mount-Poonamallee Road near Porur Roundtana, Porur, Chennai",
    "lat": 13.034,
    "lng": 80.16165,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-08T15:17:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 53,
    "priorityLevel": "Medium",
    "reportedBy": "Vikramaditya Iyer",
    "reportedAt": "2025-05-08T15:17:00Z",
    "communityConfirmations": 16,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-09T15:17:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0108",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Damaged and missing speed limit / stop sign at Arcot Road near Power House Signal",
    "description": "Bent post and missing regulatory traffic warning sign at high-conflict turn on Arcot Road near Power House Signal, Kodambakkam. Frequent blind intersection near-misses reported.",
    "locationName": "Arcot Road near Power House Signal, Kodambakkam, Chennai",
    "lat": 13.05235,
    "lng": 80.22135,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-09T16:28:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 34,
    "priorityLevel": "Low",
    "reportedBy": "Nandini Rajagopal",
    "reportedAt": "2025-05-09T16:28:00Z",
    "communityConfirmations": 23,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-11T16:28:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0109",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Fallen branch and construction debris obstructing lane on 2nd Avenue near Roundtana Signal",
    "description": "Unattended building debris and fallen tree limbs blocking left vehicular lane near 2nd Avenue near Roundtana Signal, Anna Nagar. Requires mechanical road clearing.",
    "locationName": "2nd Avenue near Roundtana Signal, Anna Nagar, Chennai",
    "lat": 13.0859,
    "lng": 80.2092,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-10T17:39:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 84,
    "priorityLevel": "Critical",
    "reportedBy": "Anand Kumar",
    "reportedAt": "2025-05-10T17:39:00Z",
    "communityConfirmations": 30,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-11T17:39:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0110",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Displaced rattling heavy-duty manhole cover on College Road outside Women’s Christian College",
    "description": "Sunken circular sewer chamber cover with 8cm grade depression directly on wheel path of College Road outside Women’s Christian College, Nungambakkam. High axle breakage and rollover risk.",
    "locationName": "College Road outside Women’s Christian College, Nungambakkam, Chennai",
    "lat": 13.06265,
    "lng": 80.24285,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-11T18:50:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 68,
    "priorityLevel": "High",
    "reportedBy": "Swetha Subramanian",
    "reportedAt": "2025-05-11T18:50:00Z",
    "communityConfirmations": 37,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-12T18:50:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0111",
    "categoryId": "pothole",
    "categoryName": "Pothole",
    "title": "Severe 21cm asphalt pothole on Luz Church Road near Luz Corner",
    "description": "Deep asphalt cavity with jagged sharp perimeter edges reported on Luz Church Road near Luz Corner, Mylapore. Causes heavy steering deviation and severe tyre impact for two-wheelers.",
    "locationName": "Luz Church Road near Luz Corner, Mylapore, Chennai",
    "lat": 13.0404,
    "lng": 80.2712,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-12T19:01:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/pothole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 49,
    "priorityLevel": "Medium",
    "reportedBy": "Gautham Chandrasekar",
    "reportedAt": "2025-05-12T19:01:00Z",
    "communityConfirmations": 8,
    "assignedDepartment": "Greater Chennai Corporation (Roads Division)",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-13T19:01:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0112",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Extensive alligator cracking and road subsidence at Elliot’s Beach 6th Avenue Promenade",
    "description": "Carriageway sub-base failure with widespread longitudinal fractures and surface raveling along Elliot’s Beach 6th Avenue Promenade, Besant Nagar. Heavy transit axle loads accelerating collapse.",
    "locationName": "Elliot’s Beach 6th Avenue Promenade, Besant Nagar, Chennai",
    "lat": 12.9955,
    "lng": 80.268,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-13T08:12:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/damaged-road.jpg",
    "resolutionImageUrl": null,
    "riskScore": 30,
    "priorityLevel": "Low",
    "reportedBy": "Meenakshi Raman",
    "reportedAt": "2025-05-13T08:12:00Z",
    "communityConfirmations": 15,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-15T08:12:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0113",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "28cm standing stormwater pooling along Rajiv Gandhi IT Expressway near Perungudi Toll",
    "description": "Overwhelmed curb catch-basins causing persistent stormwater inundation across travel lanes near Rajiv Gandhi IT Expressway near Perungudi Toll, Perungudi. Submerged pavement hazards concealed.",
    "locationName": "Rajiv Gandhi IT Expressway near Perungudi Toll, Perungudi, Chennai",
    "lat": 12.96405,
    "lng": 80.24565,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-14T09:23:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 80,
    "priorityLevel": "Critical",
    "reportedBy": "Harish Narayanan",
    "reportedAt": "2025-05-14T09:23:00Z",
    "communityConfirmations": 22,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-15T09:23:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0114",
    "categoryId": "broken_streetlight",
    "categoryName": "Broken Streetlight",
    "title": "Non-functional streetlights causing dark corridor on SRP Tools Junction near Thiruvanmiyur MRTS",
    "description": "Failed luminaire fixtures and damaged mounting arms creating zero illumination for 80 meters along SRP Tools Junction near Thiruvanmiyur MRTS, OMR. Severe nighttime commuter risk.",
    "locationName": "SRP Tools Junction near Thiruvanmiyur MRTS, OMR, Chennai",
    "lat": 12.9415,
    "lng": 80.2398,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-15T10:34:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/broken-streetlight.jpg",
    "resolutionImageUrl": null,
    "riskScore": 64,
    "priorityLevel": "High",
    "reportedBy": "Divya Rangarajan",
    "reportedAt": "2025-05-15T10:34:00Z",
    "communityConfirmations": 29,
    "assignedDepartment": "Electrical & Lighting Board (TANGEDCO)",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-16T10:34:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0115",
    "categoryId": "damaged_footpath",
    "categoryName": "Damaged Footpath",
    "title": "Fractured concrete walkway slabs and missing pavers on Sholinganallur 4-Way Junction Signal",
    "description": "Broken, uneven pedestrian tiles and exposed utility trench on sidewalk near Sholinganallur 4-Way Junction Signal, Sholinganallur. Pedestrians forced to walk on live vehicular carriageway.",
    "locationName": "Sholinganallur 4-Way Junction Signal, Sholinganallur, Chennai",
    "lat": 12.90235,
    "lng": 80.23195,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-16T11:45:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/damaged-footpath.jpg",
    "resolutionImageUrl": null,
    "riskScore": 59,
    "priorityLevel": "Medium",
    "reportedBy": "Suresh Pattabiraman",
    "reportedAt": "2025-05-16T11:45:00Z",
    "communityConfirmations": 36,
    "assignedDepartment": "Pedestrian Infrastructure Wing",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 72,
    "slaDeadline": "2025-05-19T11:45:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0116",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Severely faded zebra crossing markings at GST Road near MIT Bridge Ramp",
    "description": "Eroded thermoplastic reflective paint at busy pedestrian intersection near GST Road near MIT Bridge Ramp, Chromepet. Vehicles fail to yield due to poor marking visibility.",
    "locationName": "GST Road near MIT Bridge Ramp, Chromepet, Chennai",
    "lat": 12.9543,
    "lng": 80.13875,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-17T12:56:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 40,
    "priorityLevel": "Low",
    "reportedBy": "Preeti Venkatesh",
    "reportedAt": "2025-05-17T12:56:00Z",
    "communityConfirmations": 7,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-19T12:56:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0117",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Open concrete stormwater drain canal near GST Road outside Pallavaram Bus Stand",
    "description": "Missing reinforced cover slab on main roadside stormwater channel along GST Road outside Pallavaram Bus Stand, Pallavaram. Immediate fall hazard for pedestrians and cyclists.",
    "locationName": "GST Road outside Pallavaram Bus Stand, Pallavaram, Chennai",
    "lat": 12.9639,
    "lng": 80.1491,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-18T13:07:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 90,
    "priorityLevel": "Critical",
    "reportedBy": "Karthik Seshadri",
    "reportedAt": "2025-05-18T13:07:00Z",
    "communityConfirmations": 14,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-19T13:07:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0118",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Damaged and missing speed limit / stop sign at Madras-Tiruvallur High (MTH) Road near OT",
    "description": "Bent post and missing regulatory traffic warning sign at high-conflict turn on Madras-Tiruvallur High (MTH) Road near OT, Ambattur. Frequent blind intersection near-misses reported.",
    "locationName": "Madras-Tiruvallur High (MTH) Road near OT, Ambattur, Chennai",
    "lat": 13.11205,
    "lng": 80.15705,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-19T14:18:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 74,
    "priorityLevel": "High",
    "reportedBy": "Aishwarya Natarajan",
    "reportedAt": "2025-05-19T14:18:00Z",
    "communityConfirmations": 21,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-21T14:18:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0119",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Fallen branch and construction debris obstructing lane on 100 Feet Jawaharlal Nehru Road Forum Mall Signal",
    "description": "Unattended building debris and fallen tree limbs blocking left vehicular lane near 100 Feet Jawaharlal Nehru Road Forum Mall Signal, Vadapalani. Requires mechanical road clearing.",
    "locationName": "100 Feet Jawaharlal Nehru Road Forum Mall Signal, Vadapalani, Chennai",
    "lat": 13.0491,
    "lng": 80.20795,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-20T15:29:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 55,
    "priorityLevel": "Medium",
    "reportedBy": "Madhavan Srinivasan",
    "reportedAt": "2025-05-20T15:29:00Z",
    "communityConfirmations": 28,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-21T15:29:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0120",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Displaced rattling heavy-duty manhole cover on EVR Periyar Salai outside Egmore Station",
    "description": "Sunken circular sewer chamber cover with 8cm grade depression directly on wheel path of EVR Periyar Salai outside Egmore Station, Egmore. High axle breakage and rollover risk.",
    "locationName": "EVR Periyar Salai outside Egmore Station, Egmore, Chennai",
    "lat": 13.07885,
    "lng": 80.259,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": true,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-21T16:40:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-21T11:40:00Z",
        "note": "Validated by 35 verified area commuters."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 36,
    "priorityLevel": "Low",
    "reportedBy": "Lakshmi Narayana",
    "reportedAt": "2025-05-21T16:40:00Z",
    "communityConfirmations": 35,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-22T16:40:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0121",
    "categoryId": "pothole",
    "categoryName": "Pothole",
    "title": "Severe 19cm asphalt pothole on Royapettah High Road near Clock Tower",
    "description": "Deep asphalt cavity with jagged sharp perimeter edges reported on Royapettah High Road near Clock Tower, Royapettah. Causes heavy steering deviation and severe tyre impact for two-wheelers.",
    "locationName": "Royapettah High Road near Clock Tower, Royapettah, Chennai",
    "lat": 13.0555,
    "lng": 80.26295,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-22T17:51:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-22T11:51:00Z",
        "note": "Validated by 6 verified area commuters."
      }
    ],
    "imageUrl": "/assets/pothole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 86,
    "priorityLevel": "Critical",
    "reportedBy": "Arjun Varma",
    "reportedAt": "2025-05-22T17:51:00Z",
    "communityConfirmations": 6,
    "assignedDepartment": "Greater Chennai Corporation (Roads Division)",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-23T17:51:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0122",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Extensive alligator cracking and road subsidence at East Coast Road (ECR) Starting Flyover",
    "description": "Carriageway sub-base failure with widespread longitudinal fractures and surface raveling along East Coast Road (ECR) Starting Flyover, Thiruvanmiyur. Heavy transit axle loads accelerating collapse.",
    "locationName": "East Coast Road (ECR) Starting Flyover, Thiruvanmiyur, Chennai",
    "lat": 12.98615,
    "lng": 80.2621,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-23T18:02:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-23T11:02:00Z",
        "note": "Validated by 13 verified area commuters."
      }
    ],
    "imageUrl": "/assets/damaged-road.jpg",
    "resolutionImageUrl": null,
    "riskScore": 70,
    "priorityLevel": "High",
    "reportedBy": "Kavita Sundaram",
    "reportedAt": "2025-05-23T18:02:00Z",
    "communityConfirmations": 13,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-25T18:02:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0123",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "23cm standing stormwater pooling along Koyambedu Wholesale Market A Road",
    "description": "Overwhelmed curb catch-basins causing persistent stormwater inundation across travel lanes near Koyambedu Wholesale Market A Road, Koyambedu. Submerged pavement hazards concealed.",
    "locationName": "Koyambedu Wholesale Market A Road, Koyambedu, Chennai",
    "lat": 13.06625,
    "lng": 80.1912,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-24T19:13:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-24T11:13:00Z",
        "note": "Validated by 20 verified area commuters."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 51,
    "priorityLevel": "Medium",
    "reportedBy": "Rahul Menon",
    "reportedAt": "2025-05-24T19:13:00Z",
    "communityConfirmations": 20,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-25T19:13:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0124",
    "categoryId": "broken_streetlight",
    "categoryName": "Broken Streetlight",
    "title": "Non-functional streetlights causing dark corridor on Kathipara Grade Separator Inner Cloverleaf",
    "description": "Failed luminaire fixtures and damaged mounting arms creating zero illumination for 80 meters along Kathipara Grade Separator Inner Cloverleaf, Kathipara Junction. Severe nighttime commuter risk.",
    "locationName": "Kathipara Grade Separator Inner Cloverleaf, Kathipara Junction, Chennai",
    "lat": 13.0062,
    "lng": 80.20165,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-25T08:24:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-25T11:24:00Z",
        "note": "Validated by 27 verified area commuters."
      }
    ],
    "imageUrl": "/assets/broken-streetlight.jpg",
    "resolutionImageUrl": null,
    "riskScore": 32,
    "priorityLevel": "Low",
    "reportedBy": "Siddharth Rao",
    "reportedAt": "2025-05-25T08:24:00Z",
    "communityConfirmations": 27,
    "assignedDepartment": "Electrical & Lighting Board (TANGEDCO)",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-26T08:24:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0125",
    "categoryId": "damaged_footpath",
    "categoryName": "Damaged Footpath",
    "title": "Fractured concrete walkway slabs and missing pavers on Opposite Spencer Plaza",
    "description": "Broken, uneven pedestrian tiles and exposed utility trench on sidewalk near Opposite Spencer Plaza, Anna Salai. Pedestrians forced to walk on live vehicular carriageway.",
    "locationName": "Opposite Spencer Plaza, Anna Salai, Chennai",
    "lat": 13.05645,
    "lng": 80.2534,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-26T09:35:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-26T11:35:00Z",
        "note": "Validated by 34 verified area commuters."
      }
    ],
    "imageUrl": "/assets/damaged-footpath.jpg",
    "resolutionImageUrl": null,
    "riskScore": 82,
    "priorityLevel": "Critical",
    "reportedBy": "Pooja Krishnan",
    "reportedAt": "2025-05-26T09:35:00Z",
    "communityConfirmations": 34,
    "assignedDepartment": "Pedestrian Infrastructure Wing",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 72,
    "slaDeadline": "2025-05-29T09:35:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0126",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Severely faded zebra crossing markings at North Usman Road near Panagal Park",
    "description": "Eroded thermoplastic reflective paint at busy pedestrian intersection near North Usman Road near Panagal Park, T. Nagar. Vehicles fail to yield due to poor marking visibility.",
    "locationName": "North Usman Road near Panagal Park, T. Nagar, Chennai",
    "lat": 13.0427,
    "lng": 80.23725,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-27T10:46:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-27T11:46:00Z",
        "note": "Validated by 5 verified area commuters."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 66,
    "priorityLevel": "High",
    "reportedBy": "Deepa Balachandran",
    "reportedAt": "2025-05-27T10:46:00Z",
    "communityConfirmations": 5,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-29T10:46:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0127",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Open concrete stormwater drain canal near Lattice Bridge (LB) Road near Depot",
    "description": "Missing reinforced cover slab on main roadside stormwater channel along Lattice Bridge (LB) Road near Depot, Adyar. Immediate fall hazard for pedestrians and cyclists.",
    "locationName": "Lattice Bridge (LB) Road near Depot, Adyar, Chennai",
    "lat": 13.00865,
    "lng": 80.25435,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-28T11:57:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-28T11:57:00Z",
        "note": "Validated by 12 verified area commuters."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 47,
    "priorityLevel": "Medium",
    "reportedBy": "Vikramaditya Iyer",
    "reportedAt": "2025-05-28T11:57:00Z",
    "communityConfirmations": 12,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-29T11:57:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0128",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Damaged and missing speed limit / stop sign at 100 Feet Inner Ring Road near Vijayanagar Terminus",
    "description": "Bent post and missing regulatory traffic warning sign at high-conflict turn on 100 Feet Inner Ring Road near Vijayanagar Terminus, Velachery. Frequent blind intersection near-misses reported.",
    "locationName": "100 Feet Inner Ring Road near Vijayanagar Terminus, Velachery, Chennai",
    "lat": 12.9851,
    "lng": 80.2171,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-29T12:08:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-29T11:08:00Z",
        "note": "Validated by 19 verified area commuters."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 28,
    "priorityLevel": "Low",
    "reportedBy": "Nandini Rajagopal",
    "reportedAt": "2025-05-29T12:08:00Z",
    "communityConfirmations": 19,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-31T12:08:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0129",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Fallen branch and construction debris obstructing lane on GST Road near Guindy Railway Station",
    "description": "Unattended building debris and fallen tree limbs blocking left vehicular lane near GST Road near Guindy Railway Station, Guindy. Requires mechanical road clearing.",
    "locationName": "GST Road near Guindy Railway Station, Guindy, Chennai",
    "lat": 13.004,
    "lng": 80.20435,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-30T13:19:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-30T11:19:00Z",
        "note": "Validated by 26 verified area commuters."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 92,
    "priorityLevel": "Critical",
    "reportedBy": "Anand Kumar",
    "reportedAt": "2025-05-30T13:19:00Z",
    "communityConfirmations": 26,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-31T13:19:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0130",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Displaced rattling heavy-duty manhole cover on Mudichur Road Railway Level Crossing",
    "description": "Sunken circular sewer chamber cover with 8cm grade depression directly on wheel path of Mudichur Road Railway Level Crossing, Tambaram. High axle breakage and rollover risk.",
    "locationName": "Mudichur Road Railway Level Crossing, Tambaram, Chennai",
    "lat": 12.92355,
    "lng": 80.1316,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-01T14:30:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-01T11:30:00Z",
        "note": "Validated by 33 verified area commuters."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 76,
    "priorityLevel": "High",
    "reportedBy": "Swetha Subramanian",
    "reportedAt": "2025-04-01T14:30:00Z",
    "communityConfirmations": 33,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-02T14:30:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0131",
    "categoryId": "pothole",
    "categoryName": "Pothole",
    "title": "Severe 17cm asphalt pothole on Kundrathur Main Road near Porur Lake",
    "description": "Deep asphalt cavity with jagged sharp perimeter edges reported on Kundrathur Main Road near Porur Lake, Porur. Causes heavy steering deviation and severe tyre impact for two-wheelers.",
    "locationName": "Kundrathur Main Road near Porur Lake, Porur, Chennai",
    "lat": 13.0358,
    "lng": 80.1558,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-02T15:41:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-02T11:41:00Z",
        "note": "Validated by 4 verified area commuters."
      }
    ],
    "imageUrl": "/assets/pothole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 57,
    "priorityLevel": "Medium",
    "reportedBy": "Gautham Chandrasekar",
    "reportedAt": "2025-04-02T15:41:00Z",
    "communityConfirmations": 4,
    "assignedDepartment": "Greater Chennai Corporation (Roads Division)",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-03T15:41:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0132",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Extensive alligator cracking and road subsidence at Station Road near Kodambakkam Railway Station",
    "description": "Carriageway sub-base failure with widespread longitudinal fractures and surface raveling along Station Road near Kodambakkam Railway Station, Kodambakkam. Heavy transit axle loads accelerating collapse.",
    "locationName": "Station Road near Kodambakkam Railway Station, Kodambakkam, Chennai",
    "lat": 13.05415,
    "lng": 80.22405,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-03T16:52:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-03T11:52:00Z",
        "note": "Validated by 11 verified area commuters."
      }
    ],
    "imageUrl": "/assets/damaged-road.jpg",
    "resolutionImageUrl": null,
    "riskScore": 38,
    "priorityLevel": "Low",
    "reportedBy": "Meenakshi Raman",
    "reportedAt": "2025-04-03T16:52:00Z",
    "communityConfirmations": 11,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-05T16:52:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0133",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "18cm standing stormwater pooling along Shanthi Colony 4th Avenue Commercial Strip",
    "description": "Overwhelmed curb catch-basins causing persistent stormwater inundation across travel lanes near Shanthi Colony 4th Avenue Commercial Strip, Anna Nagar. Submerged pavement hazards concealed.",
    "locationName": "Shanthi Colony 4th Avenue Commercial Strip, Anna Nagar, Chennai",
    "lat": 13.0877,
    "lng": 80.2119,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-04T17:03:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-04T11:03:00Z",
        "note": "Validated by 18 verified area commuters."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 88,
    "priorityLevel": "Critical",
    "reportedBy": "Harish Narayanan",
    "reportedAt": "2025-04-04T17:03:00Z",
    "communityConfirmations": 18,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-05T17:03:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0134",
    "categoryId": "broken_streetlight",
    "categoryName": "Broken Streetlight",
    "title": "Non-functional streetlights causing dark corridor on Sterling Road near Loyola College Gate",
    "description": "Failed luminaire fixtures and damaged mounting arms creating zero illumination for 80 meters along Sterling Road near Loyola College Gate, Nungambakkam. Severe nighttime commuter risk.",
    "locationName": "Sterling Road near Loyola College Gate, Nungambakkam, Chennai",
    "lat": 13.0568,
    "lng": 80.24555,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-05T18:14:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-05T11:14:00Z",
        "note": "Validated by 25 verified area commuters."
      }
    ],
    "imageUrl": "/assets/broken-streetlight.jpg",
    "resolutionImageUrl": null,
    "riskScore": 72,
    "priorityLevel": "High",
    "reportedBy": "Divya Rangarajan",
    "reportedAt": "2025-04-05T18:14:00Z",
    "communityConfirmations": 25,
    "assignedDepartment": "Electrical & Lighting Board (TANGEDCO)",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-06T18:14:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0135",
    "categoryId": "damaged_footpath",
    "categoryName": "Damaged Footpath",
    "title": "Fractured concrete walkway slabs and missing pavers on RK Mutt Road near Kapaleeshwarar Temple Tank",
    "description": "Broken, uneven pedestrian tiles and exposed utility trench on sidewalk near RK Mutt Road near Kapaleeshwarar Temple Tank, Mylapore. Pedestrians forced to walk on live vehicular carriageway.",
    "locationName": "RK Mutt Road near Kapaleeshwarar Temple Tank, Mylapore, Chennai",
    "lat": 13.03455,
    "lng": 80.26535,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-06T19:25:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-06T11:25:00Z",
        "note": "Validated by 32 verified area commuters."
      }
    ],
    "imageUrl": "/assets/damaged-footpath.jpg",
    "resolutionImageUrl": null,
    "riskScore": 53,
    "priorityLevel": "Medium",
    "reportedBy": "Suresh Pattabiraman",
    "reportedAt": "2025-04-06T19:25:00Z",
    "communityConfirmations": 32,
    "assignedDepartment": "Pedestrian Infrastructure Wing",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 72,
    "slaDeadline": "2025-04-09T19:25:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0136",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Severely faded zebra crossing markings at 4th Main Road near Annai Velankanni Shrine",
    "description": "Eroded thermoplastic reflective paint at busy pedestrian intersection near 4th Main Road near Annai Velankanni Shrine, Besant Nagar. Vehicles fail to yield due to poor marking visibility.",
    "locationName": "4th Main Road near Annai Velankanni Shrine, Besant Nagar, Chennai",
    "lat": 12.9973,
    "lng": 80.2707,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-07T08:36:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-07T11:36:00Z",
        "note": "Validated by 3 verified area commuters."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 34,
    "priorityLevel": "Low",
    "reportedBy": "Preeti Venkatesh",
    "reportedAt": "2025-04-07T08:36:00Z",
    "communityConfirmations": 3,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-09T08:36:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0137",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Open concrete stormwater drain canal near Kandanchavadi Junction on OMR",
    "description": "Missing reinforced cover slab on main roadside stormwater channel along Kandanchavadi Junction on OMR, Perungudi. Immediate fall hazard for pedestrians and cyclists.",
    "locationName": "Kandanchavadi Junction on OMR, Perungudi, Chennai",
    "lat": 12.96585,
    "lng": 80.24835,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-08T09:47:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-08T11:47:00Z",
        "note": "Validated by 10 verified area commuters."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 84,
    "priorityLevel": "Critical",
    "reportedBy": "Karthik Seshadri",
    "reportedAt": "2025-04-08T09:47:00Z",
    "communityConfirmations": 10,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-09T09:47:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0138",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Damaged and missing speed limit / stop sign at Thoraipakkam Radial Road Flyover Confluence",
    "description": "Bent post and missing regulatory traffic warning sign at high-conflict turn on Thoraipakkam Radial Road Flyover Confluence, OMR. Frequent blind intersection near-misses reported.",
    "locationName": "Thoraipakkam Radial Road Flyover Confluence, OMR, Chennai",
    "lat": 12.9433,
    "lng": 80.23395,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-09T10:58:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-09T11:58:00Z",
        "note": "Validated by 17 verified area commuters."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 68,
    "priorityLevel": "High",
    "reportedBy": "Aishwarya Natarajan",
    "reportedAt": "2025-04-09T10:58:00Z",
    "communityConfirmations": 17,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-11T10:58:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0139",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Fallen branch and construction debris obstructing lane on ECR Link Road connecting to Akkarai",
    "description": "Unattended building debris and fallen tree limbs blocking left vehicular lane near ECR Link Road connecting to Akkarai, Sholinganallur. Requires mechanical road clearing.",
    "locationName": "ECR Link Road connecting to Akkarai, Sholinganallur, Chennai",
    "lat": 12.90415,
    "lng": 80.2261,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-10T11:09:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-10T11:09:00Z",
        "note": "Validated by 24 verified area commuters."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 49,
    "priorityLevel": "Medium",
    "reportedBy": "Madhavan Srinivasan",
    "reportedAt": "2025-04-10T11:09:00Z",
    "communityConfirmations": 24,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-11T11:09:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0140",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Displaced rattling heavy-duty manhole cover on Radha Nagar Main Road Commercial Stretch",
    "description": "Sunken circular sewer chamber cover with 8cm grade depression directly on wheel path of Radha Nagar Main Road Commercial Stretch, Chromepet. High axle breakage and rollover risk.",
    "locationName": "Radha Nagar Main Road Commercial Stretch, Chromepet, Chennai",
    "lat": 12.94845,
    "lng": 80.14145,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": true,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-11T12:20:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-11T11:20:00Z",
        "note": "Validated by 31 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-11T14:20:00Z",
        "note": "Assigned to Metro Water & Sewerage Board (Southern Hydro Drainage Systems)."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 30,
    "priorityLevel": "Low",
    "reportedBy": "Lakshmi Narayana",
    "reportedAt": "2025-04-11T12:20:00Z",
    "communityConfirmations": 31,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-12T12:20:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0141",
    "categoryId": "pothole",
    "categoryName": "Pothole",
    "title": "Severe 15cm asphalt pothole on Dharga Road towards Thirisulam",
    "description": "Deep asphalt cavity with jagged sharp perimeter edges reported on Dharga Road towards Thirisulam, Pallavaram. Causes heavy steering deviation and severe tyre impact for two-wheelers.",
    "locationName": "Dharga Road towards Thirisulam, Pallavaram, Chennai",
    "lat": 12.9657,
    "lng": 80.1518,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-12T13:31:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-12T11:31:00Z",
        "note": "Validated by 38 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-12T14:31:00Z",
        "note": "Assigned to Greater Chennai Corporation (Roads Division) (Apex Infra Urban Roadways Ltd.)."
      }
    ],
    "imageUrl": "/assets/pothole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 80,
    "priorityLevel": "Critical",
    "reportedBy": "Arjun Varma",
    "reportedAt": "2025-04-12T13:31:00Z",
    "communityConfirmations": 38,
    "assignedDepartment": "Greater Chennai Corporation (Roads Division)",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-13T13:31:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0142",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Extensive alligator cracking and road subsidence at Ambattur Industrial Estate 3rd Main Road",
    "description": "Carriageway sub-base failure with widespread longitudinal fractures and surface raveling along Ambattur Industrial Estate 3rd Main Road, Ambattur. Heavy transit axle loads accelerating collapse.",
    "locationName": "Ambattur Industrial Estate 3rd Main Road, Ambattur, Chennai",
    "lat": 13.11385,
    "lng": 80.1512,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-13T14:42:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-13T11:42:00Z",
        "note": "Validated by 9 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-13T14:42:00Z",
        "note": "Assigned to Civil Infrastructure Division (Highways) (Coromandel Civil Constructions)."
      }
    ],
    "imageUrl": "/assets/damaged-road.jpg",
    "resolutionImageUrl": null,
    "riskScore": 64,
    "priorityLevel": "High",
    "reportedBy": "Kavita Sundaram",
    "reportedAt": "2025-04-13T14:42:00Z",
    "communityConfirmations": 9,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-15T14:42:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0143",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "28cm standing stormwater pooling along Arcot Road outside Vadapalani Murugan Temple",
    "description": "Overwhelmed curb catch-basins causing persistent stormwater inundation across travel lanes near Arcot Road outside Vadapalani Murugan Temple, Vadapalani. Submerged pavement hazards concealed.",
    "locationName": "Arcot Road outside Vadapalani Murugan Temple, Vadapalani, Chennai",
    "lat": 13.0509,
    "lng": 80.21065,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-14T15:53:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-14T11:53:00Z",
        "note": "Validated by 16 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-14T14:53:00Z",
        "note": "Assigned to Stormwater & Drainage Division (Chola Municipal Works)."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 59,
    "priorityLevel": "Medium",
    "reportedBy": "Rahul Menon",
    "reportedAt": "2025-04-14T15:53:00Z",
    "communityConfirmations": 16,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-15T15:53:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0144",
    "categoryId": "broken_streetlight",
    "categoryName": "Broken Streetlight",
    "title": "Non-functional streetlights causing dark corridor on Pantheon Road near Government Museum",
    "description": "Failed luminaire fixtures and damaged mounting arms creating zero illumination for 80 meters along Pantheon Road near Government Museum, Egmore. Severe nighttime commuter risk.",
    "locationName": "Pantheon Road near Government Museum, Egmore, Chennai",
    "lat": 13.08065,
    "lng": 80.2617,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-15T16:04:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-15T11:04:00Z",
        "note": "Validated by 23 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-15T14:04:00Z",
        "note": "Assigned to Electrical & Lighting Board (TANGEDCO) (MetroGrid Electrical Contractors)."
      }
    ],
    "imageUrl": "/assets/broken-streetlight.jpg",
    "resolutionImageUrl": null,
    "riskScore": 40,
    "priorityLevel": "Low",
    "reportedBy": "Siddharth Rao",
    "reportedAt": "2025-04-15T16:04:00Z",
    "communityConfirmations": 23,
    "assignedDepartment": "Electrical & Lighting Board (TANGEDCO)",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-16T16:04:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0145",
    "categoryId": "damaged_footpath",
    "categoryName": "Damaged Footpath",
    "title": "Fractured concrete walkway slabs and missing pavers on Whites Road near Express Avenue Mall",
    "description": "Broken, uneven pedestrian tiles and exposed utility trench on sidewalk near Whites Road near Express Avenue Mall, Royapettah. Pedestrians forced to walk on live vehicular carriageway.",
    "locationName": "Whites Road near Express Avenue Mall, Royapettah, Chennai",
    "lat": 13.0573,
    "lng": 80.26565,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-16T17:15:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-16T11:15:00Z",
        "note": "Validated by 30 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-16T14:15:00Z",
        "note": "Assigned to Pedestrian Infrastructure Wing (Pallava Paving Solutions)."
      }
    ],
    "imageUrl": "/assets/damaged-footpath.jpg",
    "resolutionImageUrl": null,
    "riskScore": 90,
    "priorityLevel": "Critical",
    "reportedBy": "Pooja Krishnan",
    "reportedAt": "2025-04-16T17:15:00Z",
    "communityConfirmations": 30,
    "assignedDepartment": "Pedestrian Infrastructure Wing",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 72,
    "slaDeadline": "2025-04-19T17:15:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0146",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Severely faded zebra crossing markings at South Avenue near Marundeeswarar Temple",
    "description": "Eroded thermoplastic reflective paint at busy pedestrian intersection near South Avenue near Marundeeswarar Temple, Thiruvanmiyur. Vehicles fail to yield due to poor marking visibility.",
    "locationName": "South Avenue near Marundeeswarar Temple, Thiruvanmiyur, Chennai",
    "lat": 12.9803,
    "lng": 80.25625,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-17T18:26:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-17T11:26:00Z",
        "note": "Validated by 37 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-17T14:26:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (Tamil Nadu Highways Repair Corp)."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 74,
    "priorityLevel": "High",
    "reportedBy": "Deepa Balachandran",
    "reportedAt": "2025-04-17T18:26:00Z",
    "communityConfirmations": 37,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-19T18:26:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0147",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Open concrete stormwater drain canal near 100 Feet Inner Ring Road near CMBT Terminus",
    "description": "Missing reinforced cover slab on main roadside stormwater channel along 100 Feet Inner Ring Road near CMBT Terminus, Koyambedu. Immediate fall hazard for pedestrians and cyclists.",
    "locationName": "100 Feet Inner Ring Road near CMBT Terminus, Koyambedu, Chennai",
    "lat": 13.06805,
    "lng": 80.1939,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-18T19:37:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-18T11:37:00Z",
        "note": "Validated by 8 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-18T14:37:00Z",
        "note": "Assigned to Stormwater & Drainage Division (SunCity Urban Civil Infrastructure)."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 55,
    "priorityLevel": "Medium",
    "reportedBy": "Vikramaditya Iyer",
    "reportedAt": "2025-04-18T19:37:00Z",
    "communityConfirmations": 8,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-19T19:37:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0148",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Damaged and missing speed limit / stop sign at Guindy-Porur Flyover Ramp",
    "description": "Bent post and missing regulatory traffic warning sign at high-conflict turn on Guindy-Porur Flyover Ramp, Kathipara Junction. Frequent blind intersection near-misses reported.",
    "locationName": "Guindy-Porur Flyover Ramp, Kathipara Junction, Chennai",
    "lat": 13.008,
    "lng": 80.20435,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-19T08:48:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-19T11:48:00Z",
        "note": "Validated by 15 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-19T14:48:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (Southern Hydro Drainage Systems)."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 36,
    "priorityLevel": "Low",
    "reportedBy": "Nandini Rajagopal",
    "reportedAt": "2025-04-19T08:48:00Z",
    "communityConfirmations": 15,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-21T08:48:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0149",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Fallen branch and construction debris obstructing lane on Near DMS Metro Station",
    "description": "Unattended building debris and fallen tree limbs blocking left vehicular lane near Near DMS Metro Station, Anna Salai. Requires mechanical road clearing.",
    "locationName": "Near DMS Metro Station, Anna Salai, Chennai",
    "lat": 13.05825,
    "lng": 80.2561,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-20T09:59:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-20T11:59:00Z",
        "note": "Validated by 22 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-20T14:59:00Z",
        "note": "Assigned to Manholes, Debris & Safety Barriers (Apex Infra Urban Roadways Ltd.)."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 86,
    "priorityLevel": "Critical",
    "reportedBy": "Anand Kumar",
    "reportedAt": "2025-04-20T09:59:00Z",
    "communityConfirmations": 22,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-21T09:59:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0150",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Displaced rattling heavy-duty manhole cover on Pondy Bazaar Pedestrian Plaza",
    "description": "Sunken circular sewer chamber cover with 8cm grade depression directly on wheel path of Pondy Bazaar Pedestrian Plaza, T. Nagar. High axle breakage and rollover risk.",
    "locationName": "Pondy Bazaar Pedestrian Plaza, T. Nagar, Chennai",
    "lat": 13.0445,
    "lng": 80.2314,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-21T10:10:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-21T11:10:00Z",
        "note": "Validated by 29 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-21T14:10:00Z",
        "note": "Assigned to Metro Water & Sewerage Board (Coromandel Civil Constructions)."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 70,
    "priorityLevel": "High",
    "reportedBy": "Swetha Subramanian",
    "reportedAt": "2025-04-21T10:10:00Z",
    "communityConfirmations": 29,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-22T10:10:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0151",
    "categoryId": "pothole",
    "categoryName": "Pothole",
    "title": "Severe 13cm asphalt pothole on Gandhi Nagar 2nd Main Road",
    "description": "Deep asphalt cavity with jagged sharp perimeter edges reported on Gandhi Nagar 2nd Main Road, Adyar. Causes heavy steering deviation and severe tyre impact for two-wheelers.",
    "locationName": "Gandhi Nagar 2nd Main Road, Adyar, Chennai",
    "lat": 13.0028,
    "lng": 80.25705,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-22T11:21:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-22T11:21:00Z",
        "note": "Validated by 36 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-22T14:21:00Z",
        "note": "Assigned to Greater Chennai Corporation (Roads Division) (Chola Municipal Works)."
      }
    ],
    "imageUrl": "/assets/pothole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 51,
    "priorityLevel": "Medium",
    "reportedBy": "Gautham Chandrasekar",
    "reportedAt": "2025-04-22T11:21:00Z",
    "communityConfirmations": 36,
    "assignedDepartment": "Greater Chennai Corporation (Roads Division)",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-23T11:21:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0152",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Extensive alligator cracking and road subsidence at Taramani Link Road MRTS Underpass",
    "description": "Carriageway sub-base failure with widespread longitudinal fractures and surface raveling along Taramani Link Road MRTS Underpass, Velachery. Heavy transit axle loads accelerating collapse.",
    "locationName": "Taramani Link Road MRTS Underpass, Velachery, Chennai",
    "lat": 12.97925,
    "lng": 80.2198,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-23T12:32:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-23T11:32:00Z",
        "note": "Validated by 7 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-23T14:32:00Z",
        "note": "Assigned to Civil Infrastructure Division (Highways) (MetroGrid Electrical Contractors)."
      }
    ],
    "imageUrl": "/assets/damaged-road.jpg",
    "resolutionImageUrl": null,
    "riskScore": 32,
    "priorityLevel": "Low",
    "reportedBy": "Meenakshi Raman",
    "reportedAt": "2025-04-23T12:32:00Z",
    "communityConfirmations": 7,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-25T12:32:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0153",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "23cm standing stormwater pooling along Race Course Road Outer Perimeter",
    "description": "Overwhelmed curb catch-basins causing persistent stormwater inundation across travel lanes near Race Course Road Outer Perimeter, Guindy. Submerged pavement hazards concealed.",
    "locationName": "Race Course Road Outer Perimeter, Guindy, Chennai",
    "lat": 13.0058,
    "lng": 80.20705,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-24T13:43:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-24T11:43:00Z",
        "note": "Validated by 14 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-24T14:43:00Z",
        "note": "Assigned to Stormwater & Drainage Division (Pallava Paving Solutions)."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 82,
    "priorityLevel": "Critical",
    "reportedBy": "Harish Narayanan",
    "reportedAt": "2025-04-24T13:43:00Z",
    "communityConfirmations": 14,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-25T13:43:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0154",
    "categoryId": "broken_streetlight",
    "categoryName": "Broken Streetlight",
    "title": "Non-functional streetlights causing dark corridor on Tambaram West Bus Terminus Approach",
    "description": "Failed luminaire fixtures and damaged mounting arms creating zero illumination for 80 meters along Tambaram West Bus Terminus Approach, Tambaram. Severe nighttime commuter risk.",
    "locationName": "Tambaram West Bus Terminus Approach, Tambaram, Chennai",
    "lat": 12.92535,
    "lng": 80.12575,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-25T14:54:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-25T11:54:00Z",
        "note": "Validated by 21 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-25T14:54:00Z",
        "note": "Assigned to Electrical & Lighting Board (TANGEDCO) (Tamil Nadu Highways Repair Corp)."
      }
    ],
    "imageUrl": "/assets/broken-streetlight.jpg",
    "resolutionImageUrl": null,
    "riskScore": 66,
    "priorityLevel": "High",
    "reportedBy": "Divya Rangarajan",
    "reportedAt": "2025-04-25T14:54:00Z",
    "communityConfirmations": 21,
    "assignedDepartment": "Electrical & Lighting Board (TANGEDCO)",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-26T14:54:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0155",
    "categoryId": "damaged_footpath",
    "categoryName": "Damaged Footpath",
    "title": "Fractured concrete walkway slabs and missing pavers on Ramachandra Hospital Emergency Gate",
    "description": "Broken, uneven pedestrian tiles and exposed utility trench on sidewalk near Ramachandra Hospital Emergency Gate, Porur. Pedestrians forced to walk on live vehicular carriageway.",
    "locationName": "Ramachandra Hospital Emergency Gate, Porur, Chennai",
    "lat": 13.0376,
    "lng": 80.1585,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-26T15:05:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-26T11:05:00Z",
        "note": "Validated by 28 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-26T14:05:00Z",
        "note": "Assigned to Pedestrian Infrastructure Wing (SunCity Urban Civil Infrastructure)."
      }
    ],
    "imageUrl": "/assets/damaged-footpath.jpg",
    "resolutionImageUrl": null,
    "riskScore": 47,
    "priorityLevel": "Medium",
    "reportedBy": "Suresh Pattabiraman",
    "reportedAt": "2025-04-26T15:05:00Z",
    "communityConfirmations": 28,
    "assignedDepartment": "Pedestrian Infrastructure Wing",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 72,
    "slaDeadline": "2025-04-29T15:05:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0156",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Severely faded zebra crossing markings at Meenakshi College Subway Approach",
    "description": "Eroded thermoplastic reflective paint at busy pedestrian intersection near Meenakshi College Subway Approach, Kodambakkam. Vehicles fail to yield due to poor marking visibility.",
    "locationName": "Meenakshi College Subway Approach, Kodambakkam, Chennai",
    "lat": 13.05595,
    "lng": 80.22675,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-27T16:16:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-27T11:16:00Z",
        "note": "Validated by 35 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-27T14:16:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (Southern Hydro Drainage Systems)."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 28,
    "priorityLevel": "Low",
    "reportedBy": "Preeti Venkatesh",
    "reportedAt": "2025-04-27T16:16:00Z",
    "communityConfirmations": 35,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-29T16:16:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0157",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Open concrete stormwater drain canal near 3rd Avenue near Anna Nagar East Metro",
    "description": "Missing reinforced cover slab on main roadside stormwater channel along 3rd Avenue near Anna Nagar East Metro, Anna Nagar. Immediate fall hazard for pedestrians and cyclists.",
    "locationName": "3rd Avenue near Anna Nagar East Metro, Anna Nagar, Chennai",
    "lat": 13.08185,
    "lng": 80.20605,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-28T17:27:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-28T11:27:00Z",
        "note": "Validated by 6 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-28T14:27:00Z",
        "note": "Assigned to Stormwater & Drainage Division (Apex Infra Urban Roadways Ltd.)."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 92,
    "priorityLevel": "Critical",
    "reportedBy": "Karthik Seshadri",
    "reportedAt": "2025-04-28T17:27:00Z",
    "communityConfirmations": 6,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-29T17:27:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0158",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Damaged and missing speed limit / stop sign at Haddows Road near Shastri Bhavan",
    "description": "Bent post and missing regulatory traffic warning sign at high-conflict turn on Haddows Road near Shastri Bhavan, Nungambakkam. Frequent blind intersection near-misses reported.",
    "locationName": "Haddows Road near Shastri Bhavan, Nungambakkam, Chennai",
    "lat": 13.0586,
    "lng": 80.2397,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-29T18:38:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-29T11:38:00Z",
        "note": "Validated by 13 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-29T14:38:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (Coromandel Civil Constructions)."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 76,
    "priorityLevel": "High",
    "reportedBy": "Aishwarya Natarajan",
    "reportedAt": "2025-04-29T18:38:00Z",
    "communityConfirmations": 13,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-01T18:38:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0159",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Fallen branch and construction debris obstructing lane on Kutchery Road Heritage Corridor",
    "description": "Unattended building debris and fallen tree limbs blocking left vehicular lane near Kutchery Road Heritage Corridor, Mylapore. Requires mechanical road clearing.",
    "locationName": "Kutchery Road Heritage Corridor, Mylapore, Chennai",
    "lat": 13.03635,
    "lng": 80.26805,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-30T19:49:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-30T11:49:00Z",
        "note": "Validated by 20 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-30T14:49:00Z",
        "note": "Assigned to Manholes, Debris & Safety Barriers (Chola Municipal Works)."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 57,
    "priorityLevel": "Medium",
    "reportedBy": "Madhavan Srinivasan",
    "reportedAt": "2025-04-30T19:49:00Z",
    "communityConfirmations": 20,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-01T19:49:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0160",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Displaced rattling heavy-duty manhole cover on Tiger Varadachari Road Tree Avenue",
    "description": "Sunken circular sewer chamber cover with 8cm grade depression directly on wheel path of Tiger Varadachari Road Tree Avenue, Besant Nagar. High axle breakage and rollover risk.",
    "locationName": "Tiger Varadachari Road Tree Avenue, Besant Nagar, Chennai",
    "lat": 12.9991,
    "lng": 80.2734,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": true,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-01T08:00:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-01T11:00:00Z",
        "note": "Validated by 27 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-01T14:00:00Z",
        "note": "Assigned to Metro Water & Sewerage Board (MetroGrid Electrical Contractors)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-01T16:00:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 38,
    "priorityLevel": "Low",
    "reportedBy": "Lakshmi Narayana",
    "reportedAt": "2025-05-01T08:00:00Z",
    "communityConfirmations": 27,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-02T08:00:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0161",
    "categoryId": "pothole",
    "categoryName": "Pothole",
    "title": "Severe 11cm asphalt pothole on Perungudi Industrial Estate 3rd Phase",
    "description": "Deep asphalt cavity with jagged sharp perimeter edges reported on Perungudi Industrial Estate 3rd Phase, Perungudi. Causes heavy steering deviation and severe tyre impact for two-wheelers.",
    "locationName": "Perungudi Industrial Estate 3rd Phase, Perungudi, Chennai",
    "lat": 12.96765,
    "lng": 80.2425,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-02T09:11:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-02T11:11:00Z",
        "note": "Validated by 34 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-02T14:11:00Z",
        "note": "Assigned to Greater Chennai Corporation (Roads Division) (Pallava Paving Solutions)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-02T16:11:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/pothole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 88,
    "priorityLevel": "Critical",
    "reportedBy": "Arjun Varma",
    "reportedAt": "2025-05-02T09:11:00Z",
    "communityConfirmations": 34,
    "assignedDepartment": "Greater Chennai Corporation (Roads Division)",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-03T09:11:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0162",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Extensive alligator cracking and road subsidence at Karapakkam Tech Corridor near TCS",
    "description": "Carriageway sub-base failure with widespread longitudinal fractures and surface raveling along Karapakkam Tech Corridor near TCS, OMR. Heavy transit axle loads accelerating collapse.",
    "locationName": "Karapakkam Tech Corridor near TCS, OMR, Chennai",
    "lat": 12.9451,
    "lng": 80.23665,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-03T10:22:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-03T11:22:00Z",
        "note": "Validated by 5 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-03T14:22:00Z",
        "note": "Assigned to Civil Infrastructure Division (Highways) (Tamil Nadu Highways Repair Corp)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-03T16:22:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/damaged-road.jpg",
    "resolutionImageUrl": null,
    "riskScore": 72,
    "priorityLevel": "High",
    "reportedBy": "Kavita Sundaram",
    "reportedAt": "2025-05-03T10:22:00Z",
    "communityConfirmations": 5,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-05T10:22:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0163",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "18cm standing stormwater pooling along Medavakkam-Sholinganallur Main Road",
    "description": "Overwhelmed curb catch-basins causing persistent stormwater inundation across travel lanes near Medavakkam-Sholinganallur Main Road, Sholinganallur. Submerged pavement hazards concealed.",
    "locationName": "Medavakkam-Sholinganallur Main Road, Sholinganallur, Chennai",
    "lat": 12.8983,
    "lng": 80.2288,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-04T11:33:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-04T11:33:00Z",
        "note": "Validated by 12 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-04T14:33:00Z",
        "note": "Assigned to Stormwater & Drainage Division (SunCity Urban Civil Infrastructure)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-04T16:33:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 53,
    "priorityLevel": "Medium",
    "reportedBy": "Rahul Menon",
    "reportedAt": "2025-05-04T11:33:00Z",
    "communityConfirmations": 12,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-05T11:33:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0164",
    "categoryId": "broken_streetlight",
    "categoryName": "Broken Streetlight",
    "title": "Non-functional streetlights causing dark corridor on Hasthinapuram Main Road Bus Route",
    "description": "Failed luminaire fixtures and damaged mounting arms creating zero illumination for 80 meters along Hasthinapuram Main Road Bus Route, Chromepet. Severe nighttime commuter risk.",
    "locationName": "Hasthinapuram Main Road Bus Route, Chromepet, Chennai",
    "lat": 12.95025,
    "lng": 80.14415,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-05T12:44:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-05T11:44:00Z",
        "note": "Validated by 19 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-05T14:44:00Z",
        "note": "Assigned to Electrical & Lighting Board (TANGEDCO) (Southern Hydro Drainage Systems)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-05T16:44:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/broken-streetlight.jpg",
    "resolutionImageUrl": null,
    "riskScore": 34,
    "priorityLevel": "Low",
    "reportedBy": "Siddharth Rao",
    "reportedAt": "2025-05-05T12:44:00Z",
    "communityConfirmations": 19,
    "assignedDepartment": "Electrical & Lighting Board (TANGEDCO)",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-06T12:44:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0165",
    "categoryId": "damaged_footpath",
    "categoryName": "Damaged Footpath",
    "title": "Fractured concrete walkway slabs and missing pavers on Pammal Main Road Signal Intersection",
    "description": "Broken, uneven pedestrian tiles and exposed utility trench on sidewalk near Pammal Main Road Signal Intersection, Pallavaram. Pedestrians forced to walk on live vehicular carriageway.",
    "locationName": "Pammal Main Road Signal Intersection, Pallavaram, Chennai",
    "lat": 12.9675,
    "lng": 80.14595,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-06T13:55:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-06T11:55:00Z",
        "note": "Validated by 26 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-06T14:55:00Z",
        "note": "Assigned to Pedestrian Infrastructure Wing (Apex Infra Urban Roadways Ltd.)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-06T16:55:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/damaged-footpath.jpg",
    "resolutionImageUrl": null,
    "riskScore": 84,
    "priorityLevel": "Critical",
    "reportedBy": "Pooja Krishnan",
    "reportedAt": "2025-05-06T13:55:00Z",
    "communityConfirmations": 26,
    "assignedDepartment": "Pedestrian Infrastructure Wing",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 72,
    "slaDeadline": "2025-05-09T13:55:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0166",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Severely faded zebra crossing markings at Telephone Exchange Road near Dunlop",
    "description": "Eroded thermoplastic reflective paint at busy pedestrian intersection near Telephone Exchange Road near Dunlop, Ambattur. Vehicles fail to yield due to poor marking visibility.",
    "locationName": "Telephone Exchange Road near Dunlop, Ambattur, Chennai",
    "lat": 13.11565,
    "lng": 80.1539,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-07T14:06:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-07T11:06:00Z",
        "note": "Validated by 33 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-07T14:06:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (Coromandel Civil Constructions)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-07T16:06:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 68,
    "priorityLevel": "High",
    "reportedBy": "Deepa Balachandran",
    "reportedAt": "2025-05-07T14:06:00Z",
    "communityConfirmations": 33,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-09T14:06:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0167",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Open concrete stormwater drain canal near Vadapalani Metro Station Undercroft",
    "description": "Missing reinforced cover slab on main roadside stormwater channel along Vadapalani Metro Station Undercroft, Vadapalani. Immediate fall hazard for pedestrians and cyclists.",
    "locationName": "Vadapalani Metro Station Undercroft, Vadapalani, Chennai",
    "lat": 13.0527,
    "lng": 80.21335,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-08T15:17:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-08T11:17:00Z",
        "note": "Validated by 4 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-08T14:17:00Z",
        "note": "Assigned to Stormwater & Drainage Division (Chola Municipal Works)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-08T16:17:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 49,
    "priorityLevel": "Medium",
    "reportedBy": "Vikramaditya Iyer",
    "reportedAt": "2025-05-08T15:17:00Z",
    "communityConfirmations": 4,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-09T15:17:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0168",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Damaged and missing speed limit / stop sign at Kennet Lane Railway Station Exit",
    "description": "Bent post and missing regulatory traffic warning sign at high-conflict turn on Kennet Lane Railway Station Exit, Egmore. Frequent blind intersection near-misses reported.",
    "locationName": "Kennet Lane Railway Station Exit, Egmore, Chennai",
    "lat": 13.0748,
    "lng": 80.2644,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-09T16:28:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-09T11:28:00Z",
        "note": "Validated by 11 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-09T14:28:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (MetroGrid Electrical Contractors)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-09T16:28:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 30,
    "priorityLevel": "Low",
    "reportedBy": "Nandini Rajagopal",
    "reportedAt": "2025-05-09T16:28:00Z",
    "communityConfirmations": 11,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-11T16:28:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0169",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Fallen branch and construction debris obstructing lane on Westcott Road near Royapettah Hospital",
    "description": "Unattended building debris and fallen tree limbs blocking left vehicular lane near Westcott Road near Royapettah Hospital, Royapettah. Requires mechanical road clearing.",
    "locationName": "Westcott Road near Royapettah Hospital, Royapettah, Chennai",
    "lat": 13.05145,
    "lng": 80.2598,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-10T17:39:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-10T11:39:00Z",
        "note": "Validated by 18 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-10T14:39:00Z",
        "note": "Assigned to Manholes, Debris & Safety Barriers (Pallava Paving Solutions)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-10T16:39:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 80,
    "priorityLevel": "Critical",
    "reportedBy": "Anand Kumar",
    "reportedAt": "2025-05-10T17:39:00Z",
    "communityConfirmations": 18,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-11T17:39:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0170",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Displaced rattling heavy-duty manhole cover on Valmiki Nagar Beachfront Link",
    "description": "Sunken circular sewer chamber cover with 8cm grade depression directly on wheel path of Valmiki Nagar Beachfront Link, Thiruvanmiyur. High axle breakage and rollover risk.",
    "locationName": "Valmiki Nagar Beachfront Link, Thiruvanmiyur, Chennai",
    "lat": 12.9821,
    "lng": 80.25895,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-11T18:50:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-11T11:50:00Z",
        "note": "Validated by 25 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-11T14:50:00Z",
        "note": "Assigned to Metro Water & Sewerage Board (Tamil Nadu Highways Repair Corp)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-11T16:50:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 64,
    "priorityLevel": "High",
    "reportedBy": "Swetha Subramanian",
    "reportedAt": "2025-05-11T18:50:00Z",
    "communityConfirmations": 25,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-12T18:50:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0171",
    "categoryId": "pothole",
    "categoryName": "Pothole",
    "title": "Severe 21cm asphalt pothole on Poonamallee High Road Grade Separator",
    "description": "Deep asphalt cavity with jagged sharp perimeter edges reported on Poonamallee High Road Grade Separator, Koyambedu. Causes heavy steering deviation and severe tyre impact for two-wheelers.",
    "locationName": "Poonamallee High Road Grade Separator, Koyambedu, Chennai",
    "lat": 13.06985,
    "lng": 80.1966,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-12T19:01:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-12T11:01:00Z",
        "note": "Validated by 32 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-12T14:01:00Z",
        "note": "Assigned to Greater Chennai Corporation (Roads Division) (SunCity Urban Civil Infrastructure)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-12T16:01:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/pothole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 59,
    "priorityLevel": "Medium",
    "reportedBy": "Gautham Chandrasekar",
    "reportedAt": "2025-05-12T19:01:00Z",
    "communityConfirmations": 32,
    "assignedDepartment": "Greater Chennai Corporation (Roads Division)",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-13T19:01:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0172",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Extensive alligator cracking and road subsidence at GST-Airport Underpass Descent",
    "description": "Carriageway sub-base failure with widespread longitudinal fractures and surface raveling along GST-Airport Underpass Descent, Kathipara Junction. Heavy transit axle loads accelerating collapse.",
    "locationName": "GST-Airport Underpass Descent, Kathipara Junction, Chennai",
    "lat": 13.0098,
    "lng": 80.20705,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-13T08:12:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-13T11:12:00Z",
        "note": "Validated by 3 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-13T14:12:00Z",
        "note": "Assigned to Civil Infrastructure Division (Highways) (Southern Hydro Drainage Systems)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-13T16:12:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/damaged-road.jpg",
    "resolutionImageUrl": null,
    "riskScore": 40,
    "priorityLevel": "Low",
    "reportedBy": "Meenakshi Raman",
    "reportedAt": "2025-05-13T08:12:00Z",
    "communityConfirmations": 3,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-15T08:12:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0173",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "28cm standing stormwater pooling along Nandanam YMCA Junction",
    "description": "Overwhelmed curb catch-basins causing persistent stormwater inundation across travel lanes near Nandanam YMCA Junction, Anna Salai. Submerged pavement hazards concealed.",
    "locationName": "Nandanam YMCA Junction, Anna Salai, Chennai",
    "lat": 13.06005,
    "lng": 80.25025,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-14T09:23:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-14T11:23:00Z",
        "note": "Validated by 10 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-14T14:23:00Z",
        "note": "Assigned to Stormwater & Drainage Division (Apex Infra Urban Roadways Ltd.)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-14T16:23:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 90,
    "priorityLevel": "Critical",
    "reportedBy": "Harish Narayanan",
    "reportedAt": "2025-05-14T09:23:00Z",
    "communityConfirmations": 10,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-15T09:23:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0174",
    "categoryId": "broken_streetlight",
    "categoryName": "Broken Streetlight",
    "title": "Non-functional streetlights causing dark corridor on Ranganathan Street Market Entrance",
    "description": "Failed luminaire fixtures and damaged mounting arms creating zero illumination for 80 meters along Ranganathan Street Market Entrance, T. Nagar. Severe nighttime commuter risk.",
    "locationName": "Ranganathan Street Market Entrance, T. Nagar, Chennai",
    "lat": 13.03865,
    "lng": 80.2341,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-15T10:34:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-15T11:34:00Z",
        "note": "Validated by 17 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-15T14:34:00Z",
        "note": "Assigned to Electrical & Lighting Board (TANGEDCO) (Coromandel Civil Constructions)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-15T16:34:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/broken-streetlight.jpg",
    "resolutionImageUrl": null,
    "riskScore": 74,
    "priorityLevel": "High",
    "reportedBy": "Divya Rangarajan",
    "reportedAt": "2025-05-15T10:34:00Z",
    "communityConfirmations": 17,
    "assignedDepartment": "Electrical & Lighting Board (TANGEDCO)",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-16T10:34:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0175",
    "categoryId": "damaged_footpath",
    "categoryName": "Damaged Footpath",
    "title": "Fractured concrete walkway slabs and missing pavers on Malar Hospital Junction near Adyar Bridge",
    "description": "Broken, uneven pedestrian tiles and exposed utility trench on sidewalk near Malar Hospital Junction near Adyar Bridge, Adyar. Pedestrians forced to walk on live vehicular carriageway.",
    "locationName": "Malar Hospital Junction near Adyar Bridge, Adyar, Chennai",
    "lat": 13.0046,
    "lng": 80.25975,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-16T11:45:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-16T11:45:00Z",
        "note": "Validated by 24 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-16T14:45:00Z",
        "note": "Assigned to Pedestrian Infrastructure Wing (Chola Municipal Works)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-16T16:45:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/damaged-footpath.jpg",
    "resolutionImageUrl": null,
    "riskScore": 55,
    "priorityLevel": "Medium",
    "reportedBy": "Suresh Pattabiraman",
    "reportedAt": "2025-05-16T11:45:00Z",
    "communityConfirmations": 24,
    "assignedDepartment": "Pedestrian Infrastructure Wing",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 72,
    "slaDeadline": "2025-05-19T11:45:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0176",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Severely faded zebra crossing markings at Dhandeeswaram Main Road",
    "description": "Eroded thermoplastic reflective paint at busy pedestrian intersection near Dhandeeswaram Main Road, Velachery. Vehicles fail to yield due to poor marking visibility.",
    "locationName": "Dhandeeswaram Main Road, Velachery, Chennai",
    "lat": 12.98105,
    "lng": 80.21395,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-17T12:56:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-17T11:56:00Z",
        "note": "Validated by 31 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-17T14:56:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (MetroGrid Electrical Contractors)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-17T16:56:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 36,
    "priorityLevel": "Low",
    "reportedBy": "Preeti Venkatesh",
    "reportedAt": "2025-05-17T12:56:00Z",
    "communityConfirmations": 31,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-19T12:56:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0177",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Open concrete stormwater drain canal near CIPET Junction on TVK Industrial Estate",
    "description": "Missing reinforced cover slab on main roadside stormwater channel along CIPET Junction on TVK Industrial Estate, Guindy. Immediate fall hazard for pedestrians and cyclists.",
    "locationName": "CIPET Junction on TVK Industrial Estate, Guindy, Chennai",
    "lat": 13.0076,
    "lng": 80.2012,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-18T13:07:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-18T11:07:00Z",
        "note": "Validated by 38 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-18T14:07:00Z",
        "note": "Assigned to Stormwater & Drainage Division (Pallava Paving Solutions)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-18T16:07:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 86,
    "priorityLevel": "Critical",
    "reportedBy": "Karthik Seshadri",
    "reportedAt": "2025-05-18T13:07:00Z",
    "communityConfirmations": 38,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-19T13:07:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0178",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Damaged and missing speed limit / stop sign at Shanmugam Road Commercial Area",
    "description": "Bent post and missing regulatory traffic warning sign at high-conflict turn on Shanmugam Road Commercial Area, Tambaram. Frequent blind intersection near-misses reported.",
    "locationName": "Shanmugam Road Commercial Area, Tambaram, Chennai",
    "lat": 12.92715,
    "lng": 80.12845,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-19T14:18:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-19T11:18:00Z",
        "note": "Validated by 9 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-19T14:18:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (Tamil Nadu Highways Repair Corp)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-19T16:18:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 70,
    "priorityLevel": "High",
    "reportedBy": "Aishwarya Natarajan",
    "reportedAt": "2025-05-19T14:18:00Z",
    "communityConfirmations": 9,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-21T14:18:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0179",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Fallen branch and construction debris obstructing lane on Karambakkam 1st Main Road",
    "description": "Unattended building debris and fallen tree limbs blocking left vehicular lane near Karambakkam 1st Main Road, Porur. Requires mechanical road clearing.",
    "locationName": "Karambakkam 1st Main Road, Porur, Chennai",
    "lat": 13.0394,
    "lng": 80.1612,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-20T15:29:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-20T11:29:00Z",
        "note": "Validated by 16 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-20T14:29:00Z",
        "note": "Assigned to Manholes, Debris & Safety Barriers (SunCity Urban Civil Infrastructure)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-20T16:29:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 51,
    "priorityLevel": "Medium",
    "reportedBy": "Madhavan Srinivasan",
    "reportedAt": "2025-05-20T15:29:00Z",
    "communityConfirmations": 16,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-21T15:29:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0180",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Displaced rattling heavy-duty manhole cover on Rangarajapuram Flyover Ramp",
    "description": "Sunken circular sewer chamber cover with 8cm grade depression directly on wheel path of Rangarajapuram Flyover Ramp, Kodambakkam. High axle breakage and rollover risk.",
    "locationName": "Rangarajapuram Flyover Ramp, Kodambakkam, Chennai",
    "lat": 13.0501,
    "lng": 80.2209,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": true,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-21T16:40:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-21T11:40:00Z",
        "note": "Validated by 23 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-21T14:40:00Z",
        "note": "Assigned to Metro Water & Sewerage Board (Southern Hydro Drainage Systems)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-21T16:40:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-21T20:40:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 32,
    "priorityLevel": "Low",
    "reportedBy": "Lakshmi Narayana",
    "reportedAt": "2025-05-21T16:40:00Z",
    "communityConfirmations": 23,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-22T16:40:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0181",
    "categoryId": "pothole",
    "categoryName": "Pothole",
    "title": "Severe 19cm asphalt pothole on 6th Avenue near K4 Police Station",
    "description": "Deep asphalt cavity with jagged sharp perimeter edges reported on 6th Avenue near K4 Police Station, Anna Nagar. Causes heavy steering deviation and severe tyre impact for two-wheelers.",
    "locationName": "6th Avenue near K4 Police Station, Anna Nagar, Chennai",
    "lat": 13.08365,
    "lng": 80.20875,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-22T17:51:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-22T11:51:00Z",
        "note": "Validated by 30 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-22T14:51:00Z",
        "note": "Assigned to Greater Chennai Corporation (Roads Division) (Apex Infra Urban Roadways Ltd.)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-22T16:51:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-22T20:51:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/pothole.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 82,
    "priorityLevel": "Critical",
    "reportedBy": "Arjun Varma",
    "reportedAt": "2025-05-22T17:51:00Z",
    "communityConfirmations": 30,
    "assignedDepartment": "Greater Chennai Corporation (Roads Division)",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-23T17:51:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0182",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Extensive alligator cracking and road subsidence at Kothari Road Residential Bend",
    "description": "Carriageway sub-base failure with widespread longitudinal fractures and surface raveling along Kothari Road Residential Bend, Nungambakkam. Heavy transit axle loads accelerating collapse.",
    "locationName": "Kothari Road Residential Bend, Nungambakkam, Chennai",
    "lat": 13.0604,
    "lng": 80.2424,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-23T18:02:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-23T11:02:00Z",
        "note": "Validated by 37 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-23T14:02:00Z",
        "note": "Assigned to Civil Infrastructure Division (Highways) (Coromandel Civil Constructions)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-23T16:02:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-23T20:02:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/damaged-road.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 66,
    "priorityLevel": "High",
    "reportedBy": "Kavita Sundaram",
    "reportedAt": "2025-05-23T18:02:00Z",
    "communityConfirmations": 37,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-25T18:02:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0183",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "23cm standing stormwater pooling along Santhome High Road near Cathedral",
    "description": "Overwhelmed curb catch-basins causing persistent stormwater inundation across travel lanes near Santhome High Road near Cathedral, Mylapore. Submerged pavement hazards concealed.",
    "locationName": "Santhome High Road near Cathedral, Mylapore, Chennai",
    "lat": 13.03815,
    "lng": 80.27075,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-24T19:13:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-24T11:13:00Z",
        "note": "Validated by 8 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-24T14:13:00Z",
        "note": "Assigned to Stormwater & Drainage Division (Chola Municipal Works)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-24T16:13:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-24T20:13:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 47,
    "priorityLevel": "Medium",
    "reportedBy": "Rahul Menon",
    "reportedAt": "2025-05-24T19:13:00Z",
    "communityConfirmations": 8,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-25T19:13:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0184",
    "categoryId": "broken_streetlight",
    "categoryName": "Broken Streetlight",
    "title": "Non-functional streetlights causing dark corridor on MG Road Junction towards Olcott Kuppam",
    "description": "Failed luminaire fixtures and damaged mounting arms creating zero illumination for 80 meters along MG Road Junction towards Olcott Kuppam, Besant Nagar. Severe nighttime commuter risk.",
    "locationName": "MG Road Junction towards Olcott Kuppam, Besant Nagar, Chennai",
    "lat": 13.0009,
    "lng": 80.26755,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-25T08:24:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-25T11:24:00Z",
        "note": "Validated by 15 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-25T14:24:00Z",
        "note": "Assigned to Electrical & Lighting Board (TANGEDCO) (MetroGrid Electrical Contractors)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-25T16:24:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-25T20:24:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/broken-streetlight.jpg",
    "resolutionImageUrl": "/assets/streetlight_repaired.jpg",
    "riskScore": 28,
    "priorityLevel": "Low",
    "reportedBy": "Siddharth Rao",
    "reportedAt": "2025-05-25T08:24:00Z",
    "communityConfirmations": 15,
    "assignedDepartment": "Electrical & Lighting Board (TANGEDCO)",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-26T08:24:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0185",
    "categoryId": "damaged_footpath",
    "categoryName": "Damaged Footpath",
    "title": "Fractured concrete walkway slabs and missing pavers on Kallukuttai Canal Link Street",
    "description": "Broken, uneven pedestrian tiles and exposed utility trench on sidewalk near Kallukuttai Canal Link Street, Perungudi. Pedestrians forced to walk on live vehicular carriageway.",
    "locationName": "Kallukuttai Canal Link Street, Perungudi, Chennai",
    "lat": 12.9618,
    "lng": 80.2452,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-26T09:35:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-26T11:35:00Z",
        "note": "Validated by 22 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-26T14:35:00Z",
        "note": "Assigned to Pedestrian Infrastructure Wing (Pallava Paving Solutions)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-26T16:35:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-26T20:35:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/damaged-footpath.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 92,
    "priorityLevel": "Critical",
    "reportedBy": "Pooja Krishnan",
    "reportedAt": "2025-05-26T09:35:00Z",
    "communityConfirmations": 22,
    "assignedDepartment": "Pedestrian Infrastructure Wing",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 72,
    "slaDeadline": "2025-05-29T09:35:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0186",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Severely faded zebra crossing markings at Okkiyam Thoraipakkam Canal Bridge",
    "description": "Eroded thermoplastic reflective paint at busy pedestrian intersection near Okkiyam Thoraipakkam Canal Bridge, OMR. Vehicles fail to yield due to poor marking visibility.",
    "locationName": "Okkiyam Thoraipakkam Canal Bridge, OMR, Chennai",
    "lat": 12.93925,
    "lng": 80.23935,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-27T10:46:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-27T11:46:00Z",
        "note": "Validated by 29 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-27T14:46:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (Tamil Nadu Highways Repair Corp)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-27T16:46:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-27T20:46:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 76,
    "priorityLevel": "High",
    "reportedBy": "Deepa Balachandran",
    "reportedAt": "2025-05-27T10:46:00Z",
    "communityConfirmations": 29,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-29T10:46:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0187",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Open concrete stormwater drain canal near ELCOT SEZ Gate 2 Entrance",
    "description": "Missing reinforced cover slab on main roadside stormwater channel along ELCOT SEZ Gate 2 Entrance, Sholinganallur. Immediate fall hazard for pedestrians and cyclists.",
    "locationName": "ELCOT SEZ Gate 2 Entrance, Sholinganallur, Chennai",
    "lat": 12.9001,
    "lng": 80.2315,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-28T11:57:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-28T11:57:00Z",
        "note": "Validated by 36 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-28T14:57:00Z",
        "note": "Assigned to Stormwater & Drainage Division (SunCity Urban Civil Infrastructure)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-28T16:57:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-28T20:57:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 57,
    "priorityLevel": "Medium",
    "reportedBy": "Vikramaditya Iyer",
    "reportedAt": "2025-05-28T11:57:00Z",
    "communityConfirmations": 36,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-29T11:57:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0188",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Damaged and missing speed limit / stop sign at Station Road Pedestrian Subway Entrance",
    "description": "Bent post and missing regulatory traffic warning sign at high-conflict turn on Station Road Pedestrian Subway Entrance, Chromepet. Frequent blind intersection near-misses reported.",
    "locationName": "Station Road Pedestrian Subway Entrance, Chromepet, Chennai",
    "lat": 12.95205,
    "lng": 80.1383,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-29T12:08:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-29T11:08:00Z",
        "note": "Validated by 7 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-29T14:08:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (Southern Hydro Drainage Systems)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-29T16:08:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-29T20:08:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 38,
    "priorityLevel": "Low",
    "reportedBy": "Nandini Rajagopal",
    "reportedAt": "2025-05-29T12:08:00Z",
    "communityConfirmations": 7,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-31T12:08:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0189",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Fallen branch and construction debris obstructing lane on Cantonment Market Road",
    "description": "Unattended building debris and fallen tree limbs blocking left vehicular lane near Cantonment Market Road, Pallavaram. Requires mechanical road clearing.",
    "locationName": "Cantonment Market Road, Pallavaram, Chennai",
    "lat": 12.9693,
    "lng": 80.14865,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-30T13:19:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-30T11:19:00Z",
        "note": "Validated by 14 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-30T14:19:00Z",
        "note": "Assigned to Manholes, Debris & Safety Barriers (Apex Infra Urban Roadways Ltd.)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-30T16:19:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-30T20:19:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 88,
    "priorityLevel": "Critical",
    "reportedBy": "Anand Kumar",
    "reportedAt": "2025-05-30T13:19:00Z",
    "communityConfirmations": 14,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-31T13:19:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0190",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Displaced rattling heavy-duty manhole cover on Menambedu Road near TI Cycles",
    "description": "Sunken circular sewer chamber cover with 8cm grade depression directly on wheel path of Menambedu Road near TI Cycles, Ambattur. High axle breakage and rollover risk.",
    "locationName": "Menambedu Road near TI Cycles, Ambattur, Chennai",
    "lat": 13.11745,
    "lng": 80.1566,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-01T14:30:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-01T11:30:00Z",
        "note": "Validated by 21 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-01T14:30:00Z",
        "note": "Assigned to Metro Water & Sewerage Board (Coromandel Civil Constructions)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-01T16:30:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-04-01T20:30:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 72,
    "priorityLevel": "High",
    "reportedBy": "Swetha Subramanian",
    "reportedAt": "2025-04-01T14:30:00Z",
    "communityConfirmations": 21,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-02T14:30:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0191",
    "categoryId": "pothole",
    "categoryName": "Pothole",
    "title": "Severe 17cm asphalt pothole on Kumaran Colony 7th Street",
    "description": "Deep asphalt cavity with jagged sharp perimeter edges reported on Kumaran Colony 7th Street, Vadapalani. Causes heavy steering deviation and severe tyre impact for two-wheelers.",
    "locationName": "Kumaran Colony 7th Street, Vadapalani, Chennai",
    "lat": 13.04685,
    "lng": 80.21605,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-02T15:41:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-02T11:41:00Z",
        "note": "Validated by 28 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-02T14:41:00Z",
        "note": "Assigned to Greater Chennai Corporation (Roads Division) (Chola Municipal Works)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-02T16:41:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-04-02T20:41:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/pothole.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 53,
    "priorityLevel": "Medium",
    "reportedBy": "Gautham Chandrasekar",
    "reportedAt": "2025-04-02T15:41:00Z",
    "communityConfirmations": 28,
    "assignedDepartment": "Greater Chennai Corporation (Roads Division)",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-03T15:41:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0192",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Extensive alligator cracking and road subsidence at Gandhi Irwin Road Bus Stand Corridor",
    "description": "Carriageway sub-base failure with widespread longitudinal fractures and surface raveling along Gandhi Irwin Road Bus Stand Corridor, Egmore. Heavy transit axle loads accelerating collapse.",
    "locationName": "Gandhi Irwin Road Bus Stand Corridor, Egmore, Chennai",
    "lat": 13.0766,
    "lng": 80.25855,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-03T16:52:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-03T11:52:00Z",
        "note": "Validated by 35 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-03T14:52:00Z",
        "note": "Assigned to Civil Infrastructure Division (Highways) (MetroGrid Electrical Contractors)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-03T16:52:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-04-03T20:52:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/damaged-road.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 34,
    "priorityLevel": "Low",
    "reportedBy": "Meenakshi Raman",
    "reportedAt": "2025-04-03T16:52:00Z",
    "communityConfirmations": 35,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-05T16:52:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0193",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "18cm standing stormwater pooling along Balaji Nagar 1st Street",
    "description": "Overwhelmed curb catch-basins causing persistent stormwater inundation across travel lanes near Balaji Nagar 1st Street, Royapettah. Submerged pavement hazards concealed.",
    "locationName": "Balaji Nagar 1st Street, Royapettah, Chennai",
    "lat": 13.05325,
    "lng": 80.2625,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-04T17:03:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-04T11:03:00Z",
        "note": "Validated by 6 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-04T14:03:00Z",
        "note": "Assigned to Stormwater & Drainage Division (Pallava Paving Solutions)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-04T16:03:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-04-04T20:03:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 84,
    "priorityLevel": "Critical",
    "reportedBy": "Harish Narayanan",
    "reportedAt": "2025-04-04T17:03:00Z",
    "communityConfirmations": 6,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-05T17:03:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0194",
    "categoryId": "broken_streetlight",
    "categoryName": "Broken Streetlight",
    "title": "Non-functional streetlights causing dark corridor on LB Road Thiruvanmiyur Bus Terminus",
    "description": "Failed luminaire fixtures and damaged mounting arms creating zero illumination for 80 meters along LB Road Thiruvanmiyur Bus Terminus, Thiruvanmiyur. Severe nighttime commuter risk.",
    "locationName": "LB Road Thiruvanmiyur Bus Terminus, Thiruvanmiyur, Chennai",
    "lat": 12.9839,
    "lng": 80.26165,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-05T18:14:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-05T11:14:00Z",
        "note": "Validated by 13 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-05T14:14:00Z",
        "note": "Assigned to Electrical & Lighting Board (TANGEDCO) (Tamil Nadu Highways Repair Corp)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-05T16:14:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-04-05T20:14:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/broken-streetlight.jpg",
    "resolutionImageUrl": "/assets/streetlight_repaired.jpg",
    "riskScore": 68,
    "priorityLevel": "High",
    "reportedBy": "Divya Rangarajan",
    "reportedAt": "2025-04-05T18:14:00Z",
    "communityConfirmations": 13,
    "assignedDepartment": "Electrical & Lighting Board (TANGEDCO)",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-06T18:14:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0195",
    "categoryId": "damaged_footpath",
    "categoryName": "Damaged Footpath",
    "title": "Fractured concrete walkway slabs and missing pavers on SAF Games Village Perimeter Road",
    "description": "Broken, uneven pedestrian tiles and exposed utility trench on sidewalk near SAF Games Village Perimeter Road, Koyambedu. Pedestrians forced to walk on live vehicular carriageway.",
    "locationName": "SAF Games Village Perimeter Road, Koyambedu, Chennai",
    "lat": 13.07165,
    "lng": 80.19075,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Reopened",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-06T19:25:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-06T11:25:00Z",
        "note": "Validated by 20 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-06T14:25:00Z",
        "note": "Assigned to Pedestrian Infrastructure Wing (SunCity Urban Civil Infrastructure)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-06T16:25:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Reopened",
        "timestamp": "2025-04-06T22:25:00Z",
        "note": "Surface settled post-repair. Dispatched for secondary compaction inspection."
      }
    ],
    "imageUrl": "/assets/damaged-footpath.jpg",
    "resolutionImageUrl": null,
    "riskScore": 49,
    "priorityLevel": "Medium",
    "reportedBy": "Suresh Pattabiraman",
    "reportedAt": "2025-04-06T19:25:00Z",
    "communityConfirmations": 20,
    "assignedDepartment": "Pedestrian Infrastructure Wing",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 72,
    "slaDeadline": "2025-04-09T19:25:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0196",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Severely faded zebra crossing markings at Inner Ring Road Entry Loop",
    "description": "Eroded thermoplastic reflective paint at busy pedestrian intersection near Inner Ring Road Entry Loop, Kathipara Junction. Vehicles fail to yield due to poor marking visibility.",
    "locationName": "Inner Ring Road Entry Loop, Kathipara Junction, Chennai",
    "lat": 13.0116,
    "lng": 80.2012,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Reopened",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-07T08:36:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-07T11:36:00Z",
        "note": "Validated by 27 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-07T14:36:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (Southern Hydro Drainage Systems)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-07T16:36:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Reopened",
        "timestamp": "2025-04-07T22:36:00Z",
        "note": "Surface settled post-repair. Dispatched for secondary compaction inspection."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 30,
    "priorityLevel": "Low",
    "reportedBy": "Preeti Venkatesh",
    "reportedAt": "2025-04-07T08:36:00Z",
    "communityConfirmations": 27,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-09T08:36:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0197",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Open concrete stormwater drain canal near Near Gemini Flyover Descent",
    "description": "Missing reinforced cover slab on main roadside stormwater channel along Near Gemini Flyover Descent, Anna Salai. Immediate fall hazard for pedestrians and cyclists.",
    "locationName": "Near Gemini Flyover Descent, Anna Salai, Chennai",
    "lat": 13.0542,
    "lng": 80.25295,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reopened",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-08T09:47:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-08T11:47:00Z",
        "note": "Validated by 34 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-08T14:47:00Z",
        "note": "Assigned to Stormwater & Drainage Division (Apex Infra Urban Roadways Ltd.)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-08T16:47:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Reopened",
        "timestamp": "2025-04-08T22:47:00Z",
        "note": "Surface settled post-repair. Dispatched for secondary compaction inspection."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 80,
    "priorityLevel": "Critical",
    "reportedBy": "Karthik Seshadri",
    "reportedAt": "2025-04-08T09:47:00Z",
    "communityConfirmations": 34,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-09T09:47:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0198",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Damaged and missing speed limit / stop sign at GN Chetty Road near Vani Mahal",
    "description": "Bent post and missing regulatory traffic warning sign at high-conflict turn on GN Chetty Road near Vani Mahal, T. Nagar. Frequent blind intersection near-misses reported.",
    "locationName": "GN Chetty Road near Vani Mahal, T. Nagar, Chennai",
    "lat": 13.04045,
    "lng": 80.2368,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reopened",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-09T10:58:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-09T11:58:00Z",
        "note": "Validated by 5 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-09T14:58:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (Coromandel Civil Constructions)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-09T16:58:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Reopened",
        "timestamp": "2025-04-09T22:58:00Z",
        "note": "Surface settled post-repair. Dispatched for secondary compaction inspection."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 64,
    "priorityLevel": "High",
    "reportedBy": "Aishwarya Natarajan",
    "reportedAt": "2025-04-09T10:58:00Z",
    "communityConfirmations": 5,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-11T10:58:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0199",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Fallen branch and construction debris obstructing lane on Kasturibai Nagar 3rd Cross Street",
    "description": "Unattended building debris and fallen tree limbs blocking left vehicular lane near Kasturibai Nagar 3rd Cross Street, Adyar. Requires mechanical road clearing.",
    "locationName": "Kasturibai Nagar 3rd Cross Street, Adyar, Chennai",
    "lat": 13.0064,
    "lng": 80.2539,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reopened",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-10T11:09:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-10T11:09:00Z",
        "note": "Validated by 12 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-10T14:09:00Z",
        "note": "Assigned to Manholes, Debris & Safety Barriers (Chola Municipal Works)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-10T16:09:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Reopened",
        "timestamp": "2025-04-10T22:09:00Z",
        "note": "Surface settled post-repair. Dispatched for secondary compaction inspection."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 59,
    "priorityLevel": "Medium",
    "reportedBy": "Madhavan Srinivasan",
    "reportedAt": "2025-04-10T11:09:00Z",
    "communityConfirmations": 12,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-11T11:09:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0200",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Displaced rattling heavy-duty manhole cover on Baby Nagar Stormwater Culvert",
    "description": "Sunken circular sewer chamber cover with 8cm grade depression directly on wheel path of Baby Nagar Stormwater Culvert, Velachery. High axle breakage and rollover risk.",
    "locationName": "Baby Nagar Stormwater Culvert, Velachery, Chennai",
    "lat": 12.98285,
    "lng": 80.21665,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": true,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-11T12:20:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 40,
    "priorityLevel": "Low",
    "reportedBy": "Lakshmi Narayana",
    "reportedAt": "2025-04-11T12:20:00Z",
    "communityConfirmations": 19,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-12T12:20:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0201",
    "categoryId": "pothole",
    "categoryName": "Pothole",
    "title": "Severe 15cm asphalt pothole on Halda Junction near Raj Bhavan",
    "description": "Deep asphalt cavity with jagged sharp perimeter edges reported on Halda Junction near Raj Bhavan, Guindy. Causes heavy steering deviation and severe tyre impact for two-wheelers.",
    "locationName": "Halda Junction near Raj Bhavan, Guindy, Chennai",
    "lat": 13.0094,
    "lng": 80.2039,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-12T13:31:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/pothole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 90,
    "priorityLevel": "Critical",
    "reportedBy": "Arjun Varma",
    "reportedAt": "2025-04-12T13:31:00Z",
    "communityConfirmations": 26,
    "assignedDepartment": "Greater Chennai Corporation (Roads Division)",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-13T13:31:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0202",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Extensive alligator cracking and road subsidence at Velachery Main Road East Tambaram Corner",
    "description": "Carriageway sub-base failure with widespread longitudinal fractures and surface raveling along Velachery Main Road East Tambaram Corner, Tambaram. Heavy transit axle loads accelerating collapse.",
    "locationName": "Velachery Main Road East Tambaram Corner, Tambaram, Chennai",
    "lat": 12.9213,
    "lng": 80.13115,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-13T14:42:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/damaged-road.jpg",
    "resolutionImageUrl": null,
    "riskScore": 74,
    "priorityLevel": "High",
    "reportedBy": "Kavita Sundaram",
    "reportedAt": "2025-04-13T14:42:00Z",
    "communityConfirmations": 33,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-15T14:42:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0203",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "28cm standing stormwater pooling along Arcot Road Porur Signal Junction",
    "description": "Overwhelmed curb catch-basins causing persistent stormwater inundation across travel lanes near Arcot Road Porur Signal Junction, Porur. Submerged pavement hazards concealed.",
    "locationName": "Arcot Road Porur Signal Junction, Porur, Chennai",
    "lat": 13.03355,
    "lng": 80.15535,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-14T15:53:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 55,
    "priorityLevel": "Medium",
    "reportedBy": "Rahul Menon",
    "reportedAt": "2025-04-14T15:53:00Z",
    "communityConfirmations": 4,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-15T15:53:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0204",
    "categoryId": "broken_streetlight",
    "categoryName": "Broken Streetlight",
    "title": "Non-functional streetlights causing dark corridor on United India Colony 4th Main Road",
    "description": "Failed luminaire fixtures and damaged mounting arms creating zero illumination for 80 meters along United India Colony 4th Main Road, Kodambakkam. Severe nighttime commuter risk.",
    "locationName": "United India Colony 4th Main Road, Kodambakkam, Chennai",
    "lat": 13.0519,
    "lng": 80.2236,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-15T16:04:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/broken-streetlight.jpg",
    "resolutionImageUrl": null,
    "riskScore": 36,
    "priorityLevel": "Low",
    "reportedBy": "Siddharth Rao",
    "reportedAt": "2025-04-15T16:04:00Z",
    "communityConfirmations": 11,
    "assignedDepartment": "Electrical & Lighting Board (TANGEDCO)",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-16T16:04:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0205",
    "categoryId": "damaged_footpath",
    "categoryName": "Damaged Footpath",
    "title": "Fractured concrete walkway slabs and missing pavers on 12th Main Road Western Corridor",
    "description": "Broken, uneven pedestrian tiles and exposed utility trench on sidewalk near 12th Main Road Western Corridor, Anna Nagar. Pedestrians forced to walk on live vehicular carriageway.",
    "locationName": "12th Main Road Western Corridor, Anna Nagar, Chennai",
    "lat": 13.08545,
    "lng": 80.21145,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-16T17:15:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/damaged-footpath.jpg",
    "resolutionImageUrl": null,
    "riskScore": 86,
    "priorityLevel": "Critical",
    "reportedBy": "Pooja Krishnan",
    "reportedAt": "2025-04-16T17:15:00Z",
    "communityConfirmations": 18,
    "assignedDepartment": "Pedestrian Infrastructure Wing",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 72,
    "slaDeadline": "2025-04-19T17:15:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0206",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Severely faded zebra crossing markings at Tank Bund Road Railway Boundary",
    "description": "Eroded thermoplastic reflective paint at busy pedestrian intersection near Tank Bund Road Railway Boundary, Nungambakkam. Vehicles fail to yield due to poor marking visibility.",
    "locationName": "Tank Bund Road Railway Boundary, Nungambakkam, Chennai",
    "lat": 13.0622,
    "lng": 80.2451,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-17T18:26:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 70,
    "priorityLevel": "High",
    "reportedBy": "Deepa Balachandran",
    "reportedAt": "2025-04-17T18:26:00Z",
    "communityConfirmations": 25,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-19T18:26:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0207",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Open concrete stormwater drain canal near Alwarpet Flyover Base on TTK Road",
    "description": "Missing reinforced cover slab on main roadside stormwater channel along Alwarpet Flyover Base on TTK Road, Mylapore. Immediate fall hazard for pedestrians and cyclists.",
    "locationName": "Alwarpet Flyover Base on TTK Road, Mylapore, Chennai",
    "lat": 13.03995,
    "lng": 80.2649,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-18T19:37:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 51,
    "priorityLevel": "Medium",
    "reportedBy": "Vikramaditya Iyer",
    "reportedAt": "2025-04-18T19:37:00Z",
    "communityConfirmations": 32,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-19T19:37:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0208",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Damaged and missing speed limit / stop sign at Urur Olcott Kuppam Beach Link",
    "description": "Bent post and missing regulatory traffic warning sign at high-conflict turn on Urur Olcott Kuppam Beach Link, Besant Nagar. Frequent blind intersection near-misses reported.",
    "locationName": "Urur Olcott Kuppam Beach Link, Besant Nagar, Chennai",
    "lat": 12.99505,
    "lng": 80.27025,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-19T08:48:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 32,
    "priorityLevel": "Low",
    "reportedBy": "Nandini Rajagopal",
    "reportedAt": "2025-04-19T08:48:00Z",
    "communityConfirmations": 3,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-21T08:48:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0209",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Fallen branch and construction debris obstructing lane on MGR Main Road Tech Park Access",
    "description": "Unattended building debris and fallen tree limbs blocking left vehicular lane near MGR Main Road Tech Park Access, Perungudi. Requires mechanical road clearing.",
    "locationName": "MGR Main Road Tech Park Access, Perungudi, Chennai",
    "lat": 12.9636,
    "lng": 80.2479,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-20T09:59:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 82,
    "priorityLevel": "Critical",
    "reportedBy": "Anand Kumar",
    "reportedAt": "2025-04-20T09:59:00Z",
    "communityConfirmations": 10,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-21T09:59:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0210",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Displaced rattling heavy-duty manhole cover on Sholinganallur Link near Dollar Bus Stop",
    "description": "Sunken circular sewer chamber cover with 8cm grade depression directly on wheel path of Sholinganallur Link near Dollar Bus Stop, OMR. High axle breakage and rollover risk.",
    "locationName": "Sholinganallur Link near Dollar Bus Stop, OMR, Chennai",
    "lat": 12.94105,
    "lng": 80.24205,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-21T10:10:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 66,
    "priorityLevel": "High",
    "reportedBy": "Swetha Subramanian",
    "reportedAt": "2025-04-21T10:10:00Z",
    "communityConfirmations": 17,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-22T10:10:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0211",
    "categoryId": "pothole",
    "categoryName": "Pothole",
    "title": "Severe 13cm asphalt pothole on Classic Farms Road Crossing",
    "description": "Deep asphalt cavity with jagged sharp perimeter edges reported on Classic Farms Road Crossing, Sholinganallur. Causes heavy steering deviation and severe tyre impact for two-wheelers.",
    "locationName": "Classic Farms Road Crossing, Sholinganallur, Chennai",
    "lat": 12.9019,
    "lng": 80.22565,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-22T11:21:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/pothole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 47,
    "priorityLevel": "Medium",
    "reportedBy": "Gautham Chandrasekar",
    "reportedAt": "2025-04-22T11:21:00Z",
    "communityConfirmations": 24,
    "assignedDepartment": "Greater Chennai Corporation (Roads Division)",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-23T11:21:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0212",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Extensive alligator cracking and road subsidence at Kumaran Kundram Hill Temple Road",
    "description": "Carriageway sub-base failure with widespread longitudinal fractures and surface raveling along Kumaran Kundram Hill Temple Road, Chromepet. Heavy transit axle loads accelerating collapse.",
    "locationName": "Kumaran Kundram Hill Temple Road, Chromepet, Chennai",
    "lat": 12.95385,
    "lng": 80.141,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-23T12:32:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/damaged-road.jpg",
    "resolutionImageUrl": null,
    "riskScore": 28,
    "priorityLevel": "Low",
    "reportedBy": "Meenakshi Raman",
    "reportedAt": "2025-04-23T12:32:00Z",
    "communityConfirmations": 31,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-25T12:32:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0213",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "23cm standing stormwater pooling along Old Trunk Road Commercial Bend",
    "description": "Overwhelmed curb catch-basins causing persistent stormwater inundation across travel lanes near Old Trunk Road Commercial Bend, Pallavaram. Submerged pavement hazards concealed.",
    "locationName": "Old Trunk Road Commercial Bend, Pallavaram, Chennai",
    "lat": 12.9711,
    "lng": 80.15135,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-24T13:43:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 92,
    "priorityLevel": "Critical",
    "reportedBy": "Harish Narayanan",
    "reportedAt": "2025-04-24T13:43:00Z",
    "communityConfirmations": 38,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-25T13:43:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0214",
    "categoryId": "broken_streetlight",
    "categoryName": "Broken Streetlight",
    "title": "Non-functional streetlights causing dark corridor on Ambattur OT Bus Terminus Exit",
    "description": "Failed luminaire fixtures and damaged mounting arms creating zero illumination for 80 meters along Ambattur OT Bus Terminus Exit, Ambattur. Severe nighttime commuter risk.",
    "locationName": "Ambattur OT Bus Terminus Exit, Ambattur, Chennai",
    "lat": 13.1116,
    "lng": 80.15075,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-25T14:54:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/broken-streetlight.jpg",
    "resolutionImageUrl": null,
    "riskScore": 76,
    "priorityLevel": "High",
    "reportedBy": "Divya Rangarajan",
    "reportedAt": "2025-04-25T14:54:00Z",
    "communityConfirmations": 9,
    "assignedDepartment": "Electrical & Lighting Board (TANGEDCO)",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-26T14:54:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0215",
    "categoryId": "damaged_footpath",
    "categoryName": "Damaged Footpath",
    "title": "Fractured concrete walkway slabs and missing pavers on Sivan Koil South Street",
    "description": "Broken, uneven pedestrian tiles and exposed utility trench on sidewalk near Sivan Koil South Street, Vadapalani. Pedestrians forced to walk on live vehicular carriageway.",
    "locationName": "Sivan Koil South Street, Vadapalani, Chennai",
    "lat": 13.04865,
    "lng": 80.2102,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-26T15:05:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/damaged-footpath.jpg",
    "resolutionImageUrl": null,
    "riskScore": 57,
    "priorityLevel": "Medium",
    "reportedBy": "Suresh Pattabiraman",
    "reportedAt": "2025-04-26T15:05:00Z",
    "communityConfirmations": 16,
    "assignedDepartment": "Pedestrian Infrastructure Wing",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 72,
    "slaDeadline": "2025-04-29T15:05:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0216",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Severely faded zebra crossing markings at Montieth Road Commercial Corner",
    "description": "Eroded thermoplastic reflective paint at busy pedestrian intersection near Montieth Road Commercial Corner, Egmore. Vehicles fail to yield due to poor marking visibility.",
    "locationName": "Montieth Road Commercial Corner, Egmore, Chennai",
    "lat": 13.0784,
    "lng": 80.26125,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-27T16:16:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 38,
    "priorityLevel": "Low",
    "reportedBy": "Preeti Venkatesh",
    "reportedAt": "2025-04-27T16:16:00Z",
    "communityConfirmations": 23,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-29T16:16:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0217",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Open concrete stormwater drain canal near Peters Road Junction",
    "description": "Missing reinforced cover slab on main roadside stormwater channel along Peters Road Junction, Royapettah. Immediate fall hazard for pedestrians and cyclists.",
    "locationName": "Peters Road Junction, Royapettah, Chennai",
    "lat": 13.05505,
    "lng": 80.2652,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-28T17:27:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 88,
    "priorityLevel": "Critical",
    "reportedBy": "Karthik Seshadri",
    "reportedAt": "2025-04-28T17:27:00Z",
    "communityConfirmations": 30,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-29T17:27:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0218",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Damaged and missing speed limit / stop sign at Jayaram Nagar 1st Main Road",
    "description": "Bent post and missing regulatory traffic warning sign at high-conflict turn on Jayaram Nagar 1st Main Road, Thiruvanmiyur. Frequent blind intersection near-misses reported.",
    "locationName": "Jayaram Nagar 1st Main Road, Thiruvanmiyur, Chennai",
    "lat": 12.9857,
    "lng": 80.2558,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-29T18:38:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 72,
    "priorityLevel": "High",
    "reportedBy": "Aishwarya Natarajan",
    "reportedAt": "2025-04-29T18:38:00Z",
    "communityConfirmations": 37,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-01T18:38:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0219",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Fallen branch and construction debris obstructing lane on Kaliamman Koil Street Junction",
    "description": "Unattended building debris and fallen tree limbs blocking left vehicular lane near Kaliamman Koil Street Junction, Koyambedu. Requires mechanical road clearing.",
    "locationName": "Kaliamman Koil Street Junction, Koyambedu, Chennai",
    "lat": 13.0658,
    "lng": 80.19345,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-30T19:49:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 53,
    "priorityLevel": "Medium",
    "reportedBy": "Madhavan Srinivasan",
    "reportedAt": "2025-04-30T19:49:00Z",
    "communityConfirmations": 8,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-01T19:49:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0220",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Displaced rattling heavy-duty manhole cover on Butt Road Confluence near St. Thomas Mount",
    "description": "Sunken circular sewer chamber cover with 8cm grade depression directly on wheel path of Butt Road Confluence near St. Thomas Mount, Kathipara Junction. High axle breakage and rollover risk.",
    "locationName": "Butt Road Confluence near St. Thomas Mount, Kathipara Junction, Chennai",
    "lat": 13.00575,
    "lng": 80.2039,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": true,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-01T08:00:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-01T11:00:00Z",
        "note": "Validated by 15 verified area commuters."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 34,
    "priorityLevel": "Low",
    "reportedBy": "Lakshmi Narayana",
    "reportedAt": "2025-05-01T08:00:00Z",
    "communityConfirmations": 15,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-02T08:00:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0221",
    "categoryId": "pothole",
    "categoryName": "Pothole",
    "title": "Severe 11cm asphalt pothole on Near Saidapet Maraimalai Adigal Bridge",
    "description": "Deep asphalt cavity with jagged sharp perimeter edges reported on Near Saidapet Maraimalai Adigal Bridge, Anna Salai. Causes heavy steering deviation and severe tyre impact for two-wheelers.",
    "locationName": "Near Saidapet Maraimalai Adigal Bridge, Anna Salai, Chennai",
    "lat": 13.056,
    "lng": 80.25565,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-02T09:11:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-02T11:11:00Z",
        "note": "Validated by 22 verified area commuters."
      }
    ],
    "imageUrl": "/assets/pothole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 84,
    "priorityLevel": "Critical",
    "reportedBy": "Arjun Varma",
    "reportedAt": "2025-05-02T09:11:00Z",
    "communityConfirmations": 22,
    "assignedDepartment": "Greater Chennai Corporation (Roads Division)",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-03T09:11:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0222",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Extensive alligator cracking and road subsidence at Venkatanarayana Road near Natesan Park",
    "description": "Carriageway sub-base failure with widespread longitudinal fractures and surface raveling along Venkatanarayana Road near Natesan Park, T. Nagar. Heavy transit axle loads accelerating collapse.",
    "locationName": "Venkatanarayana Road near Natesan Park, T. Nagar, Chennai",
    "lat": 13.04225,
    "lng": 80.23095,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-03T10:22:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-03T11:22:00Z",
        "note": "Validated by 29 verified area commuters."
      }
    ],
    "imageUrl": "/assets/damaged-road.jpg",
    "resolutionImageUrl": null,
    "riskScore": 68,
    "priorityLevel": "High",
    "reportedBy": "Kavita Sundaram",
    "reportedAt": "2025-05-03T10:22:00Z",
    "communityConfirmations": 29,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-05T10:22:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0223",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "18cm standing stormwater pooling along Indira Nagar Water Tank Corner",
    "description": "Overwhelmed curb catch-basins causing persistent stormwater inundation across travel lanes near Indira Nagar Water Tank Corner, Adyar. Submerged pavement hazards concealed.",
    "locationName": "Indira Nagar Water Tank Corner, Adyar, Chennai",
    "lat": 13.0082,
    "lng": 80.2566,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-04T11:33:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-04T11:33:00Z",
        "note": "Validated by 36 verified area commuters."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 49,
    "priorityLevel": "Medium",
    "reportedBy": "Rahul Menon",
    "reportedAt": "2025-05-04T11:33:00Z",
    "communityConfirmations": 36,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-05T11:33:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0224",
    "categoryId": "broken_streetlight",
    "categoryName": "Broken Streetlight",
    "title": "Non-functional streetlights causing dark corridor on Guru Nanak College Outer Curve",
    "description": "Failed luminaire fixtures and damaged mounting arms creating zero illumination for 80 meters along Guru Nanak College Outer Curve, Velachery. Severe nighttime commuter risk.",
    "locationName": "Guru Nanak College Outer Curve, Velachery, Chennai",
    "lat": 12.98465,
    "lng": 80.21935,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-05T12:44:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-05T11:44:00Z",
        "note": "Validated by 7 verified area commuters."
      }
    ],
    "imageUrl": "/assets/broken-streetlight.jpg",
    "resolutionImageUrl": null,
    "riskScore": 30,
    "priorityLevel": "Low",
    "reportedBy": "Siddharth Rao",
    "reportedAt": "2025-05-05T12:44:00Z",
    "communityConfirmations": 7,
    "assignedDepartment": "Electrical & Lighting Board (TANGEDCO)",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-06T12:44:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0225",
    "categoryId": "damaged_footpath",
    "categoryName": "Damaged Footpath",
    "title": "Fractured concrete walkway slabs and missing pavers on Alandur Metro Feeder Road",
    "description": "Broken, uneven pedestrian tiles and exposed utility trench on sidewalk near Alandur Metro Feeder Road, Guindy. Pedestrians forced to walk on live vehicular carriageway.",
    "locationName": "Alandur Metro Feeder Road, Guindy, Chennai",
    "lat": 13.00355,
    "lng": 80.2066,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-06T13:55:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-06T11:55:00Z",
        "note": "Validated by 14 verified area commuters."
      }
    ],
    "imageUrl": "/assets/damaged-footpath.jpg",
    "resolutionImageUrl": null,
    "riskScore": 80,
    "priorityLevel": "Critical",
    "reportedBy": "Pooja Krishnan",
    "reportedAt": "2025-05-06T13:55:00Z",
    "communityConfirmations": 14,
    "assignedDepartment": "Pedestrian Infrastructure Wing",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 72,
    "slaDeadline": "2025-05-09T13:55:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0226",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Severely faded zebra crossing markings at Camp Road Junction near Selaiyur",
    "description": "Eroded thermoplastic reflective paint at busy pedestrian intersection near Camp Road Junction near Selaiyur, Tambaram. Vehicles fail to yield due to poor marking visibility.",
    "locationName": "Camp Road Junction near Selaiyur, Tambaram, Chennai",
    "lat": 12.9231,
    "lng": 80.1253,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-07T14:06:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-07T11:06:00Z",
        "note": "Validated by 21 verified area commuters."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 64,
    "priorityLevel": "High",
    "reportedBy": "Deepa Balachandran",
    "reportedAt": "2025-05-07T14:06:00Z",
    "communityConfirmations": 21,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-09T14:06:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0227",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Open concrete stormwater drain canal near DLF Cybercity Service Road",
    "description": "Missing reinforced cover slab on main roadside stormwater channel along DLF Cybercity Service Road, Porur. Immediate fall hazard for pedestrians and cyclists.",
    "locationName": "DLF Cybercity Service Road, Porur, Chennai",
    "lat": 13.03535,
    "lng": 80.15805,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-08T15:17:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-08T11:17:00Z",
        "note": "Validated by 28 verified area commuters."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 59,
    "priorityLevel": "Medium",
    "reportedBy": "Vikramaditya Iyer",
    "reportedAt": "2025-05-08T15:17:00Z",
    "communityConfirmations": 28,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-09T15:17:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0228",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Damaged and missing speed limit / stop sign at Puliyur 1st Lane near Trustpuram",
    "description": "Bent post and missing regulatory traffic warning sign at high-conflict turn on Puliyur 1st Lane near Trustpuram, Kodambakkam. Frequent blind intersection near-misses reported.",
    "locationName": "Puliyur 1st Lane near Trustpuram, Kodambakkam, Chennai",
    "lat": 13.0537,
    "lng": 80.2263,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-09T16:28:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-09T11:28:00Z",
        "note": "Validated by 35 verified area commuters."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 40,
    "priorityLevel": "Low",
    "reportedBy": "Nandini Rajagopal",
    "reportedAt": "2025-05-09T16:28:00Z",
    "communityConfirmations": 35,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-11T16:28:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0229",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Fallen branch and construction debris obstructing lane on Thirumangalam Flyover Junction",
    "description": "Unattended building debris and fallen tree limbs blocking left vehicular lane near Thirumangalam Flyover Junction, Anna Nagar. Requires mechanical road clearing.",
    "locationName": "Thirumangalam Flyover Junction, Anna Nagar, Chennai",
    "lat": 13.08725,
    "lng": 80.21415,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-10T17:39:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-10T11:39:00Z",
        "note": "Validated by 6 verified area commuters."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 90,
    "priorityLevel": "Critical",
    "reportedBy": "Anand Kumar",
    "reportedAt": "2025-05-10T17:39:00Z",
    "communityConfirmations": 6,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-11T17:39:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0230",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Displaced rattling heavy-duty manhole cover on Mahalingapuram Main Road Underpass",
    "description": "Sunken circular sewer chamber cover with 8cm grade depression directly on wheel path of Mahalingapuram Main Road Underpass, Nungambakkam. High axle breakage and rollover risk.",
    "locationName": "Mahalingapuram Main Road Underpass, Nungambakkam, Chennai",
    "lat": 13.064,
    "lng": 80.23925,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-11T18:50:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-11T11:50:00Z",
        "note": "Validated by 13 verified area commuters."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 74,
    "priorityLevel": "High",
    "reportedBy": "Swetha Subramanian",
    "reportedAt": "2025-05-11T18:50:00Z",
    "communityConfirmations": 13,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-12T18:50:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0231",
    "categoryId": "pothole",
    "categoryName": "Pothole",
    "title": "Severe 21cm asphalt pothole on Oliver Road near PS Senior Secondary",
    "description": "Deep asphalt cavity with jagged sharp perimeter edges reported on Oliver Road near PS Senior Secondary, Mylapore. Causes heavy steering deviation and severe tyre impact for two-wheelers.",
    "locationName": "Oliver Road near PS Senior Secondary, Mylapore, Chennai",
    "lat": 13.0341,
    "lng": 80.2676,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-12T19:01:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-12T11:01:00Z",
        "note": "Validated by 20 verified area commuters."
      }
    ],
    "imageUrl": "/assets/pothole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 55,
    "priorityLevel": "Medium",
    "reportedBy": "Gautham Chandrasekar",
    "reportedAt": "2025-05-12T19:01:00Z",
    "communityConfirmations": 20,
    "assignedDepartment": "Greater Chennai Corporation (Roads Division)",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-13T19:01:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0232",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Extensive alligator cracking and road subsidence at Customs Colony 2nd Cross Street",
    "description": "Carriageway sub-base failure with widespread longitudinal fractures and surface raveling along Customs Colony 2nd Cross Street, Besant Nagar. Heavy transit axle loads accelerating collapse.",
    "locationName": "Customs Colony 2nd Cross Street, Besant Nagar, Chennai",
    "lat": 12.99685,
    "lng": 80.27295,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-13T08:12:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-13T11:12:00Z",
        "note": "Validated by 27 verified area commuters."
      }
    ],
    "imageUrl": "/assets/damaged-road.jpg",
    "resolutionImageUrl": null,
    "riskScore": 36,
    "priorityLevel": "Low",
    "reportedBy": "Meenakshi Raman",
    "reportedAt": "2025-05-13T08:12:00Z",
    "communityConfirmations": 27,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-15T08:12:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0233",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "28cm standing stormwater pooling along Corporation Road Perungudi Lake Border",
    "description": "Overwhelmed curb catch-basins causing persistent stormwater inundation across travel lanes near Corporation Road Perungudi Lake Border, Perungudi. Submerged pavement hazards concealed.",
    "locationName": "Corporation Road Perungudi Lake Border, Perungudi, Chennai",
    "lat": 12.9654,
    "lng": 80.24205,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-14T09:23:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-14T11:23:00Z",
        "note": "Validated by 34 verified area commuters."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 86,
    "priorityLevel": "Critical",
    "reportedBy": "Harish Narayanan",
    "reportedAt": "2025-05-14T09:23:00Z",
    "communityConfirmations": 34,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-15T09:23:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0234",
    "categoryId": "broken_streetlight",
    "categoryName": "Broken Streetlight",
    "title": "Non-functional streetlights causing dark corridor on Navalur Junction near Marina Mall",
    "description": "Failed luminaire fixtures and damaged mounting arms creating zero illumination for 80 meters along Navalur Junction near Marina Mall, OMR. Severe nighttime commuter risk.",
    "locationName": "Navalur Junction near Marina Mall, OMR, Chennai",
    "lat": 12.94285,
    "lng": 80.2362,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-15T10:34:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-15T11:34:00Z",
        "note": "Validated by 5 verified area commuters."
      }
    ],
    "imageUrl": "/assets/broken-streetlight.jpg",
    "resolutionImageUrl": null,
    "riskScore": 70,
    "priorityLevel": "High",
    "reportedBy": "Divya Rangarajan",
    "reportedAt": "2025-05-15T10:34:00Z",
    "communityConfirmations": 5,
    "assignedDepartment": "Electrical & Lighting Board (TANGEDCO)",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-16T10:34:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0235",
    "categoryId": "damaged_footpath",
    "categoryName": "Damaged Footpath",
    "title": "Fractured concrete walkway slabs and missing pavers on Kumaran Nagar Main Road",
    "description": "Broken, uneven pedestrian tiles and exposed utility trench on sidewalk near Kumaran Nagar Main Road, Sholinganallur. Pedestrians forced to walk on live vehicular carriageway.",
    "locationName": "Kumaran Nagar Main Road, Sholinganallur, Chennai",
    "lat": 12.9037,
    "lng": 80.22835,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-16T11:45:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-16T11:45:00Z",
        "note": "Validated by 12 verified area commuters."
      }
    ],
    "imageUrl": "/assets/damaged-footpath.jpg",
    "resolutionImageUrl": null,
    "riskScore": 51,
    "priorityLevel": "Medium",
    "reportedBy": "Suresh Pattabiraman",
    "reportedAt": "2025-05-16T11:45:00Z",
    "communityConfirmations": 12,
    "assignedDepartment": "Pedestrian Infrastructure Wing",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 72,
    "slaDeadline": "2025-05-19T11:45:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0236",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Severely faded zebra crossing markings at Vaishnava College Gate Corridor",
    "description": "Eroded thermoplastic reflective paint at busy pedestrian intersection near Vaishnava College Gate Corridor, Chromepet. Vehicles fail to yield due to poor marking visibility.",
    "locationName": "Vaishnava College Gate Corridor, Chromepet, Chennai",
    "lat": 12.948,
    "lng": 80.1437,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-17T12:56:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-17T11:56:00Z",
        "note": "Validated by 19 verified area commuters."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 32,
    "priorityLevel": "Low",
    "reportedBy": "Preeti Venkatesh",
    "reportedAt": "2025-05-17T12:56:00Z",
    "communityConfirmations": 19,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-19T12:56:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0237",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Open concrete stormwater drain canal near Mariamman Koil Street",
    "description": "Missing reinforced cover slab on main roadside stormwater channel along Mariamman Koil Street, Pallavaram. Immediate fall hazard for pedestrians and cyclists.",
    "locationName": "Mariamman Koil Street, Pallavaram, Chennai",
    "lat": 12.96525,
    "lng": 80.1455,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-18T13:07:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-18T11:07:00Z",
        "note": "Validated by 26 verified area commuters."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 82,
    "priorityLevel": "Critical",
    "reportedBy": "Karthik Seshadri",
    "reportedAt": "2025-05-18T13:07:00Z",
    "communityConfirmations": 26,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-19T13:07:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0238",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Damaged and missing speed limit / stop sign at SIDCO Industrial Estate South Phase",
    "description": "Bent post and missing regulatory traffic warning sign at high-conflict turn on SIDCO Industrial Estate South Phase, Ambattur. Frequent blind intersection near-misses reported.",
    "locationName": "SIDCO Industrial Estate South Phase, Ambattur, Chennai",
    "lat": 13.1134,
    "lng": 80.15345,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-19T14:18:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-19T11:18:00Z",
        "note": "Validated by 33 verified area commuters."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 66,
    "priorityLevel": "High",
    "reportedBy": "Aishwarya Natarajan",
    "reportedAt": "2025-05-19T14:18:00Z",
    "communityConfirmations": 33,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-21T14:18:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0239",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Fallen branch and construction debris obstructing lane on Doshi Symphony Corridor",
    "description": "Unattended building debris and fallen tree limbs blocking left vehicular lane near Doshi Symphony Corridor, Vadapalani. Requires mechanical road clearing.",
    "locationName": "Doshi Symphony Corridor, Vadapalani, Chennai",
    "lat": 13.05045,
    "lng": 80.2129,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Under Verification",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-20T15:29:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-20T11:29:00Z",
        "note": "Validated by 4 verified area commuters."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 47,
    "priorityLevel": "Medium",
    "reportedBy": "Madhavan Srinivasan",
    "reportedAt": "2025-05-20T15:29:00Z",
    "communityConfirmations": 4,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-21T15:29:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0240",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Displaced rattling heavy-duty manhole cover on Raja Muthiah Salai Intersection",
    "description": "Sunken circular sewer chamber cover with 8cm grade depression directly on wheel path of Raja Muthiah Salai Intersection, Egmore. High axle breakage and rollover risk.",
    "locationName": "Raja Muthiah Salai Intersection, Egmore, Chennai",
    "lat": 13.0802,
    "lng": 80.26395,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": true,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-21T16:40:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-21T11:40:00Z",
        "note": "Validated by 11 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-21T14:40:00Z",
        "note": "Assigned to Metro Water & Sewerage Board (MetroGrid Electrical Contractors)."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 28,
    "priorityLevel": "Low",
    "reportedBy": "Lakshmi Narayana",
    "reportedAt": "2025-05-21T16:40:00Z",
    "communityConfirmations": 11,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-22T16:40:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0241",
    "categoryId": "pothole",
    "categoryName": "Pothole",
    "title": "Severe 19cm asphalt pothole on Gaudiya Mutt Road",
    "description": "Deep asphalt cavity with jagged sharp perimeter edges reported on Gaudiya Mutt Road, Royapettah. Causes heavy steering deviation and severe tyre impact for two-wheelers.",
    "locationName": "Gaudiya Mutt Road, Royapettah, Chennai",
    "lat": 13.05685,
    "lng": 80.25935,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-22T17:51:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-22T11:51:00Z",
        "note": "Validated by 18 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-22T14:51:00Z",
        "note": "Assigned to Greater Chennai Corporation (Roads Division) (Pallava Paving Solutions)."
      }
    ],
    "imageUrl": "/assets/pothole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 92,
    "priorityLevel": "Critical",
    "reportedBy": "Arjun Varma",
    "reportedAt": "2025-05-22T17:51:00Z",
    "communityConfirmations": 18,
    "assignedDepartment": "Greater Chennai Corporation (Roads Division)",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-23T17:51:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0242",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Extensive alligator cracking and road subsidence at Kottivakkam Link on ECR",
    "description": "Carriageway sub-base failure with widespread longitudinal fractures and surface raveling along Kottivakkam Link on ECR, Thiruvanmiyur. Heavy transit axle loads accelerating collapse.",
    "locationName": "Kottivakkam Link on ECR, Thiruvanmiyur, Chennai",
    "lat": 12.97985,
    "lng": 80.2585,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-23T18:02:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-23T11:02:00Z",
        "note": "Validated by 25 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-23T14:02:00Z",
        "note": "Assigned to Civil Infrastructure Division (Highways) (Tamil Nadu Highways Repair Corp)."
      }
    ],
    "imageUrl": "/assets/damaged-road.jpg",
    "resolutionImageUrl": null,
    "riskScore": 76,
    "priorityLevel": "High",
    "reportedBy": "Kavita Sundaram",
    "reportedAt": "2025-05-23T18:02:00Z",
    "communityConfirmations": 25,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-25T18:02:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0243",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "23cm standing stormwater pooling along Nerkundram Path near Vegetable Market",
    "description": "Overwhelmed curb catch-basins causing persistent stormwater inundation across travel lanes near Nerkundram Path near Vegetable Market, Koyambedu. Submerged pavement hazards concealed.",
    "locationName": "Nerkundram Path near Vegetable Market, Koyambedu, Chennai",
    "lat": 13.0676,
    "lng": 80.19615,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-24T19:13:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-24T11:13:00Z",
        "note": "Validated by 32 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-24T14:13:00Z",
        "note": "Assigned to Stormwater & Drainage Division (SunCity Urban Civil Infrastructure)."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 57,
    "priorityLevel": "Medium",
    "reportedBy": "Rahul Menon",
    "reportedAt": "2025-05-24T19:13:00Z",
    "communityConfirmations": 32,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-25T19:13:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0244",
    "categoryId": "broken_streetlight",
    "categoryName": "Broken Streetlight",
    "title": "Non-functional streetlights causing dark corridor on Mount-Poonamallee Road Connector",
    "description": "Failed luminaire fixtures and damaged mounting arms creating zero illumination for 80 meters along Mount-Poonamallee Road Connector, Kathipara Junction. Severe nighttime commuter risk.",
    "locationName": "Mount-Poonamallee Road Connector, Kathipara Junction, Chennai",
    "lat": 13.00755,
    "lng": 80.2066,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-25T08:24:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-25T11:24:00Z",
        "note": "Validated by 3 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-25T14:24:00Z",
        "note": "Assigned to Electrical & Lighting Board (TANGEDCO) (Southern Hydro Drainage Systems)."
      }
    ],
    "imageUrl": "/assets/broken-streetlight.jpg",
    "resolutionImageUrl": null,
    "riskScore": 38,
    "priorityLevel": "Low",
    "reportedBy": "Siddharth Rao",
    "reportedAt": "2025-05-25T08:24:00Z",
    "communityConfirmations": 3,
    "assignedDepartment": "Electrical & Lighting Board (TANGEDCO)",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-26T08:24:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0245",
    "categoryId": "damaged_footpath",
    "categoryName": "Damaged Footpath",
    "title": "Fractured concrete walkway slabs and missing pavers on Near Anand Theatre Junction",
    "description": "Broken, uneven pedestrian tiles and exposed utility trench on sidewalk near Near Anand Theatre Junction, Anna Salai. Pedestrians forced to walk on live vehicular carriageway.",
    "locationName": "Near Anand Theatre Junction, Anna Salai, Chennai",
    "lat": 13.0578,
    "lng": 80.2498,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-26T09:35:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-26T11:35:00Z",
        "note": "Validated by 10 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-26T14:35:00Z",
        "note": "Assigned to Pedestrian Infrastructure Wing (Apex Infra Urban Roadways Ltd.)."
      }
    ],
    "imageUrl": "/assets/damaged-footpath.jpg",
    "resolutionImageUrl": null,
    "riskScore": 88,
    "priorityLevel": "Critical",
    "reportedBy": "Pooja Krishnan",
    "reportedAt": "2025-05-26T09:35:00Z",
    "communityConfirmations": 10,
    "assignedDepartment": "Pedestrian Infrastructure Wing",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 72,
    "slaDeadline": "2025-05-29T09:35:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0246",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Severely faded zebra crossing markings at Burkit Road Corner",
    "description": "Eroded thermoplastic reflective paint at busy pedestrian intersection near Burkit Road Corner, T. Nagar. Vehicles fail to yield due to poor marking visibility.",
    "locationName": "Burkit Road Corner, T. Nagar, Chennai",
    "lat": 13.04405,
    "lng": 80.23365,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-27T10:46:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-27T11:46:00Z",
        "note": "Validated by 17 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-27T14:46:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (Coromandel Civil Constructions)."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 72,
    "priorityLevel": "High",
    "reportedBy": "Deepa Balachandran",
    "reportedAt": "2025-05-27T10:46:00Z",
    "communityConfirmations": 17,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-29T10:46:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0247",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Open concrete stormwater drain canal near Canal Bank Road along Buckingham Canal",
    "description": "Missing reinforced cover slab on main roadside stormwater channel along Canal Bank Road along Buckingham Canal, Adyar. Immediate fall hazard for pedestrians and cyclists.",
    "locationName": "Canal Bank Road along Buckingham Canal, Adyar, Chennai",
    "lat": 13.01,
    "lng": 80.2593,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-28T11:57:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-28T11:57:00Z",
        "note": "Validated by 24 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-28T14:57:00Z",
        "note": "Assigned to Stormwater & Drainage Division (Chola Municipal Works)."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 53,
    "priorityLevel": "Medium",
    "reportedBy": "Vikramaditya Iyer",
    "reportedAt": "2025-05-28T11:57:00Z",
    "communityConfirmations": 24,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-29T11:57:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0248",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Damaged and missing speed limit / stop sign at Kaiveli Junction towards Madipakkam",
    "description": "Bent post and missing regulatory traffic warning sign at high-conflict turn on Kaiveli Junction towards Madipakkam, Velachery. Frequent blind intersection near-misses reported.",
    "locationName": "Kaiveli Junction towards Madipakkam, Velachery, Chennai",
    "lat": 12.9788,
    "lng": 80.22205,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-29T12:08:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-29T11:08:00Z",
        "note": "Validated by 31 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-29T14:08:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (MetroGrid Electrical Contractors)."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 34,
    "priorityLevel": "Low",
    "reportedBy": "Nandini Rajagopal",
    "reportedAt": "2025-05-29T12:08:00Z",
    "communityConfirmations": 31,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-31T12:08:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0249",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Fallen branch and construction debris obstructing lane on Five Furlong Road Intersection",
    "description": "Unattended building debris and fallen tree limbs blocking left vehicular lane near Five Furlong Road Intersection, Guindy. Requires mechanical road clearing.",
    "locationName": "Five Furlong Road Intersection, Guindy, Chennai",
    "lat": 13.00535,
    "lng": 80.20075,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-30T13:19:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-30T11:19:00Z",
        "note": "Validated by 38 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-30T14:19:00Z",
        "note": "Assigned to Manholes, Debris & Safety Barriers (Pallava Paving Solutions)."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 84,
    "priorityLevel": "Critical",
    "reportedBy": "Anand Kumar",
    "reportedAt": "2025-05-30T13:19:00Z",
    "communityConfirmations": 38,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-31T13:19:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0250",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Displaced rattling heavy-duty manhole cover on Kadapperi Lake Bund Road",
    "description": "Sunken circular sewer chamber cover with 8cm grade depression directly on wheel path of Kadapperi Lake Bund Road, Tambaram. High axle breakage and rollover risk.",
    "locationName": "Kadapperi Lake Bund Road, Tambaram, Chennai",
    "lat": 12.9249,
    "lng": 80.128,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-01T14:30:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-01T11:30:00Z",
        "note": "Validated by 9 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-01T14:30:00Z",
        "note": "Assigned to Metro Water & Sewerage Board (Tamil Nadu Highways Repair Corp)."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 68,
    "priorityLevel": "High",
    "reportedBy": "Swetha Subramanian",
    "reportedAt": "2025-04-01T14:30:00Z",
    "communityConfirmations": 9,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-02T14:30:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0251",
    "categoryId": "pothole",
    "categoryName": "Pothole",
    "title": "Severe 17cm asphalt pothole on Maduravoyal Bypass Flyover Underpass",
    "description": "Deep asphalt cavity with jagged sharp perimeter edges reported on Maduravoyal Bypass Flyover Underpass, Porur. Causes heavy steering deviation and severe tyre impact for two-wheelers.",
    "locationName": "Maduravoyal Bypass Flyover Underpass, Porur, Chennai",
    "lat": 13.03715,
    "lng": 80.16075,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-02T15:41:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-02T11:41:00Z",
        "note": "Validated by 16 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-02T14:41:00Z",
        "note": "Assigned to Greater Chennai Corporation (Roads Division) (SunCity Urban Civil Infrastructure)."
      }
    ],
    "imageUrl": "/assets/pothole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 49,
    "priorityLevel": "Medium",
    "reportedBy": "Gautham Chandrasekar",
    "reportedAt": "2025-04-02T15:41:00Z",
    "communityConfirmations": 16,
    "assignedDepartment": "Greater Chennai Corporation (Roads Division)",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-03T15:41:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0252",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Extensive alligator cracking and road subsidence at Viswanathapuram Main Road",
    "description": "Carriageway sub-base failure with widespread longitudinal fractures and surface raveling along Viswanathapuram Main Road, Kodambakkam. Heavy transit axle loads accelerating collapse.",
    "locationName": "Viswanathapuram Main Road, Kodambakkam, Chennai",
    "lat": 13.0555,
    "lng": 80.22045,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-03T16:52:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-03T11:52:00Z",
        "note": "Validated by 23 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-03T14:52:00Z",
        "note": "Assigned to Civil Infrastructure Division (Highways) (Southern Hydro Drainage Systems)."
      }
    ],
    "imageUrl": "/assets/damaged-road.jpg",
    "resolutionImageUrl": null,
    "riskScore": 30,
    "priorityLevel": "Low",
    "reportedBy": "Meenakshi Raman",
    "reportedAt": "2025-04-03T16:52:00Z",
    "communityConfirmations": 23,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-05T16:52:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0253",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "18cm standing stormwater pooling along Blue Star Signal on 2nd Avenue",
    "description": "Overwhelmed curb catch-basins causing persistent stormwater inundation across travel lanes near Blue Star Signal on 2nd Avenue, Anna Nagar. Submerged pavement hazards concealed.",
    "locationName": "Blue Star Signal on 2nd Avenue, Anna Nagar, Chennai",
    "lat": 13.0814,
    "lng": 80.2083,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-04T17:03:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-04T11:03:00Z",
        "note": "Validated by 30 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-04T14:03:00Z",
        "note": "Assigned to Stormwater & Drainage Division (Apex Infra Urban Roadways Ltd.)."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 80,
    "priorityLevel": "Critical",
    "reportedBy": "Harish Narayanan",
    "reportedAt": "2025-04-04T17:03:00Z",
    "communityConfirmations": 30,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-05T17:03:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0254",
    "categoryId": "broken_streetlight",
    "categoryName": "Broken Streetlight",
    "title": "Non-functional streetlights causing dark corridor on Uthamar Gandhi Salai (Nungambakkam High Rd)",
    "description": "Failed luminaire fixtures and damaged mounting arms creating zero illumination for 80 meters along Uthamar Gandhi Salai (Nungambakkam High Rd), Nungambakkam. Severe nighttime commuter risk.",
    "locationName": "Uthamar Gandhi Salai (Nungambakkam High Rd), Nungambakkam, Chennai",
    "lat": 13.05815,
    "lng": 80.24195,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-05T18:14:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-05T11:14:00Z",
        "note": "Validated by 37 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-05T14:14:00Z",
        "note": "Assigned to Electrical & Lighting Board (TANGEDCO) (Coromandel Civil Constructions)."
      }
    ],
    "imageUrl": "/assets/broken-streetlight.jpg",
    "resolutionImageUrl": null,
    "riskScore": 64,
    "priorityLevel": "High",
    "reportedBy": "Divya Rangarajan",
    "reportedAt": "2025-04-05T18:14:00Z",
    "communityConfirmations": 37,
    "assignedDepartment": "Electrical & Lighting Board (TANGEDCO)",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-06T18:14:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0255",
    "categoryId": "damaged_footpath",
    "categoryName": "Damaged Footpath",
    "title": "Fractured concrete walkway slabs and missing pavers on Royapettah High Road Mylapore Border",
    "description": "Broken, uneven pedestrian tiles and exposed utility trench on sidewalk near Royapettah High Road Mylapore Border, Mylapore. Pedestrians forced to walk on live vehicular carriageway.",
    "locationName": "Royapettah High Road Mylapore Border, Mylapore, Chennai",
    "lat": 13.0359,
    "lng": 80.2703,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-06T19:25:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-06T11:25:00Z",
        "note": "Validated by 8 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-06T14:25:00Z",
        "note": "Assigned to Pedestrian Infrastructure Wing (Chola Municipal Works)."
      }
    ],
    "imageUrl": "/assets/damaged-footpath.jpg",
    "resolutionImageUrl": null,
    "riskScore": 59,
    "priorityLevel": "Medium",
    "reportedBy": "Suresh Pattabiraman",
    "reportedAt": "2025-04-06T19:25:00Z",
    "communityConfirmations": 8,
    "assignedDepartment": "Pedestrian Infrastructure Wing",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 72,
    "slaDeadline": "2025-04-09T19:25:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0256",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Severely faded zebra crossing markings at CPWD Quarters Road",
    "description": "Eroded thermoplastic reflective paint at busy pedestrian intersection near CPWD Quarters Road, Besant Nagar. Vehicles fail to yield due to poor marking visibility.",
    "locationName": "CPWD Quarters Road, Besant Nagar, Chennai",
    "lat": 12.99865,
    "lng": 80.2671,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-07T08:36:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-07T11:36:00Z",
        "note": "Validated by 15 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-07T14:36:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (MetroGrid Electrical Contractors)."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 40,
    "priorityLevel": "Low",
    "reportedBy": "Preeti Venkatesh",
    "reportedAt": "2025-04-07T08:36:00Z",
    "communityConfirmations": 15,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-09T08:36:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0257",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Open concrete stormwater drain canal near Burma Colony 1st Cross",
    "description": "Missing reinforced cover slab on main roadside stormwater channel along Burma Colony 1st Cross, Perungudi. Immediate fall hazard for pedestrians and cyclists.",
    "locationName": "Burma Colony 1st Cross, Perungudi, Chennai",
    "lat": 12.9672,
    "lng": 80.24475,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-08T09:47:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-08T11:47:00Z",
        "note": "Validated by 22 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-08T14:47:00Z",
        "note": "Assigned to Stormwater & Drainage Division (Pallava Paving Solutions)."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 90,
    "priorityLevel": "Critical",
    "reportedBy": "Karthik Seshadri",
    "reportedAt": "2025-04-08T09:47:00Z",
    "communityConfirmations": 22,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-09T09:47:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0258",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Damaged and missing speed limit / stop sign at Siruseri SIPCOT IT Park Entrance",
    "description": "Bent post and missing regulatory traffic warning sign at high-conflict turn on Siruseri SIPCOT IT Park Entrance, OMR. Frequent blind intersection near-misses reported.",
    "locationName": "Siruseri SIPCOT IT Park Entrance, OMR, Chennai",
    "lat": 12.94465,
    "lng": 80.2389,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-09T10:58:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-09T11:58:00Z",
        "note": "Validated by 29 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-09T14:58:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (Tamil Nadu Highways Repair Corp)."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 74,
    "priorityLevel": "High",
    "reportedBy": "Aishwarya Natarajan",
    "reportedAt": "2025-04-09T10:58:00Z",
    "communityConfirmations": 29,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-11T10:58:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0259",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Fallen branch and construction debris obstructing lane on Ponniamman Koil Street",
    "description": "Unattended building debris and fallen tree limbs blocking left vehicular lane near Ponniamman Koil Street, Sholinganallur. Requires mechanical road clearing.",
    "locationName": "Ponniamman Koil Street, Sholinganallur, Chennai",
    "lat": 12.89785,
    "lng": 80.23105,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Assigned",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-10T11:09:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-10T11:09:00Z",
        "note": "Validated by 36 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-10T14:09:00Z",
        "note": "Assigned to Manholes, Debris & Safety Barriers (SunCity Urban Civil Infrastructure)."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 55,
    "priorityLevel": "Medium",
    "reportedBy": "Madhavan Srinivasan",
    "reportedAt": "2025-04-10T11:09:00Z",
    "communityConfirmations": 36,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-11T11:09:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0260",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Displaced rattling heavy-duty manhole cover on New Colony 5th Cross Street",
    "description": "Sunken circular sewer chamber cover with 8cm grade depression directly on wheel path of New Colony 5th Cross Street, Chromepet. High axle breakage and rollover risk.",
    "locationName": "New Colony 5th Cross Street, Chromepet, Chennai",
    "lat": 12.9498,
    "lng": 80.13785,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": true,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-11T12:20:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-11T11:20:00Z",
        "note": "Validated by 7 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-11T14:20:00Z",
        "note": "Assigned to Metro Water & Sewerage Board (Southern Hydro Drainage Systems)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-11T16:20:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 36,
    "priorityLevel": "Low",
    "reportedBy": "Lakshmi Narayana",
    "reportedAt": "2025-04-11T12:20:00Z",
    "communityConfirmations": 7,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-12T12:20:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0261",
    "categoryId": "pothole",
    "categoryName": "Pothole",
    "title": "Severe 15cm asphalt pothole on Zamin Pallavaram 2nd Main Road",
    "description": "Deep asphalt cavity with jagged sharp perimeter edges reported on Zamin Pallavaram 2nd Main Road, Pallavaram. Causes heavy steering deviation and severe tyre impact for two-wheelers.",
    "locationName": "Zamin Pallavaram 2nd Main Road, Pallavaram, Chennai",
    "lat": 12.96705,
    "lng": 80.1482,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-12T13:31:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-12T11:31:00Z",
        "note": "Validated by 14 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-12T14:31:00Z",
        "note": "Assigned to Greater Chennai Corporation (Roads Division) (Apex Infra Urban Roadways Ltd.)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-12T16:31:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/pothole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 86,
    "priorityLevel": "Critical",
    "reportedBy": "Arjun Varma",
    "reportedAt": "2025-04-12T13:31:00Z",
    "communityConfirmations": 14,
    "assignedDepartment": "Greater Chennai Corporation (Roads Division)",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-13T13:31:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0262",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Extensive alligator cracking and road subsidence at Pattaravakkam Railway Station Approach",
    "description": "Carriageway sub-base failure with widespread longitudinal fractures and surface raveling along Pattaravakkam Railway Station Approach, Ambattur. Heavy transit axle loads accelerating collapse.",
    "locationName": "Pattaravakkam Railway Station Approach, Ambattur, Chennai",
    "lat": 13.1152,
    "lng": 80.15615,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-13T14:42:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-13T11:42:00Z",
        "note": "Validated by 21 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-13T14:42:00Z",
        "note": "Assigned to Civil Infrastructure Division (Highways) (Coromandel Civil Constructions)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-13T16:42:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/damaged-road.jpg",
    "resolutionImageUrl": null,
    "riskScore": 70,
    "priorityLevel": "High",
    "reportedBy": "Kavita Sundaram",
    "reportedAt": "2025-04-13T14:42:00Z",
    "communityConfirmations": 21,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-15T14:42:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0263",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "28cm standing stormwater pooling along Palaniandavar Koil Street",
    "description": "Overwhelmed curb catch-basins causing persistent stormwater inundation across travel lanes near Palaniandavar Koil Street, Vadapalani. Submerged pavement hazards concealed.",
    "locationName": "Palaniandavar Koil Street, Vadapalani, Chennai",
    "lat": 13.05225,
    "lng": 80.2156,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-14T15:53:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-14T11:53:00Z",
        "note": "Validated by 28 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-14T14:53:00Z",
        "note": "Assigned to Stormwater & Drainage Division (Chola Municipal Works)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-14T16:53:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 51,
    "priorityLevel": "Medium",
    "reportedBy": "Rahul Menon",
    "reportedAt": "2025-04-14T15:53:00Z",
    "communityConfirmations": 28,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-15T15:53:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0264",
    "categoryId": "broken_streetlight",
    "categoryName": "Broken Streetlight",
    "title": "Non-functional streetlights causing dark corridor on Whannels Road near Maternity Hospital",
    "description": "Failed luminaire fixtures and damaged mounting arms creating zero illumination for 80 meters along Whannels Road near Maternity Hospital, Egmore. Severe nighttime commuter risk.",
    "locationName": "Whannels Road near Maternity Hospital, Egmore, Chennai",
    "lat": 13.082,
    "lng": 80.2581,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-15T16:04:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-15T11:04:00Z",
        "note": "Validated by 35 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-15T14:04:00Z",
        "note": "Assigned to Electrical & Lighting Board (TANGEDCO) (MetroGrid Electrical Contractors)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-15T16:04:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/broken-streetlight.jpg",
    "resolutionImageUrl": null,
    "riskScore": 32,
    "priorityLevel": "Low",
    "reportedBy": "Siddharth Rao",
    "reportedAt": "2025-04-15T16:04:00Z",
    "communityConfirmations": 35,
    "assignedDepartment": "Electrical & Lighting Board (TANGEDCO)",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-16T16:04:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0265",
    "categoryId": "damaged_footpath",
    "categoryName": "Damaged Footpath",
    "title": "Fractured concrete walkway slabs and missing pavers on Gopalapuram Boundary on Peters Road",
    "description": "Broken, uneven pedestrian tiles and exposed utility trench on sidewalk near Gopalapuram Boundary on Peters Road, Royapettah. Pedestrians forced to walk on live vehicular carriageway.",
    "locationName": "Gopalapuram Boundary on Peters Road, Royapettah, Chennai",
    "lat": 13.051,
    "lng": 80.26205,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-16T17:15:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-16T11:15:00Z",
        "note": "Validated by 6 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-16T14:15:00Z",
        "note": "Assigned to Pedestrian Infrastructure Wing (Pallava Paving Solutions)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-16T16:15:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/damaged-footpath.jpg",
    "resolutionImageUrl": null,
    "riskScore": 82,
    "priorityLevel": "Critical",
    "reportedBy": "Pooja Krishnan",
    "reportedAt": "2025-04-16T17:15:00Z",
    "communityConfirmations": 6,
    "assignedDepartment": "Pedestrian Infrastructure Wing",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 72,
    "slaDeadline": "2025-04-19T17:15:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0266",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Severely faded zebra crossing markings at Kamaraj Nagar 3rd East Street",
    "description": "Eroded thermoplastic reflective paint at busy pedestrian intersection near Kamaraj Nagar 3rd East Street, Thiruvanmiyur. Vehicles fail to yield due to poor marking visibility.",
    "locationName": "Kamaraj Nagar 3rd East Street, Thiruvanmiyur, Chennai",
    "lat": 12.98165,
    "lng": 80.2612,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-17T18:26:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-17T11:26:00Z",
        "note": "Validated by 13 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-17T14:26:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (Tamil Nadu Highways Repair Corp)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-17T16:26:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 66,
    "priorityLevel": "High",
    "reportedBy": "Deepa Balachandran",
    "reportedAt": "2025-04-17T18:26:00Z",
    "communityConfirmations": 13,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-19T18:26:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0267",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Open concrete stormwater drain canal near Flower Market Entry Corridor",
    "description": "Missing reinforced cover slab on main roadside stormwater channel along Flower Market Entry Corridor, Koyambedu. Immediate fall hazard for pedestrians and cyclists.",
    "locationName": "Flower Market Entry Corridor, Koyambedu, Chennai",
    "lat": 13.0694,
    "lng": 80.19885,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-18T19:37:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-18T11:37:00Z",
        "note": "Validated by 20 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-18T14:37:00Z",
        "note": "Assigned to Stormwater & Drainage Division (SunCity Urban Civil Infrastructure)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-18T16:37:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 47,
    "priorityLevel": "Medium",
    "reportedBy": "Vikramaditya Iyer",
    "reportedAt": "2025-04-18T19:37:00Z",
    "communityConfirmations": 20,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-19T19:37:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0268",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Damaged and missing speed limit / stop sign at Alandur Grade Splitter",
    "description": "Bent post and missing regulatory traffic warning sign at high-conflict turn on Alandur Grade Splitter, Kathipara Junction. Frequent blind intersection near-misses reported.",
    "locationName": "Alandur Grade Splitter, Kathipara Junction, Chennai",
    "lat": 13.00935,
    "lng": 80.20075,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-19T08:48:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-19T11:48:00Z",
        "note": "Validated by 27 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-19T14:48:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (Southern Hydro Drainage Systems)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-19T16:48:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 28,
    "priorityLevel": "Low",
    "reportedBy": "Nandini Rajagopal",
    "reportedAt": "2025-04-19T08:48:00Z",
    "communityConfirmations": 27,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-21T08:48:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0269",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Fallen branch and construction debris obstructing lane on Near Simpson & Co Poompuhar Stretch",
    "description": "Unattended building debris and fallen tree limbs blocking left vehicular lane near Near Simpson & Co Poompuhar Stretch, Anna Salai. Requires mechanical road clearing.",
    "locationName": "Near Simpson & Co Poompuhar Stretch, Anna Salai, Chennai",
    "lat": 13.0596,
    "lng": 80.2525,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-20T09:59:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-20T11:59:00Z",
        "note": "Validated by 34 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-20T14:59:00Z",
        "note": "Assigned to Manholes, Debris & Safety Barriers (Apex Infra Urban Roadways Ltd.)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-20T16:59:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 92,
    "priorityLevel": "Critical",
    "reportedBy": "Anand Kumar",
    "reportedAt": "2025-04-20T09:59:00Z",
    "communityConfirmations": 34,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-21T09:59:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0270",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Displaced rattling heavy-duty manhole cover on Bazullah Road Residential Stretch",
    "description": "Sunken circular sewer chamber cover with 8cm grade depression directly on wheel path of Bazullah Road Residential Stretch, T. Nagar. High axle breakage and rollover risk.",
    "locationName": "Bazullah Road Residential Stretch, T. Nagar, Chennai",
    "lat": 13.0382,
    "lng": 80.23635,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-21T10:10:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-21T11:10:00Z",
        "note": "Validated by 5 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-21T14:10:00Z",
        "note": "Assigned to Metro Water & Sewerage Board (Coromandel Civil Constructions)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-21T16:10:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 76,
    "priorityLevel": "High",
    "reportedBy": "Swetha Subramanian",
    "reportedAt": "2025-04-21T10:10:00Z",
    "communityConfirmations": 5,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-22T10:10:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0271",
    "categoryId": "pothole",
    "categoryName": "Pothole",
    "title": "Severe 13cm asphalt pothole on Besant Avenue Road",
    "description": "Deep asphalt cavity with jagged sharp perimeter edges reported on Besant Avenue Road, Adyar. Causes heavy steering deviation and severe tyre impact for two-wheelers.",
    "locationName": "Besant Avenue Road, Adyar, Chennai",
    "lat": 13.00415,
    "lng": 80.25345,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-22T11:21:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-22T11:21:00Z",
        "note": "Validated by 12 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-22T14:21:00Z",
        "note": "Assigned to Greater Chennai Corporation (Roads Division) (Chola Municipal Works)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-22T16:21:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/pothole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 57,
    "priorityLevel": "Medium",
    "reportedBy": "Gautham Chandrasekar",
    "reportedAt": "2025-04-22T11:21:00Z",
    "communityConfirmations": 12,
    "assignedDepartment": "Greater Chennai Corporation (Roads Division)",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-23T11:21:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0272",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Extensive alligator cracking and road subsidence at Bhuvaneshwari Nagar 1st Main Road",
    "description": "Carriageway sub-base failure with widespread longitudinal fractures and surface raveling along Bhuvaneshwari Nagar 1st Main Road, Velachery. Heavy transit axle loads accelerating collapse.",
    "locationName": "Bhuvaneshwari Nagar 1st Main Road, Velachery, Chennai",
    "lat": 12.9806,
    "lng": 80.2162,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-23T12:32:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-23T11:32:00Z",
        "note": "Validated by 19 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-23T14:32:00Z",
        "note": "Assigned to Civil Infrastructure Division (Highways) (MetroGrid Electrical Contractors)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-23T16:32:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/damaged-road.jpg",
    "resolutionImageUrl": null,
    "riskScore": 38,
    "priorityLevel": "Low",
    "reportedBy": "Meenakshi Raman",
    "reportedAt": "2025-04-23T12:32:00Z",
    "communityConfirmations": 19,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-25T12:32:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0273",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "23cm standing stormwater pooling along Labour Colony Road",
    "description": "Overwhelmed curb catch-basins causing persistent stormwater inundation across travel lanes near Labour Colony Road, Guindy. Submerged pavement hazards concealed.",
    "locationName": "Labour Colony Road, Guindy, Chennai",
    "lat": 13.00715,
    "lng": 80.20345,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-24T13:43:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-24T11:43:00Z",
        "note": "Validated by 26 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-24T14:43:00Z",
        "note": "Assigned to Stormwater & Drainage Division (Pallava Paving Solutions)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-24T16:43:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 88,
    "priorityLevel": "Critical",
    "reportedBy": "Harish Narayanan",
    "reportedAt": "2025-04-24T13:43:00Z",
    "communityConfirmations": 26,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-25T13:43:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0274",
    "categoryId": "broken_streetlight",
    "categoryName": "Broken Streetlight",
    "title": "Non-functional streetlights causing dark corridor on Gandhi Road West Tambaram",
    "description": "Failed luminaire fixtures and damaged mounting arms creating zero illumination for 80 meters along Gandhi Road West Tambaram, Tambaram. Severe nighttime commuter risk.",
    "locationName": "Gandhi Road West Tambaram, Tambaram, Chennai",
    "lat": 12.9267,
    "lng": 80.1307,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-25T14:54:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-25T11:54:00Z",
        "note": "Validated by 33 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-25T14:54:00Z",
        "note": "Assigned to Electrical & Lighting Board (TANGEDCO) (Tamil Nadu Highways Repair Corp)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-25T16:54:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/broken-streetlight.jpg",
    "resolutionImageUrl": null,
    "riskScore": 72,
    "priorityLevel": "High",
    "reportedBy": "Divya Rangarajan",
    "reportedAt": "2025-04-25T14:54:00Z",
    "communityConfirmations": 33,
    "assignedDepartment": "Electrical & Lighting Board (TANGEDCO)",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-26T14:54:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0275",
    "categoryId": "damaged_footpath",
    "categoryName": "Damaged Footpath",
    "title": "Fractured concrete walkway slabs and missing pavers on Mugalivakkam Main Road",
    "description": "Broken, uneven pedestrian tiles and exposed utility trench on sidewalk near Mugalivakkam Main Road, Porur. Pedestrians forced to walk on live vehicular carriageway.",
    "locationName": "Mugalivakkam Main Road, Porur, Chennai",
    "lat": 13.03895,
    "lng": 80.1549,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-26T15:05:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-26T11:05:00Z",
        "note": "Validated by 4 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-26T14:05:00Z",
        "note": "Assigned to Pedestrian Infrastructure Wing (SunCity Urban Civil Infrastructure)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-26T16:05:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/damaged-footpath.jpg",
    "resolutionImageUrl": null,
    "riskScore": 53,
    "priorityLevel": "Medium",
    "reportedBy": "Suresh Pattabiraman",
    "reportedAt": "2025-04-26T15:05:00Z",
    "communityConfirmations": 4,
    "assignedDepartment": "Pedestrian Infrastructure Wing",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 72,
    "slaDeadline": "2025-04-29T15:05:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0276",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Severely faded zebra crossing markings at Zackaria Colony 2nd Street",
    "description": "Eroded thermoplastic reflective paint at busy pedestrian intersection near Zackaria Colony 2nd Street, Kodambakkam. Vehicles fail to yield due to poor marking visibility.",
    "locationName": "Zackaria Colony 2nd Street, Kodambakkam, Chennai",
    "lat": 13.04965,
    "lng": 80.22315,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-27T16:16:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-27T11:16:00Z",
        "note": "Validated by 11 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-27T14:16:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (Southern Hydro Drainage Systems)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-27T16:16:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 34,
    "priorityLevel": "Low",
    "reportedBy": "Preeti Venkatesh",
    "reportedAt": "2025-04-27T16:16:00Z",
    "communityConfirmations": 11,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 48,
    "slaDeadline": "2025-04-29T16:16:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0277",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Open concrete stormwater drain canal near Anna Nagar West Depot Approach",
    "description": "Missing reinforced cover slab on main roadside stormwater channel along Anna Nagar West Depot Approach, Anna Nagar. Immediate fall hazard for pedestrians and cyclists.",
    "locationName": "Anna Nagar West Depot Approach, Anna Nagar, Chennai",
    "lat": 13.0832,
    "lng": 80.211,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-28T17:27:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-28T11:27:00Z",
        "note": "Validated by 18 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-28T14:27:00Z",
        "note": "Assigned to Stormwater & Drainage Division (Apex Infra Urban Roadways Ltd.)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-28T16:27:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 84,
    "priorityLevel": "Critical",
    "reportedBy": "Karthik Seshadri",
    "reportedAt": "2025-04-28T17:27:00Z",
    "communityConfirmations": 18,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 24,
    "slaDeadline": "2025-04-29T17:27:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0278",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Damaged and missing speed limit / stop sign at Wheatcrofts Road Corner",
    "description": "Bent post and missing regulatory traffic warning sign at high-conflict turn on Wheatcrofts Road Corner, Nungambakkam. Frequent blind intersection near-misses reported.",
    "locationName": "Wheatcrofts Road Corner, Nungambakkam, Chennai",
    "lat": 13.05995,
    "lng": 80.24465,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-29T18:38:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-29T11:38:00Z",
        "note": "Validated by 25 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-29T14:38:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (Coromandel Civil Constructions)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-29T16:38:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 68,
    "priorityLevel": "High",
    "reportedBy": "Aishwarya Natarajan",
    "reportedAt": "2025-04-29T18:38:00Z",
    "communityConfirmations": 25,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-01T18:38:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0279",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Fallen branch and construction debris obstructing lane on Luz Avenue Residential Street",
    "description": "Unattended building debris and fallen tree limbs blocking left vehicular lane near Luz Avenue Residential Street, Mylapore. Requires mechanical road clearing.",
    "locationName": "Luz Avenue Residential Street, Mylapore, Chennai",
    "lat": 13.0377,
    "lng": 80.26445,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Work in Progress",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-04-30T19:49:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-04-30T11:49:00Z",
        "note": "Validated by 32 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-04-30T14:49:00Z",
        "note": "Assigned to Manholes, Debris & Safety Barriers (Chola Municipal Works)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-04-30T16:49:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 49,
    "priorityLevel": "Medium",
    "reportedBy": "Madhavan Srinivasan",
    "reportedAt": "2025-04-30T19:49:00Z",
    "communityConfirmations": 32,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-01T19:49:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0280",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Displaced rattling heavy-duty manhole cover on Besant Nagar 2nd Avenue",
    "description": "Sunken circular sewer chamber cover with 8cm grade depression directly on wheel path of Besant Nagar 2nd Avenue, Besant Nagar. High axle breakage and rollover risk.",
    "locationName": "Besant Nagar 2nd Avenue, Besant Nagar, Chennai",
    "lat": 13.00045,
    "lng": 80.2698,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": true,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-01T08:00:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-01T11:00:00Z",
        "note": "Validated by 3 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-01T14:00:00Z",
        "note": "Assigned to Metro Water & Sewerage Board (MetroGrid Electrical Contractors)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-01T16:00:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-01T20:00:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 30,
    "priorityLevel": "Low",
    "reportedBy": "Lakshmi Narayana",
    "reportedAt": "2025-05-01T08:00:00Z",
    "communityConfirmations": 3,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-02T08:00:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0281",
    "categoryId": "pothole",
    "categoryName": "Pothole",
    "title": "Severe 11cm asphalt pothole on OMR Service Lane near RMZ Millenia",
    "description": "Deep asphalt cavity with jagged sharp perimeter edges reported on OMR Service Lane near RMZ Millenia, Perungudi. Causes heavy steering deviation and severe tyre impact for two-wheelers.",
    "locationName": "OMR Service Lane near RMZ Millenia, Perungudi, Chennai",
    "lat": 12.969,
    "lng": 80.24745,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-02T09:11:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-02T11:11:00Z",
        "note": "Validated by 10 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-02T14:11:00Z",
        "note": "Assigned to Greater Chennai Corporation (Roads Division) (Pallava Paving Solutions)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-02T16:11:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-02T20:11:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/pothole.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 80,
    "priorityLevel": "Critical",
    "reportedBy": "Arjun Varma",
    "reportedAt": "2025-05-02T09:11:00Z",
    "communityConfirmations": 10,
    "assignedDepartment": "Greater Chennai Corporation (Roads Division)",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-03T09:11:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0282",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Extensive alligator cracking and road subsidence at Semmancheri Signal Junction",
    "description": "Carriageway sub-base failure with widespread longitudinal fractures and surface raveling along Semmancheri Signal Junction, OMR. Heavy transit axle loads accelerating collapse.",
    "locationName": "Semmancheri Signal Junction, OMR, Chennai",
    "lat": 12.9388,
    "lng": 80.2416,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-03T10:22:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-03T11:22:00Z",
        "note": "Validated by 17 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-03T14:22:00Z",
        "note": "Assigned to Civil Infrastructure Division (Highways) (Tamil Nadu Highways Repair Corp)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-03T16:22:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-03T20:22:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/damaged-road.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 64,
    "priorityLevel": "High",
    "reportedBy": "Kavita Sundaram",
    "reportedAt": "2025-05-03T10:22:00Z",
    "communityConfirmations": 17,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-05T10:22:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0283",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "18cm standing stormwater pooling along Wipro Tech Park Access Lane",
    "description": "Overwhelmed curb catch-basins causing persistent stormwater inundation across travel lanes near Wipro Tech Park Access Lane, Sholinganallur. Submerged pavement hazards concealed.",
    "locationName": "Wipro Tech Park Access Lane, Sholinganallur, Chennai",
    "lat": 12.89965,
    "lng": 80.2252,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-04T11:33:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-04T11:33:00Z",
        "note": "Validated by 24 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-04T14:33:00Z",
        "note": "Assigned to Stormwater & Drainage Division (SunCity Urban Civil Infrastructure)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-04T16:33:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-04T20:33:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 59,
    "priorityLevel": "Medium",
    "reportedBy": "Rahul Menon",
    "reportedAt": "2025-05-04T11:33:00Z",
    "communityConfirmations": 24,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-05T11:33:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0284",
    "categoryId": "broken_streetlight",
    "categoryName": "Broken Streetlight",
    "title": "Non-functional streetlights causing dark corridor on Nemilichery High Road",
    "description": "Failed luminaire fixtures and damaged mounting arms creating zero illumination for 80 meters along Nemilichery High Road, Chromepet. Severe nighttime commuter risk.",
    "locationName": "Nemilichery High Road, Chromepet, Chennai",
    "lat": 12.9516,
    "lng": 80.14055,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-05T12:44:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-05T11:44:00Z",
        "note": "Validated by 31 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-05T14:44:00Z",
        "note": "Assigned to Electrical & Lighting Board (TANGEDCO) (Southern Hydro Drainage Systems)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-05T16:44:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-05T20:44:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/broken-streetlight.jpg",
    "resolutionImageUrl": "/assets/streetlight_repaired.jpg",
    "riskScore": 40,
    "priorityLevel": "Low",
    "reportedBy": "Siddharth Rao",
    "reportedAt": "2025-05-05T12:44:00Z",
    "communityConfirmations": 31,
    "assignedDepartment": "Electrical & Lighting Board (TANGEDCO)",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-06T12:44:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0285",
    "categoryId": "damaged_footpath",
    "categoryName": "Damaged Footpath",
    "title": "Fractured concrete walkway slabs and missing pavers on Keelkattalai Radial Road Entry",
    "description": "Broken, uneven pedestrian tiles and exposed utility trench on sidewalk near Keelkattalai Radial Road Entry, Pallavaram. Pedestrians forced to walk on live vehicular carriageway.",
    "locationName": "Keelkattalai Radial Road Entry, Pallavaram, Chennai",
    "lat": 12.96885,
    "lng": 80.1509,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-06T13:55:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-06T11:55:00Z",
        "note": "Validated by 38 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-06T14:55:00Z",
        "note": "Assigned to Pedestrian Infrastructure Wing (Apex Infra Urban Roadways Ltd.)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-06T16:55:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-06T20:55:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/damaged-footpath.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 90,
    "priorityLevel": "Critical",
    "reportedBy": "Pooja Krishnan",
    "reportedAt": "2025-05-06T13:55:00Z",
    "communityConfirmations": 38,
    "assignedDepartment": "Pedestrian Infrastructure Wing",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 72,
    "slaDeadline": "2025-05-09T13:55:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0286",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Severely faded zebra crossing markings at Red Hills Road Intersection",
    "description": "Eroded thermoplastic reflective paint at busy pedestrian intersection near Red Hills Road Intersection, Ambattur. Vehicles fail to yield due to poor marking visibility.",
    "locationName": "Red Hills Road Intersection, Ambattur, Chennai",
    "lat": 13.117,
    "lng": 80.15885,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-07T14:06:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-07T11:06:00Z",
        "note": "Validated by 9 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-07T14:06:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (Coromandel Civil Constructions)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-07T16:06:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-07T20:06:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 74,
    "priorityLevel": "High",
    "reportedBy": "Deepa Balachandran",
    "reportedAt": "2025-05-07T14:06:00Z",
    "communityConfirmations": 9,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-09T14:06:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0287",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Open concrete stormwater drain canal near Saligramam Boundary on Arcot Road",
    "description": "Missing reinforced cover slab on main roadside stormwater channel along Saligramam Boundary on Arcot Road, Vadapalani. Immediate fall hazard for pedestrians and cyclists.",
    "locationName": "Saligramam Boundary on Arcot Road, Vadapalani, Chennai",
    "lat": 13.0464,
    "lng": 80.20975,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-08T15:17:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-08T11:17:00Z",
        "note": "Validated by 16 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-08T14:17:00Z",
        "note": "Assigned to Stormwater & Drainage Division (Chola Municipal Works)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-08T16:17:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-08T20:17:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 55,
    "priorityLevel": "Medium",
    "reportedBy": "Vikramaditya Iyer",
    "reportedAt": "2025-05-08T15:17:00Z",
    "communityConfirmations": 16,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-09T15:17:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0288",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Damaged and missing speed limit / stop sign at Halls Road Residential Area",
    "description": "Bent post and missing regulatory traffic warning sign at high-conflict turn on Halls Road Residential Area, Egmore. Frequent blind intersection near-misses reported.",
    "locationName": "Halls Road Residential Area, Egmore, Chennai",
    "lat": 13.07615,
    "lng": 80.2608,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-09T16:28:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-09T11:28:00Z",
        "note": "Validated by 23 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-09T14:28:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (MetroGrid Electrical Contractors)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-09T16:28:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-09T20:28:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 36,
    "priorityLevel": "Low",
    "reportedBy": "Nandini Rajagopal",
    "reportedAt": "2025-05-09T16:28:00Z",
    "communityConfirmations": 23,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-11T16:28:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0289",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Fallen branch and construction debris obstructing lane on Avvai Shanmugam Salai (Lloyds Road)",
    "description": "Unattended building debris and fallen tree limbs blocking left vehicular lane near Avvai Shanmugam Salai (Lloyds Road), Royapettah. Requires mechanical road clearing.",
    "locationName": "Avvai Shanmugam Salai (Lloyds Road), Royapettah, Chennai",
    "lat": 13.0528,
    "lng": 80.26475,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-10T17:39:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-10T11:39:00Z",
        "note": "Validated by 30 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-10T14:39:00Z",
        "note": "Assigned to Manholes, Debris & Safety Barriers (Pallava Paving Solutions)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-10T16:39:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-10T20:39:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 86,
    "priorityLevel": "Critical",
    "reportedBy": "Anand Kumar",
    "reportedAt": "2025-05-10T17:39:00Z",
    "communityConfirmations": 30,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-11T17:39:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0290",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Displaced rattling heavy-duty manhole cover on Thiruvanmiyur RTO Road",
    "description": "Sunken circular sewer chamber cover with 8cm grade depression directly on wheel path of Thiruvanmiyur RTO Road, Thiruvanmiyur. High axle breakage and rollover risk.",
    "locationName": "Thiruvanmiyur RTO Road, Thiruvanmiyur, Chennai",
    "lat": 12.98345,
    "lng": 80.25535,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-11T18:50:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-11T11:50:00Z",
        "note": "Validated by 37 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-11T14:50:00Z",
        "note": "Assigned to Metro Water & Sewerage Board (Tamil Nadu Highways Repair Corp)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-11T16:50:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-11T20:50:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 70,
    "priorityLevel": "High",
    "reportedBy": "Swetha Subramanian",
    "reportedAt": "2025-05-11T18:50:00Z",
    "communityConfirmations": 37,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-12T18:50:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0291",
    "categoryId": "pothole",
    "categoryName": "Pothole",
    "title": "Severe 21cm asphalt pothole on Koyambedu Metro Station Link",
    "description": "Deep asphalt cavity with jagged sharp perimeter edges reported on Koyambedu Metro Station Link, Koyambedu. Causes heavy steering deviation and severe tyre impact for two-wheelers.",
    "locationName": "Koyambedu Metro Station Link, Koyambedu, Chennai",
    "lat": 13.0712,
    "lng": 80.193,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-12T19:01:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-12T11:01:00Z",
        "note": "Validated by 8 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-12T14:01:00Z",
        "note": "Assigned to Greater Chennai Corporation (Roads Division) (SunCity Urban Civil Infrastructure)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-12T16:01:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-12T20:01:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/pothole.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 51,
    "priorityLevel": "Medium",
    "reportedBy": "Gautham Chandrasekar",
    "reportedAt": "2025-05-12T19:01:00Z",
    "communityConfirmations": 8,
    "assignedDepartment": "Greater Chennai Corporation (Roads Division)",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-13T19:01:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0292",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Extensive alligator cracking and road subsidence at Cantonment Board Boundary Ramp",
    "description": "Carriageway sub-base failure with widespread longitudinal fractures and surface raveling along Cantonment Board Boundary Ramp, Kathipara Junction. Heavy transit axle loads accelerating collapse.",
    "locationName": "Cantonment Board Boundary Ramp, Kathipara Junction, Chennai",
    "lat": 13.01115,
    "lng": 80.20345,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-13T08:12:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-13T11:12:00Z",
        "note": "Validated by 15 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-13T14:12:00Z",
        "note": "Assigned to Civil Infrastructure Division (Highways) (Southern Hydro Drainage Systems)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-13T16:12:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-13T20:12:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/damaged-road.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 32,
    "priorityLevel": "Low",
    "reportedBy": "Meenakshi Raman",
    "reportedAt": "2025-05-13T08:12:00Z",
    "communityConfirmations": 15,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-15T08:12:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0293",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "28cm standing stormwater pooling along Near Thousand Lights Mosque Signal",
    "description": "Overwhelmed curb catch-basins causing persistent stormwater inundation across travel lanes near Near Thousand Lights Mosque Signal, Anna Salai. Submerged pavement hazards concealed.",
    "locationName": "Near Thousand Lights Mosque Signal, Anna Salai, Chennai",
    "lat": 13.05375,
    "lng": 80.2552,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-14T09:23:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-14T11:23:00Z",
        "note": "Validated by 22 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-14T14:23:00Z",
        "note": "Assigned to Stormwater & Drainage Division (Apex Infra Urban Roadways Ltd.)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-14T16:23:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-14T20:23:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": "/assets/road_repaired.jpg",
    "riskScore": 82,
    "priorityLevel": "Critical",
    "reportedBy": "Harish Narayanan",
    "reportedAt": "2025-05-14T09:23:00Z",
    "communityConfirmations": 22,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Apex Infra Urban Roadways Ltd.",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-15T09:23:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0294",
    "categoryId": "broken_streetlight",
    "categoryName": "Broken Streetlight",
    "title": "Non-functional streetlights causing dark corridor on South Usman Road Flyover Ramp",
    "description": "Failed luminaire fixtures and damaged mounting arms creating zero illumination for 80 meters along South Usman Road Flyover Ramp, T. Nagar. Severe nighttime commuter risk.",
    "locationName": "South Usman Road Flyover Ramp, T. Nagar, Chennai",
    "lat": 13.04,
    "lng": 80.2305,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Resolved and Verified",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-15T10:34:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-15T11:34:00Z",
        "note": "Validated by 29 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-15T14:34:00Z",
        "note": "Assigned to Electrical & Lighting Board (TANGEDCO) (Coromandel Civil Constructions)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-15T16:34:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Resolved and Verified",
        "timestamp": "2025-05-15T20:34:00Z",
        "note": "Permanent structural restoration verified and community audit closed."
      }
    ],
    "imageUrl": "/assets/broken-streetlight.jpg",
    "resolutionImageUrl": "/assets/streetlight_repaired.jpg",
    "riskScore": 66,
    "priorityLevel": "High",
    "reportedBy": "Divya Rangarajan",
    "reportedAt": "2025-05-15T10:34:00Z",
    "communityConfirmations": 29,
    "assignedDepartment": "Electrical & Lighting Board (TANGEDCO)",
    "assignedContractor": "Coromandel Civil Constructions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-16T10:34:00.000Z",
    "isResolved": true,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0295",
    "categoryId": "damaged_footpath",
    "categoryName": "Damaged Footpath",
    "title": "Fractured concrete walkway slabs and missing pavers on Sardar Patel Road near IIT Main Gate",
    "description": "Broken, uneven pedestrian tiles and exposed utility trench on sidewalk near Sardar Patel Road near IIT Main Gate, Adyar. Pedestrians forced to walk on live vehicular carriageway.",
    "locationName": "Sardar Patel Road near IIT Main Gate, Adyar, Chennai",
    "lat": 13.00595,
    "lng": 80.25615,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": false,
    "status": "Reopened",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-16T11:45:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-16T11:45:00Z",
        "note": "Validated by 36 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-16T14:45:00Z",
        "note": "Assigned to Pedestrian Infrastructure Wing (Chola Municipal Works)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-16T16:45:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Reopened",
        "timestamp": "2025-05-16T22:45:00Z",
        "note": "Surface settled post-repair. Dispatched for secondary compaction inspection."
      }
    ],
    "imageUrl": "/assets/damaged-footpath.jpg",
    "resolutionImageUrl": null,
    "riskScore": 47,
    "priorityLevel": "Medium",
    "reportedBy": "Suresh Pattabiraman",
    "reportedAt": "2025-05-16T11:45:00Z",
    "communityConfirmations": 36,
    "assignedDepartment": "Pedestrian Infrastructure Wing",
    "assignedContractor": "Chola Municipal Works",
    "slaTargetHours": 72,
    "slaDeadline": "2025-05-19T11:45:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0296",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Severely faded zebra crossing markings at Velachery Bypass Road near Phoenix Marketcity",
    "description": "Eroded thermoplastic reflective paint at busy pedestrian intersection near Velachery Bypass Road near Phoenix Marketcity, Velachery. Vehicles fail to yield due to poor marking visibility.",
    "locationName": "Velachery Bypass Road near Phoenix Marketcity, Velachery, Chennai",
    "lat": 12.9824,
    "lng": 80.2189,
    "zoneType": "transit",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": true,
    "status": "Reopened",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-17T12:56:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-17T11:56:00Z",
        "note": "Validated by 7 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-17T14:56:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (MetroGrid Electrical Contractors)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-17T16:56:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Reopened",
        "timestamp": "2025-05-17T22:56:00Z",
        "note": "Surface settled post-repair. Dispatched for secondary compaction inspection."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 28,
    "priorityLevel": "Low",
    "reportedBy": "Preeti Venkatesh",
    "reportedAt": "2025-05-17T12:56:00Z",
    "communityConfirmations": 7,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "MetroGrid Electrical Contractors",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-19T12:56:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0297",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Open concrete stormwater drain canal near Guindy Industrial Estate Ekkattuthangal Ramp",
    "description": "Missing reinforced cover slab on main roadside stormwater channel along Guindy Industrial Estate Ekkattuthangal Ramp, Guindy. Immediate fall hazard for pedestrians and cyclists.",
    "locationName": "Guindy Industrial Estate Ekkattuthangal Ramp, Guindy, Chennai",
    "lat": 13.00895,
    "lng": 80.20615,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reopened",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-18T13:07:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-18T11:07:00Z",
        "note": "Validated by 14 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-18T14:07:00Z",
        "note": "Assigned to Stormwater & Drainage Division (Pallava Paving Solutions)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-18T16:07:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Reopened",
        "timestamp": "2025-05-18T22:07:00Z",
        "note": "Surface settled post-repair. Dispatched for secondary compaction inspection."
      }
    ],
    "imageUrl": "/assets/waterlogging.jpg",
    "resolutionImageUrl": null,
    "riskScore": 92,
    "priorityLevel": "Critical",
    "reportedBy": "Karthik Seshadri",
    "reportedAt": "2025-05-18T13:07:00Z",
    "communityConfirmations": 14,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Pallava Paving Solutions",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-19T13:07:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0298",
    "categoryId": "unsafe_crossing",
    "categoryName": "Unsafe Crossing",
    "title": "Damaged and missing speed limit / stop sign at GST Road near Tambaram Sanatorium",
    "description": "Bent post and missing regulatory traffic warning sign at high-conflict turn on GST Road near Tambaram Sanatorium, Tambaram. Frequent blind intersection near-misses reported.",
    "locationName": "GST Road near Tambaram Sanatorium, Tambaram, Chennai",
    "lat": 12.9285,
    "lng": 80.12485,
    "zoneType": "high_traffic",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reopened",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-19T14:18:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-19T11:18:00Z",
        "note": "Validated by 21 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-19T14:18:00Z",
        "note": "Assigned to Traffic Safety Police & Engineering (Tamil Nadu Highways Repair Corp)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-19T16:18:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Reopened",
        "timestamp": "2025-05-19T22:18:00Z",
        "note": "Surface settled post-repair. Dispatched for secondary compaction inspection."
      }
    ],
    "imageUrl": "/assets/unsafe-crossing.jpg",
    "resolutionImageUrl": null,
    "riskScore": 76,
    "priorityLevel": "High",
    "reportedBy": "Aishwarya Natarajan",
    "reportedAt": "2025-05-19T14:18:00Z",
    "communityConfirmations": 21,
    "assignedDepartment": "Traffic Safety Police & Engineering",
    "assignedContractor": "Tamil Nadu Highways Repair Corp",
    "slaTargetHours": 48,
    "slaDeadline": "2025-05-21T14:18:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0299",
    "categoryId": "damaged_road",
    "categoryName": "Damaged Road",
    "title": "Fallen branch and construction debris obstructing lane on Mount-Poonamallee Road near Porur Roundtana",
    "description": "Unattended building debris and fallen tree limbs blocking left vehicular lane near Mount-Poonamallee Road near Porur Roundtana, Porur. Requires mechanical road clearing.",
    "locationName": "Mount-Poonamallee Road near Porur Roundtana, Porur, Chennai",
    "lat": 13.0331,
    "lng": 80.1576,
    "zoneType": "commercial",
    "isSchoolOrHospitalZone": false,
    "isMonsoonOrNight": false,
    "status": "Reopened",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-20T15:29:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      },
      {
        "status": "Under Verification",
        "timestamp": "2025-05-20T11:29:00Z",
        "note": "Validated by 28 verified area commuters."
      },
      {
        "status": "Assigned",
        "timestamp": "2025-05-20T14:29:00Z",
        "note": "Assigned to Manholes, Debris & Safety Barriers (SunCity Urban Civil Infrastructure)."
      },
      {
        "status": "Work in Progress",
        "timestamp": "2025-05-20T16:29:00Z",
        "note": "Crews deployed on-site with safety barriers and repair plant."
      },
      {
        "status": "Reopened",
        "timestamp": "2025-05-20T22:29:00Z",
        "note": "Surface settled post-repair. Dispatched for secondary compaction inspection."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 57,
    "priorityLevel": "Medium",
    "reportedBy": "Madhavan Srinivasan",
    "reportedAt": "2025-05-20T15:29:00Z",
    "communityConfirmations": 28,
    "assignedDepartment": "Civil Infrastructure Division (Highways)",
    "assignedContractor": "SunCity Urban Civil Infrastructure",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-21T15:29:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  },
  {
    "id": "RP-2025-0300",
    "categoryId": "waterlogging",
    "categoryName": "Waterlogging",
    "title": "Displaced rattling heavy-duty manhole cover on Arcot Road near Power House Signal",
    "description": "Sunken circular sewer chamber cover with 8cm grade depression directly on wheel path of Arcot Road near Power House Signal, Kodambakkam. High axle breakage and rollover risk.",
    "locationName": "Arcot Road near Power House Signal, Kodambakkam, Chennai",
    "lat": 13.05145,
    "lng": 80.22585,
    "zoneType": "school_hospital",
    "isSchoolOrHospitalZone": true,
    "isMonsoonOrNight": true,
    "status": "Reported",
    "statusHistory": [
      {
        "status": "Reported",
        "timestamp": "2025-05-21T16:40:00Z",
        "note": "Citizen logged incident with geocoded field telemetry."
      }
    ],
    "imageUrl": "/assets/uncovered-manhole.jpg",
    "resolutionImageUrl": null,
    "riskScore": 38,
    "priorityLevel": "Low",
    "reportedBy": "Lakshmi Narayana",
    "reportedAt": "2025-05-21T16:40:00Z",
    "communityConfirmations": 35,
    "assignedDepartment": "Stormwater & Drainage Division",
    "assignedContractor": "Southern Hydro Drainage Systems",
    "slaTargetHours": 24,
    "slaDeadline": "2025-05-22T16:40:00.000Z",
    "isResolved": false,
    "isSimulated": true,
    "isDemoData": true,
    "demoNotice": "DEMO DATA — Simulated road incidents for demonstration."
  }
];

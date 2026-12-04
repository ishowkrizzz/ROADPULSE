# RoadPulse 🚦
### *From Road Problems to Real Solutions*
> **National Road Safety Hackathon 2025 Submission**

---

## 🌟 1. Project Vision & The Differentiator

Existing municipal grievance apps act as **"complaint black holes"**: citizens submit reports, receive no visibility, duplicates flood the department, and tickets are unilaterally closed by contractors without proof.

### **Our Central Differentiator:**
> **OTHER PLATFORMS COLLECT COMPLAINTS.**  
> **RoadPulse CLOSES THE RESOLUTION LOOP.**

RoadPulse connects citizens with civic authorities through an intelligent, decentralized verification loop:
1. **Intelligent Intake:** GPS geocoding + Edge AI defect classification + Proximity duplicate clustering (Haversine <120m).
2. **Automated Risk Scoring:** Dynamic 0–100 risk algorithm factoring in defect category, traffic density, school/hospital zone proximity, and weather conditions.
3. **Accountable Resolution Loop:** Contractors must submit timestamped before-and-after photographic evidence. Tickets require citizen consensus before achieving official closed status.
4. **SafeRoute Navigator:** A safety-first road navigation system that routes commuters away from active potholes, flooded underpasses, and unlit corridors.

---

## 💻 2. Technology Stack

- **Frontend:** React.js (v18), Vite, Modern JavaScript
- **Styling & Design System:** Tailwind CSS with Custom Dark Palette (`#0B1120`, `#111827`, `#172033`, `#14B8A6`, `#38BDF8`)
- **Routing:** React Router v6 (SPA with Citizen and Authority portals)
- **Icons:** Lucide React
- **Geospatial & Mapping:** Leaflet and OpenStreetMap with real road tiles (100% free, no paid API keys required)
- **Persistence:** LocalStorage Engine with seed data and reset capabilities

---

## 🚀 3. Quickstart & Running the Application

### Install Dependencies:
```bash
npm install
```

### Start Development Server:
```bash
npm run dev
```
The app will launch at `http://localhost:3000` or the port displayed in terminal.

### Production Build:
```bash
npm run build
```

---

## 🎮 4. Hackathon Live Demo Tour (For Evaluators)

Use the **Demo Role Switcher** in the top navigation bar to switch between perspectives:

### A. Citizen Experience:
1. **Citizen Dashboard (`/`):** KPI cards, active road hazard alerts, civic karma points (Level 3 Road Guardian).
2. **Report an Issue (`/report`):**
   - 7 distinct categories (Pothole, Damaged Road, Streetlight, Waterlogging, Footpath, Crossing, Other).
   - Real-time GPS geocoding with browser permission handling & manual coordinate fallback.
   - Dynamic Risk Score preview as zone modifiers change.
   - **Proximity Duplicate Detection:** Try reporting an issue near *Anna Salai (Mount Road)* to see the duplicate warning modal in action!
3. **AI Road Inspector (`/ai-inspector`):**
   - Click between curated asphalt defect samples or upload your own.
   - Live bounding-box overlay with depth approximation ($\Delta z$) and severity classification.
   - One-click button to pre-fill an official report with the AI findings.
   - *Transparent Disclosure:* Operating in deterministic heuristic demonstration mode for 100% offline hackathon reliability, with an extensible adapter ready for Google Gemini 2.0 Flash Vision.
4. **My Reports (`/my-reports`):** Full citizen audit trail with searchable tickets, timeline tracking, and before/after photo inspection.
5. **Community Verification (`/verification`):**
   - **Tab 1:** Endorse open neighborhood hazards (advances ticket priority).
   - **Tab 2:** Review contractor repair photos to certify completed work.
6. **SafeRoute Navigator (`/saferoute`):**
   - Compare "Standard Shortest Route" (passes through 4 critical hazards, Risk 84/100) vs "RoadPulse SafeRoute" (diverts via well-lit elevated flyover, Risk 14/100, 83% safer).

### B. Authority Command Console:
1. Click the **"Authority"** pill in the top-right role switcher.
2. **Command Dashboard (`/authority`):**
   - Real-time SLA compliance tracking.
   - Departmental workload split (Public Works, Electrical, Stormwater, Traffic Police).
   - Hazard severity distribution analytics.
3. **Triage Console (`/authority/triage`):** Filter tickets by priority or category, dispatch repair crews, and inspect ticket timelines.
4. **Resolution Review (`/authority/resolutions`):** Review before/after repair photos and execute final commissioner sign-off to close the loop permanently.

### C. Public Road Safety Map (`/map`):
- Fullscreen Leaflet map plotting active issues and verified repairs.
- Interactive custom-styled pins with popups containing full ticket details and quick verification buttons.

---

## 🛡️ 5. Scalability & Extensibility

- **Supabase / PostgreSQL:** Schema in `src/services/storage.js` aligns with standard relational tables with PostGIS `GEOMETRY(Point, 4326)` compatibility.
- **Multimodal AI Vision:** `src/services/aiRoadInspector.js` exposes the `analyzeWithGeminiBackend` interface to easily hook into a live cloud endpoint without altering frontend state logic.



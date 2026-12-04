import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  AlertTriangle, 
  Upload, 
  Crosshair, 
  CheckCircle2, 
  X, 
  Info,
  Clock,
  Check
} from 'lucide-react';
import { ISSUE_CATEGORIES, POPULAR_LOCATIONS, DEFAULT_CITY_CENTER } from '../../utils/constants';
import { calculateRiskScore } from '../../services/riskCalculator';
import { findNearbyDuplicates } from '../../services/duplicateDetector';
import { useApp } from '../../context/AppContext';
import DuplicateAlertModal from '../../components/common/DuplicateAlertModal';
import RiskBadge from '../../components/common/RiskBadge';
import RoadImage from '../../components/common/RoadImage';
import { getLocalAssetForCategory } from '../../services/storage';

export default function ReportIssue() {
  const navigate = useNavigate();
  const { createReport, reports, aiDraft, setAiDraft, verifyIssue } = useApp();

  const [categoryId, setCategoryId] = useState('pothole');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [locationName, setLocationName] = useState('');
  const [lat, setLat] = useState(DEFAULT_CITY_CENTER.lat);
  const [lng, setLng] = useState(DEFAULT_CITY_CENTER.lng);
  const [zoneType, setZoneType] = useState('high_traffic');
  const [isSchoolOrHospitalZone, setIsSchoolOrHospitalZone] = useState(false);
  const [isMonsoonOrNight, setIsMonsoonOrNight] = useState(false);

  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState(null);

  const [duplicateCandidates, setDuplicateCandidates] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // If redirected from AI Inspector, load the draft prefill
  useEffect(() => {
    if (aiDraft) {
      if (aiDraft.categoryId) setCategoryId(aiDraft.categoryId);
      if (aiDraft.imageUrl) setImagePreview(aiDraft.imageUrl);
      if (aiDraft.explanation) {
        setDescription(`Edge AI Scan: ${aiDraft.explanation} (Est. Footprint: ${aiDraft.defectDimensions?.spread || 'N/A'}, Depth: ${aiDraft.defectDimensions?.depthEstimate || 'N/A'})`);
      }
      if (aiDraft.categoryName) {
        setTitle(`${aiDraft.categoryName} detected via AI Surface Scanner`);
      }
      setAiDraft(null);
    }
  }, [aiDraft]);

  // Dynamic preview of risk score based on form factors
  const riskPreview = calculateRiskScore({
    categoryId,
    zoneType,
    isSchoolOrHospitalZone,
    isMonsoonOrNight,
    communityConfirmations: 1
  });

  const selectedCategoryObj = ISSUE_CATEGORIES.find(c => c.id === categoryId);

  // Geolocation handler
  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported by your browser.');
      return;
    }

    setGeoLoading(true);
    setGeoError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLat(parseFloat(position.coords.latitude.toFixed(6)));
        setLng(parseFloat(position.coords.longitude.toFixed(6)));
        if (!locationName) {
          setLocationName(`Chennai GPS: ${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`);
        }
        setGeoLoading(false);
      },
      (err) => {
        console.warn('Geolocation failed or denied, using urban fallback:', err);
        setGeoError('GPS permission was denied or unavailable. Fallback to preset urban sector.');
        setLat(DEFAULT_CITY_CENTER.lat);
        setLng(DEFAULT_CITY_CENTER.lng);
        setGeoLoading(false);
      },
      { timeout: 8000, enableHighAccuracy: true }
    );
  };

  // Image upload handling
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectPresetLocation = (preset) => {
    setLocationName(preset.name);
    setLat(preset.lat);
    setLng(preset.lng);
    if (preset.zone?.includes('School')) setIsSchoolOrHospitalZone(true);
    else setIsSchoolOrHospitalZone(false);
  };

  // Check for duplicates before finalizing submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!description.trim()) {
      alert('Please enter a description for the road defect.');
      return;
    }

    // Run duplicate detection within 120m
    const duplicates = findNearbyDuplicates(
      { lat, lng, categoryId },
      reports,
      120
    );

    if (duplicates.length > 0) {
      setDuplicateCandidates(duplicates);
      return;
    }

    executeCreateReport();
  };

  const executeCreateReport = () => {
    setIsSubmitting(true);

    const reportData = {
      categoryId,
      categoryName: selectedCategoryObj?.name || 'Road Hazard',
      title: title || `${selectedCategoryObj?.name || 'Road Hazard'} at ${locationName || 'Urban Corridor'}`,
      description,
      locationName: locationName || `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
      lat,
      lng,
      zoneType,
      isSchoolOrHospitalZone,
      isMonsoonOrNight,
      imageUrl: imagePreview || getLocalAssetForCategory(categoryId),
      assignedDepartment: selectedCategoryObj?.department || 'Public Works Department (Roads)'
    };

    createReport(reportData);
    setIsSubmitting(false);
    navigate('/my-reports');
  };

  const handleConfirmExisting = (existingReportId) => {
    verifyIssue(existingReportId);
    setDuplicateCandidates([]);
    navigate('/my-reports');
  };

  return (
    <div className="w-full space-y-8 animate-fade-in pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#DCE4E1]">
        <div className="space-y-2 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#047857] uppercase tracking-wider">
            <span className="w-2.5 h-2.5 rounded-full bg-[#059669] animate-pulse" />
            <span>Civic Reporting & Municipal Triage Intake</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight leading-tight">
            Report a Road Hazard
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            Submit confirmed road defects for municipal triage, priority risk scoring, and verified contractor dispatch.
          </p>
        </div>

        <div className="hidden lg:flex items-center gap-3 text-sm text-[#475569] bg-white px-4 py-2.5 rounded-xl border border-[#DCE4E1] shadow-subtle shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-[#059669] animate-pulse" />
          <span>Greater Chennai Corporation · Live Mesh Intake</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (8 cols): Main Reporting Form */}
        <div className="lg:col-span-8 space-y-8">
          {/* Section 1: Defect Category */}
          <div className="bg-white border border-[#DCE4E1] rounded-2xl p-6 sm:p-7 space-y-5 shadow-subtle">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                  1. Issue Category <span className="text-[#DC2626]">*</span>
                </h2>
                <p className="text-sm text-[#475569] mt-0.5">Select the primary structural or environmental defect</p>
              </div>
              <span className="text-xs font-mono font-medium text-[#475569] bg-[#F1F5F4] px-3 py-1 rounded-full border border-[#DCE4E1]">
                {ISSUE_CATEGORIES.length} Categories
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {ISSUE_CATEGORIES.map((cat) => {
                const isSelected = categoryId === cat.id;
                const assetSrc = cat.image || getLocalAssetForCategory(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategoryId(cat.id)}
                    className={`p-3.5 sm:p-4 rounded-2xl border text-left transition-all flex flex-col group ${
                      isSelected
                        ? 'border-[#047857] bg-[#ECFDF5] text-[#065F46] ring-2 ring-[#047857]/30 shadow-md'
                        : 'border-[#DCE4E1] bg-[#F8FAFC] hover:border-slate-300 text-[#475569] hover:bg-white'
                    }`}
                  >
                    {/* Visual defect image preview */}
                    <div className="relative w-full h-32 sm:h-36 rounded-xl overflow-hidden bg-[#F1F5F4] border border-[#DCE4E1] mb-3.5 group-hover:border-[#047857]/40 transition-colors">
                      <img
                        src={assetSrc}
                        alt={cat.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = '/assets/uncovered-manhole.jpg';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent pointer-events-none" />

                      {/* SLA Badge */}
                      <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-md border border-[#DCE4E1] text-xs font-mono font-medium text-[#0F172A] shadow-xs flex items-center gap-1.5">
                        <Clock className="w-3 h-3 text-[#047857]" />
                        <span>{cat.defaultSLA}</span>
                      </div>

                      {/* Category Tag */}
                      <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-md border border-[#DCE4E1] text-[11px] font-semibold text-[#0F172A] shadow-xs flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0 shadow-xs"
                          style={{ backgroundColor: cat.color }}
                        />
                        <span>
                          {cat.id === 'pothole'
                            ? 'Cavity'
                            : cat.id === 'waterlogging'
                            ? 'Flooding'
                            : cat.id === 'broken_streetlight'
                            ? 'Lighting'
                            : cat.id === 'damaged_road'
                            ? 'Surface'
                            : cat.id === 'damaged_footpath'
                            ? 'Footpath'
                            : cat.id === 'unsafe_crossing'
                            ? 'Crossing'
                            : 'Hazard'}
                        </span>
                      </div>

                      {/* Selected Indicator Pill */}
                      {isSelected && (
                        <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[#047857] text-white text-xs font-bold shadow-md ring-2 ring-emerald-200 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                          <span>Selected</span>
                        </div>
                      )}
                    </div>

                    {/* Defect details */}
                    <div className="space-y-1 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="text-base sm:text-[17px] font-bold text-[#0F172A] leading-snug group-hover:text-[#047857] transition-colors">
                          {cat.name}
                        </div>
                        <span className="text-xs text-[#047857] font-semibold block mt-0.5 truncate">
                          {cat.department}
                        </span>
                      </div>
                      <p className="text-xs text-[#475569] mt-2 line-clamp-2 leading-relaxed">
                        {cat.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {selectedCategoryObj && (
              <div className="text-sm text-[#475569] bg-[#F1F5F4] p-4 rounded-xl border border-[#DCE4E1] leading-relaxed flex items-start gap-3">
                <Info className="w-5 h-5 text-[#047857] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#0F172A] font-bold">{selectedCategoryObj.name}:</strong>{' '}
                  {selectedCategoryObj.description} · Dispatches to:{' '}
                  <span className="text-[#047857] font-semibold">{selectedCategoryObj.department}</span>
                </div>
              </div>
            )}
          </div>

          {/* Section 2: Location & GPS */}
          <div className="bg-white border border-[#DCE4E1] rounded-2xl p-6 sm:p-7 space-y-5 shadow-subtle">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                  2. Hazard Location & Coordinates <span className="text-[#DC2626]">*</span>
                </h2>
                <p className="text-sm text-[#475569] mt-0.5">Specify corridor address or auto-detect via device GPS</p>
              </div>
              <button
                type="button"
                onClick={handleGetLocation}
                disabled={geoLoading}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#047857] text-sm font-semibold border border-emerald-200 transition-colors shadow-sm"
              >
                <Crosshair className={`w-4 h-4 ${geoLoading ? 'animate-spin' : ''}`} />
                <span>{geoLoading ? 'Acquiring High-Accuracy GPS...' : 'Auto-Detect Current GPS'}</span>
              </button>
            </div>

            {geoError && (
              <div className="p-4 rounded-xl bg-[#FFFBEB] border border-[#FEF3C7] text-sm text-[#B45309] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{geoError}</span>
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                Street / Landmark Identification
              </label>
              <input
                type="text"
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                placeholder="e.g. Mount Road, Near Thousand Lights Signal, Anna Salai, Chennai"
                className="w-full bg-[#F8FAFC] border border-[#DCE4E1] rounded-xl px-4 py-3.5 text-base text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#047857] focus:bg-white transition-colors"
                required
              />
            </div>

            {/* Quick Preset Buttons */}
            <div className="space-y-2 pt-1">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#475569] block">
                Quick Chennai Hub Presets:
              </span>
              <div className="flex flex-wrap gap-2">
                {POPULAR_LOCATIONS.map((loc) => (
                  <button
                    key={loc.name}
                    type="button"
                    onClick={() => handleSelectPresetLocation(loc)}
                    className="text-xs sm:text-sm px-3.5 py-1.5 rounded-lg bg-[#F1F5F4] hover:bg-[#E2E8F0] text-[#0F172A] border border-[#CBD5E1] transition-colors"
                  >
                    {loc.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-[#475569] uppercase tracking-wider mb-1.5">
                  Latitude
                </label>
                <input
                  type="number"
                  step="0.000001"
                  value={lat}
                  onChange={(e) => setLat(parseFloat(e.target.value) || 0)}
                  className="w-full bg-[#F8FAFC] border border-[#DCE4E1] rounded-xl px-4 py-3 text-sm font-mono text-[#0F172A] focus:outline-none focus:border-[#047857] focus:bg-white"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#475569] uppercase tracking-wider mb-1.5">
                  Longitude
                </label>
                <input
                  type="number"
                  step="0.000001"
                  value={lng}
                  onChange={(e) => setLng(parseFloat(e.target.value) || 0)}
                  className="w-full bg-[#F8FAFC] border border-[#DCE4E1] rounded-xl px-4 py-3 text-sm font-mono text-[#0F172A] focus:outline-none focus:border-[#047857] focus:bg-white"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section 3: Title & Description */}
          <div className="bg-white border border-[#DCE4E1] rounded-2xl p-6 sm:p-7 space-y-5 shadow-subtle">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                3. Incident Details & Field Conditions <span className="text-[#DC2626]">*</span>
              </h2>
              <p className="text-sm text-[#475569] mt-0.5">Provide clear details to help municipal road crews prepare repair equipment</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                Incident Headline
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Deep asphalt crater causing vehicular wheel alignment damage"
                className="w-full bg-[#F8FAFC] border border-[#DCE4E1] rounded-xl px-4 py-3.5 text-base text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#047857] focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                Field Description & Road Condition
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe cavity size, approximate depth, proximity to lanes, and risk to two-wheelers."
                rows={4}
                className="w-full bg-[#F8FAFC] border border-[#DCE4E1] rounded-xl px-4 py-3.5 text-base text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#047857] focus:bg-white transition-colors leading-relaxed"
                required
              />
            </div>
          </div>

          {/* Section 4: Risk Factors */}
          <div className="bg-white border border-[#DCE4E1] rounded-2xl p-6 sm:p-7 space-y-5 shadow-subtle">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                  4. Environmental & Priority Risk Modifiers
                </h2>
                <p className="text-sm text-[#475569] mt-0.5">Adjust traffic and safety context for municipal dispatch weighting</p>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <span className="text-xs text-[#475569]">Computed Level:</span>
                <RiskBadge score={riskPreview.score} level={riskPreview.level} size="sm" />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                  Corridor Traffic Density
                </label>
                <select
                  value={zoneType}
                  onChange={(e) => setZoneType(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-[#DCE4E1] rounded-xl px-4 py-3.5 text-sm sm:text-base text-[#0F172A] focus:outline-none focus:border-[#047857] focus:bg-white"
                >
                  <option value="residential">Residential Road (Standard Priority)</option>
                  <option value="high_traffic">High-Density Urban Main Road (+15 Priority Score)</option>
                  <option value="transit">Transit / Bus / Metro Corridor (+20 Priority Score)</option>
                  <option value="arterial_highway">Arterial Highway / Expressway (+25 Priority Score)</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <label className="p-4 rounded-xl border border-[#DCE4E1] bg-[#F8FAFC] hover:border-slate-300 flex items-start gap-3.5 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    id="schoolZone"
                    checked={isSchoolOrHospitalZone}
                    onChange={(e) => setIsSchoolOrHospitalZone(e.target.checked)}
                    className="w-5 h-5 rounded text-[#047857] focus:ring-[#047857] bg-white border-[#DCE4E1] mt-0.5 shrink-0"
                  />
                  <div>
                    <span className="text-base font-semibold text-[#0F172A] block">
                      School or Hospital Zone
                    </span>
                    <span className="text-xs text-[#475569] block mt-0.5">
                      Adds +12 risk weight for vulnerable pedestrian transit.
                    </span>
                  </div>
                </label>

                <label className="p-4 rounded-xl border border-[#DCE4E1] bg-[#F8FAFC] hover:border-slate-300 flex items-start gap-3.5 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    id="monsoonZone"
                    checked={isMonsoonOrNight}
                    onChange={(e) => setIsMonsoonOrNight(e.target.checked)}
                    className="w-5 h-5 rounded text-[#047857] focus:ring-[#047857] bg-white border-[#DCE4E1] mt-0.5 shrink-0"
                  />
                  <div>
                    <span className="text-base font-semibold text-[#0F172A] block">
                      Water Stagnation / Dark Section
                    </span>
                    <span className="text-xs text-[#475569] block mt-0.5">
                      Adds +10 risk weight for night / poor-visibility hazards.
                    </span>
                  </div>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (4 cols): Live Intelligence, Photo Proof, & Submission */}
        <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-20">
          {/* Live Risk Scoring Card */}
          <div className="bg-white border border-[#DCE4E1] rounded-2xl p-6 sm:p-7 space-y-5 shadow-subtle">
            <div className="flex items-center justify-between border-b border-[#DCE4E1] pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                Municipal Risk Index
              </span>
              <RiskBadge score={riskPreview.score} level={riskPreview.level} size="sm" />
            </div>

            <div className="text-center py-2 space-y-2">
              <div className="text-6xl font-black font-mono tracking-tight text-[#0F172A]">
                {riskPreview.score}
                <span className="text-xl font-normal text-slate-400">/100</span>
              </div>
              <div className="text-sm font-semibold uppercase tracking-wider text-[#475569]">
                Estimated Priority:{' '}
                <span
                  className={
                    riskPreview.level === 'Critical'
                      ? 'text-[#B91C1C]'
                      : riskPreview.level === 'High'
                      ? 'text-[#C2410C]'
                      : riskPreview.level === 'Medium'
                      ? 'text-[#B45309]'
                      : 'text-[#047857]'
                  }
                >
                  {riskPreview.level}
                </span>
              </div>
            </div>

            {/* Score Progress Bar */}
            <div className="w-full bg-[#E2E8F0] h-3 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  riskPreview.level === 'Critical'
                    ? 'bg-[#DC2626]'
                    : riskPreview.level === 'High'
                    ? 'bg-[#EA580C]'
                    : riskPreview.level === 'Medium'
                    ? 'bg-[#D97706]'
                    : 'bg-[#047857]'
                }`}
                style={{ width: `${Math.min(riskPreview.score, 100)}%` }}
              />
            </div>

            <div className="space-y-3 pt-2 text-xs text-[#475569] divide-y divide-[#DCE4E1]">
              <div className="flex items-center justify-between pt-2">
                <span>Target Resolution SLA:</span>
                <span className="text-[#0F172A] font-mono font-semibold">
                  {selectedCategoryObj?.defaultSLA || '48 Hours'}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2">
                <span>Assigned Dept:</span>
                <span className="text-[#047857] font-semibold truncate max-w-[180px]">
                  {selectedCategoryObj?.department || 'PWD Roads'}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2">
                <span>Initial Confirmations:</span>
                <span className="text-[#047857] font-mono font-bold">1 (Citizen Reporter)</span>
              </div>
            </div>
          </div>

          {/* Section 5: Photo Upload Card */}
          <div className="bg-white border border-[#DCE4E1] rounded-2xl p-6 sm:p-7 space-y-4 shadow-subtle">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0F172A]">
                5. Field Photograph Evidence
              </h3>
              <span className="text-xs text-[#047857] font-mono font-semibold">
                {imagePreview ? 'Custom Upload' : 'Municipal Graphic'}
              </span>
            </div>

            {imagePreview ? (
              <div className="space-y-3">
                <div className="relative rounded-xl overflow-hidden border border-[#DCE4E1] bg-slate-950 aspect-video">
                  <RoadImage
                    src={imagePreview}
                    alt="Hazard Preview"
                    categoryId={categoryId}
                    aspectRatio="aspect-video"
                    containerClassName="w-full h-full"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setImagePreview(null);
                      setImageFile(null);
                    }}
                    className="absolute top-2.5 right-2.5 z-10 p-2 rounded-lg bg-black/80 hover:bg-black text-white transition-colors"
                    title="Remove custom photo"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="absolute bottom-2.5 left-2.5 z-10 px-2.5 py-1 rounded bg-black/75 backdrop-blur-sm text-xs text-emerald-400 font-mono flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Custom On-Site Photo Attached</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-[#475569]">
                  <span>Custom evidence ready for AI Surface Scanner.</span>
                  <label className="text-[#047857] hover:text-[#065F46] font-semibold cursor-pointer">
                    <span>Change Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="relative rounded-xl overflow-hidden border border-[#DCE4E1] bg-slate-950 aspect-video group">
                  <RoadImage
                    src={getLocalAssetForCategory(categoryId)}
                    alt={`${selectedCategoryObj?.name || 'Hazard'} Specimen`}
                    categoryId={categoryId}
                    aspectRatio="aspect-video"
                    containerClassName="w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none" />
                  <div className="absolute top-2.5 left-2.5 z-10 px-2.5 py-1 rounded-md bg-slate-900/90 backdrop-blur-md border border-slate-700/80 text-[11px] font-semibold text-slate-200 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>Standard Reference Graphic</span>
                  </div>
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 z-10 flex items-center justify-between">
                    <span className="text-xs text-slate-200 font-medium truncate drop-shadow">
                      {selectedCategoryObj?.name} Specimen
                    </span>
                    <span className="text-[11px] text-slate-300 font-mono bg-black/70 px-2 py-0.5 rounded">
                      Auto-attached
                    </span>
                  </div>
                </div>

                <label className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#F1F5F4] hover:bg-[#E2E8F0] text-[#0F172A] font-semibold text-xs sm:text-sm border border-[#CBD5E1] cursor-pointer transition-all shadow-sm">
                  <Upload className="w-4 h-4 text-[#047857]" />
                  <span>Upload Live On-Site Photo (Optional)</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
                <p className="text-[11px] text-[#475569] leading-relaxed text-center">
                  If you don't have a live photo, the official municipal reference visual above will be used.
                </p>
              </div>
            )}
          </div>

          {/* Civic Karma Callout */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 text-xs text-[#065F46] space-y-1">
            <div className="font-bold text-[#065F46] flex items-center gap-1.5 text-sm">
              <span className="text-[#059669]">⚡</span> Civic Reward System
            </div>
            <p className="leading-relaxed">
              Verified reports earn <strong className="text-[#047857] font-bold">+50 Civic Karma Points</strong> upon contractor resolution and community verification.
            </p>
          </div>

          {/* Big Prominent Submit Button: Deep Emerald Green */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 px-6 rounded-2xl bg-[#047857] hover:bg-[#065F46] text-white font-bold text-base sm:text-lg transition-all shadow-sm disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
          >
            <AlertTriangle className="w-5 h-5" />
            <span>{isSubmitting ? 'Registering Report...' : 'Submit Incident Report'}</span>
          </button>
        </div>
      </form>

      {/* Duplicate Alert Modal */}
      {duplicateCandidates.length > 0 && (
        <DuplicateAlertModal
          duplicates={duplicateCandidates}
          onConfirmExisting={handleConfirmExisting}
          onProceedAnyway={() => {
            setDuplicateCandidates([]);
            executeCreateReport();
          }}
          onCancel={() => setDuplicateCandidates([])}
        />
      )}
    </div>
  );
}

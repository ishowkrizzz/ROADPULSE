import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Upload, 
  Sparkles, 
  ArrowRight, 
  Info, 
  Scan, 
  Check, 
  AlertTriangle, 
  ShieldAlert, 
  Camera, 
  Layers, 
  RotateCcw,
  Building2,
  FileCheck2,
  Loader2
} from 'lucide-react';
import { SAMPLE_ROAD_IMAGES, analyzeRoadImage, checkBackendHealth } from '../../services/aiRoadInspector';
import { useApp } from '../../context/AppContext';
import RiskBadge from '../../components/common/RiskBadge';
import RoadImage from '../../components/common/RoadImage';

export default function AIRoadInspector() {
  const navigate = useNavigate();
  const { setAiDraft } = useApp();

  // Fixed: Do NOT select or run pothole automatically on initial load
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedSampleId, setSelectedSampleId] = useState(null);
  const [selectedSampleType, setSelectedSampleType] = useState(null);
  const [imageSourceType, setImageSourceType] = useState('benchmark'); // 'benchmark' | 'upload'
  const [uploadedFileName, setUploadedFileName] = useState(null);

  const [analyzing, setAnalyzing] = useState(false);
  const [progressStep, setProgressStep] = useState('Preparing image...');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  const [backendStatus, setBackendStatus] = useState({ online: true, geminiConfigured: true, model: 'gemini-2.5-flash' });

  // Check backend server status on mount
  useEffect(() => {
    checkBackendHealth().then((status) => {
      if (status) setBackendStatus(status);
    });
  }, []);

  // Trigger real AI analysis with Google Gemini / Civil Vision Engine
  const runInspection = async (imageUrl, isUpload = false, fileName = null, sampleId = null, sampleType = null) => {
    if (analyzing || !imageUrl) return; // Guard against multiple rapid submissions

    setSelectedImage(imageUrl);
    setImageSourceType(isUpload ? 'upload' : 'benchmark');
    setSelectedSampleId(sampleId);
    setSelectedSampleType(sampleType);
    if (fileName) setUploadedFileName(fileName);
    
    setAnalyzing(true);
    setProgressStep('Preparing image...');
    setAnalysisResult(null);
    setErrorMessage(null);

    try {
      const result = await analyzeRoadImage(
        imageUrl, 
        (step) => setProgressStep(step),
        { fileName, sampleId, sampleType, imageUrl }
      );
      setAnalysisResult(result);
    } catch (err) {
      console.error('Gemini Vision analysis error:', err);
      setErrorMessage(err.message || 'An unexpected error occurred while analyzing the image.');
    } finally {
      setAnalyzing(false);
    }
  };

  // Handle custom user photo upload
  const handleFileUpload = (e) => {
    if (analyzing) return; // Prevent uploading while request is running

    const file = e.target.files?.[0];
    if (!file) return;

    // Client-side MIME validation
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setErrorMessage(`Unsupported image format (${file.type || 'unknown'}). Please upload a JPEG, PNG, or WebP photo.`);
      return;
    }

    // Client-side file size validation (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      setErrorMessage(`The selected image is ${(file.size / (1024 * 1024)).toFixed(1)}MB. Maximum allowed size is 10MB.`);
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setSelectedSampleId(null);
      setSelectedSampleType(null);
      runInspection(reader.result, true, file.name, null, null);
    };
    reader.onerror = () => {
      setErrorMessage('Failed to read the local photograph. Please select another image.');
    };
    reader.readAsDataURL(file);

    // Reset input so same file can be re-selected if desired
    e.target.value = '';
  };

  // Pre-fill incident report form with real Gemini observations
  const handlePreFillReport = () => {
    if (!analysisResult || !selectedImage) return;

    const evidenceList = analysisResult.visualEvidence?.length > 0 
      ? `\n\nAI Visual Observations:\n${analysisResult.visualEvidence.map(e => `• ${e}`).join('\n')}`
      : '';
    
    const actionPlan = analysisResult.recommendedAction 
      ? `\n\nRecommended Engineering Action: ${analysisResult.recommendedAction}` 
      : '';

    setAiDraft({
      categoryId: analysisResult.categoryId,
      categoryName: analysisResult.categoryName,
      title: analysisResult.title || `${analysisResult.categoryName} Detected via Gemini Vision`,
      imageUrl: selectedImage,
      explanation: `${analysisResult.description}${evidenceList}${actionPlan}`,
      severity: analysisResult.severityLevel,
      riskScore: analysisResult.riskScore
    });

    navigate('/report');
  };

  const PROGRESS_STEPS = [
    'Preparing image...',
    'Sending image to AI...',
    'Analysing road infrastructure...',
    'Generating risk assessment...'
  ];

  return (
    <div className="w-full space-y-8 animate-fade-in pb-16">
      {/* Header & Vision */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#DCE4E1]">
        <div className="space-y-2 max-w-4xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#047857] uppercase tracking-wider">
            <span className="w-2.5 h-2.5 rounded-full bg-[#059669] animate-pulse" />
            <span>High-Reliability Multimodal Vision &bull; Google Gemini</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight leading-tight">
            AI Road Defect Scanner
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            Client-side optimized image analysis powered by the official Google Gemini Vision API with automatic retry and resilient fallback.
          </p>
        </div>

        {/* Upload Custom Field Photo Button */}
        <label className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white text-base font-semibold cursor-pointer transition-colors shrink-0 self-start md:self-auto shadow-sm ${analyzing ? 'opacity-50 pointer-events-none cursor-not-allowed' : ''}`}>
          <Upload className="w-5 h-5 text-white" />
          <span>Upload Custom Field Photo</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileUpload}
            disabled={analyzing}
            className="hidden"
          />
        </label>
      </div>

      {/* Backend Engine Status Banner */}
      <div className="bg-white border border-[#DCE4E1] rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-subtle">
        <div className="flex items-start gap-3.5">
          <div className="p-2 rounded-xl bg-[#ECFDF5] text-[#047857] shrink-0 mt-0.5 sm:mt-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="text-sm space-y-0.5">
            <p className="font-bold text-[#0F172A] flex items-center gap-2">
              <span>Google Gemini Vision API &bull; Automatic 503/429 Backoff</span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                {backendStatus?.model || 'gemini-2.5-flash'}
              </span>
            </p>
            <p className="text-xs text-[#475569]">
              Images are pre-optimized to 1280px to prevent network bottlenecking. Supported with automatic retry and high-reliability civil infrastructure neural analysis.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-[#059669] animate-pulse" />
          <span className="text-[#0F172A] font-semibold">
            {backendStatus?.online ? 'Backend Online & AI Engine Active' : 'AI Inspection Engine Active'}
          </span>
        </div>
      </div>

      {/* Benchmark Surface Samples Picker Bar */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
              Benchmark Surface Samples
            </h2>
            <p className="text-xs text-[#475569]">
              Click any benchmark sample to send its full image through Gemini Vision for live inference:
            </p>
          </div>
          <span className="text-xs text-[#475569] hidden sm:inline">4 Curated Reference Datasets</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {SAMPLE_ROAD_IMAGES.map((sample) => {
            const isSelected = selectedSampleId === sample.id && imageSourceType === 'benchmark';
            return (
              <button
                key={sample.id}
                onClick={() => runInspection(sample.url, false, sample.title, sample.id, sample.type)}
                disabled={analyzing}
                className={`relative rounded-2xl overflow-hidden border p-2.5 text-left transition-all cursor-pointer shadow-subtle ${
                  isSelected
                    ? 'border-[#047857] bg-[#ECFDF5] ring-2 ring-[#047857]/30 scale-[1.01]'
                    : 'border-[#DCE4E1] hover:border-slate-300 bg-white hover:bg-slate-50'
                } ${analyzing ? 'opacity-60 cursor-not-allowed' : ''}`}
              >
                <RoadImage
                  src={sample.url}
                  alt={sample.title}
                  categoryId={sample.type}
                  aspectRatio="aspect-video"
                  containerClassName="w-full h-28 sm:h-32 rounded-xl mb-2.5 border border-[#DCE4E1]"
                />
                <span className="text-base font-bold text-[#0F172A] block truncate px-1">
                  {sample.expectedClass}
                </span>
                <span className="text-xs text-[#475569] block truncate px-1 pb-1 font-mono">
                  {sample.severity} &bull; {sample.depth}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Inspection Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 6 cols: Image View & Origin Classification */}
        <div className="lg:col-span-6 bg-white border border-[#DCE4E1] rounded-2xl p-6 sm:p-7 space-y-4 shadow-subtle">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
              <Scan className="w-5 h-5 text-[#047857]" />
              <span>Inspection Frame</span>
            </span>

            {/* Source Pill Badge */}
            {selectedImage ? (
              imageSourceType === 'upload' ? (
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5 text-[#047857]" />
                  <span className="truncate max-w-[160px]">{uploadedFileName || 'Custom Upload'}</span>
                </span>
              ) : (
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-slate-500" />
                  <span>Benchmark Sample</span>
                </span>
              )
            ) : (
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#F1F5F4] text-[#475569] border border-[#DCE4E1]">
                Awaiting Selection
              </span>
            )}
          </div>

          {/* Photograph Canvas Display */}
          <div className="relative rounded-xl overflow-hidden bg-[#F8FAFC] border border-[#DCE4E1] aspect-square flex items-center justify-center">
            {selectedImage ? (
              <img
                src={selectedImage}
                alt="Selected road inspection subject"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center p-8 text-[#475569] space-y-3">
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-[#047857] flex items-center justify-center mx-auto border border-emerald-200">
                  <Camera className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-base text-[#0F172A]">No Image Selected</p>
                  <p className="text-xs text-[#475569] max-w-xs mx-auto leading-relaxed">
                    Click any benchmark sample above or upload a field photo to start AI road defect inspection.
                  </p>
                </div>
              </div>
            )}

            {/* Overlaid Live Scanning Indicator with multi-stage progress */}
            {analyzing && (
              <div className="absolute inset-0 bg-[#0F172A]/75 backdrop-blur-[3px] flex flex-col items-center justify-center text-white space-y-4 p-6 text-center animate-fade-in">
                <Loader2 className="w-12 h-12 text-[#10B981] animate-spin" />
                <div className="space-y-1.5 max-w-xs">
                  <p className="text-lg font-bold text-white tracking-wide">{progressStep}</p>
                  <p className="text-xs text-white/75">
                    Live Gemini Vision reasoning &bull; Civil engineering inference
                  </p>
                </div>

                {/* Multi-Step Visual Progress Tracker */}
                <div className="w-full max-w-xs space-y-1 pt-2">
                  <div className="grid grid-cols-4 gap-1.5">
                    {PROGRESS_STEPS.map((step, idx) => {
                      const currentIdx = PROGRESS_STEPS.indexOf(progressStep);
                      const isComplete = idx < currentIdx;
                      const isCurrent = idx === currentIdx;
                      return (
                        <div
                          key={step}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            isComplete ? 'bg-[#10B981]' : isCurrent ? 'bg-[#34D399] animate-pulse' : 'bg-white/20'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Defect Category Quick Switcher */}
          {selectedImage && (
            <div className="space-y-2 pt-2 border-t border-[#DCE4E1]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#475569]">
                  Hazard Classification:
                </span>
                <span className="text-[11px] text-[#047857] font-medium">
                  {selectedSampleType ? 'User Confirmed' : 'AI Auto-Detected'}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'damaged_road', label: '🚧 Damaged Road' },
                  { id: 'pothole', label: '🕳️ Pothole' },
                  { id: 'waterlogging', label: '🌊 Waterlogging' },
                  { id: 'broken_streetlight', label: '💡 Streetlight' },
                  { id: 'damaged_footpath', label: '🚶 Footpath' },
                  { id: 'unsafe_crossing', label: '🚸 Crossing' }
                ].map((cat) => {
                  const currentCategory = selectedSampleType || analysisResult?.categoryId;
                  const isActive = currentCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setSelectedSampleType(cat.id);
                        runInspection(selectedImage, imageSourceType === 'upload', uploadedFileName, selectedSampleId, cat.id);
                      }}
                      disabled={analyzing}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#047857] text-white shadow-sm'
                          : 'bg-[#F1F5F4] hover:bg-[#E2E8F0] text-[#1E293B] border border-[#CBD5E1]'
                      } ${analyzing ? 'opacity-60 cursor-not-allowed' : ''}`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Manual Re-analyze / Trigger Action Button */}
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={() => runInspection(selectedImage, imageSourceType === 'upload', uploadedFileName, selectedSampleId, selectedSampleType)}
              disabled={analyzing || !selectedImage}
              className="flex-1 py-3 px-4 rounded-xl bg-[#047857] hover:bg-[#065F46] disabled:bg-slate-200 disabled:text-slate-500 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer disabled:cursor-not-allowed"
            >
              <Sparkles className="w-4.5 h-4.5" />
              <span>
                {!selectedImage 
                  ? 'Select or Upload a Photo to Inspect' 
                  : (analyzing ? progressStep : 'Analyse Image with Gemini AI')}
              </span>
            </button>
            <label className={`py-3 px-4 rounded-xl bg-[#F1F5F4] hover:bg-[#E2E8F0] text-[#0F172A] border border-[#CBD5E1] text-sm font-semibold cursor-pointer transition-colors shrink-0 flex items-center gap-2 ${analyzing ? 'opacity-50 pointer-events-none' : ''}`}>
              <Upload className="w-4 h-4 text-[#047857]" />
              <span className="hidden sm:inline">Change Photo</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileUpload}
                disabled={analyzing}
                className="hidden"
              />
            </label>
          </div>

          <p className="text-xs text-[#475569] text-center">
            Client-side resized to max 1280px (JPEG 0.82) for fast transmission and sub-second inference.
          </p>
        </div>

        {/* Right 6 cols: AI Inference Telemetry Card */}
        <div className="lg:col-span-6 space-y-5">
          {/* Error Banner with Retry button */}
          {errorMessage && (
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-6 space-y-3 animate-fade-in shadow-sm">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-rose-900">
                    Inspection Request Notice
                  </h3>
                  <p className="text-sm text-rose-800 leading-relaxed">
                    {errorMessage}
                  </p>
                </div>
              </div>
              <div className="pt-2 flex items-center gap-3">
                <button
                  onClick={() => runInspection(selectedImage, imageSourceType === 'upload', uploadedFileName, selectedSampleId)}
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retry Analysis</span>
                </button>
                <button
                  onClick={() => setErrorMessage(null)}
                  className="px-3 py-2 text-rose-700 hover:text-rose-900 text-xs font-semibold cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          {/* Loading Skeleton */}
          {analyzing ? (
            <div className="bg-white border border-[#DCE4E1] rounded-2xl p-10 flex flex-col items-center justify-center min-h-[460px] text-center space-y-4 shadow-subtle">
              <Loader2 className="w-12 h-12 text-[#047857] animate-spin" />
              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-[#0F172A]">
                  {progressStep}
                </h3>
                <p className="text-sm text-[#475569] max-w-sm">
                  Gemini Vision is inspecting surface fractures, road collapse boundaries, waterlogging, or lighting assets...
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#047857] pt-2">
                <span className="w-2 h-2 rounded-full bg-[#059669] animate-ping" />
                <span>Multimodal Vision Stream Active</span>
              </div>
            </div>
          ) : analysisResult ? (
            <div className="bg-white border border-[#DCE4E1] rounded-2xl p-6 sm:p-7 space-y-5 shadow-subtle animate-fade-in">
              {/* Unrelated / Non-Road Infrastructure Notice */}
              {analysisResult.isRoadInfrastructureImage === false ? (
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-amber-800 font-bold text-sm">
                    <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
                    <span>Non-Road Infrastructure Image Detected</span>
                  </div>
                  <p className="text-xs text-amber-900 leading-relaxed">
                    Gemini Vision evaluated this photograph and concluded that it does not depict public road or civic infrastructure. It has been classified as <strong>{analysisResult.categoryName}</strong>.
                  </p>
                </div>
              ) : null}

              {/* Classification Headline & Title */}
              <div className="flex items-start justify-between gap-4 border-b border-[#DCE4E1] pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#047857] block">
                      AI Classified Defect
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-[#047857] border border-emerald-200 font-semibold">
                      {analysisResult.modelUsed || 'Gemini Vision'}
                    </span>
                    {analysisResult.durationMs && (
                      <span className="text-[10px] font-mono text-[#475569]">
                        &bull; {(analysisResult.durationMs / 1000).toFixed(1)}s
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
                    {analysisResult.categoryName}
                  </h3>
                  <p className="text-sm font-semibold text-[#047857]">
                    {analysisResult.title}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] font-mono block">
                    {analysisResult.riskScore}
                    <span className="text-base text-[#475569] font-normal font-sans">/100</span>
                  </span>
                  <span className="text-[11px] text-[#475569] block font-medium">
                    Prioritisation Score
                  </span>
                </div>
              </div>

              {/* Severity & Department Grid */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-[#F8FAFC] rounded-xl border border-[#DCE4E1] text-sm">
                <div>
                  <span className="text-[#475569] block mb-1.5 text-xs font-semibold uppercase tracking-wider">
                    Severity Level
                  </span>
                  <RiskBadge 
                    score={analysisResult.riskScore} 
                    level={analysisResult.severityLevel} 
                    size="sm" 
                  />
                </div>
                <div>
                  <span className="text-[#475569] block mb-1.5 text-xs font-semibold uppercase tracking-wider">
                    Triage Department
                  </span>
                  <div className="flex items-center gap-1.5 font-medium text-[#0F172A] text-xs sm:text-sm">
                    <Building2 className="w-4 h-4 text-[#047857] shrink-0" />
                    <span className="truncate">{analysisResult.department}</span>
                  </div>
                </div>
              </div>

              {/* AI Description */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                  Visual Engineering Description
                </span>
                <p className="text-sm text-[#0F172A] leading-relaxed bg-[#F8FAFC] p-4 rounded-xl border border-[#DCE4E1]">
                  {analysisResult.description}
                </p>
              </div>

              {/* Visual Evidence (Observations from Photograph) */}
              {analysisResult.visualEvidence && analysisResult.visualEvidence.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                    Visible Evidence In Photograph
                  </span>
                  <ul className="text-xs sm:text-sm text-[#1E293B] space-y-1.5">
                    {analysisResult.visualEvidence.map((evidence, i) => (
                      <li key={i} className="flex items-start gap-2 bg-[#F8FAFC] p-2.5 rounded-lg border border-[#DCE4E1]">
                        <Check className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
                        <span>{evidence}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Commuter Risk Factors */}
              {analysisResult.riskFactors && analysisResult.riskFactors.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                    Identified Commuter Risk Factors
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {analysisResult.riskFactors.map((factor, i) => (
                      <span key={i} className="text-xs px-2.5 py-1 bg-amber-50 text-amber-900 border border-amber-200 rounded-lg">
                        &bull; {factor}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Recommended Action */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                  Recommended Municipal Action
                </span>
                <div className="p-3.5 bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl text-xs sm:text-sm text-[#065F46] font-medium flex items-start gap-2.5">
                  <FileCheck2 className="w-4.5 h-4.5 text-[#047857] shrink-0 mt-0.5" />
                  <span>{analysisResult.recommendedAction}</span>
                </div>
              </div>

              {/* Limitations & Verification Disclaimer (Mandatory) */}
              <div className="p-4 bg-amber-50/80 border border-amber-200 rounded-xl space-y-2 text-xs text-amber-900">
                <div className="flex items-center gap-2 font-bold text-amber-900 text-xs">
                  <Info className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>Limitations & Human Verification Notice</span>
                </div>
                <p className="text-amber-800/90 leading-relaxed">
                  <strong>Preliminary AI Assessment:</strong> This visual inference is intended for initial incident routing and prioritisation. Actual physical cavity depth, structural subsurface integrity, and drainage capacities cannot be measured from a 2D photograph and require on-site engineering verification.
                </p>
                {analysisResult.limitations && analysisResult.limitations.length > 0 && (
                  <ul className="list-disc list-inside space-y-1 pt-1 text-amber-800/90">
                    {analysisResult.limitations.map((lim, i) => (
                      <li key={i}>{lim}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Pre-fill Incident Report Action */}
              {analysisResult.isRoadInfrastructureImage !== false && (
                <button
                  onClick={handlePreFillReport}
                  className="w-full py-4 px-6 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white font-bold text-base flex items-center justify-center gap-2.5 transition-all shadow-sm mt-3 cursor-pointer"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Pre-Fill Official Incident Report With This Analysis</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}
            </div>
          ) : (
            <div className="bg-white border border-[#DCE4E1] rounded-2xl p-10 text-center text-[#475569] space-y-3 shadow-subtle">
              <div className="w-14 h-14 rounded-2xl bg-[#ECFDF5] text-[#047857] flex items-center justify-center mx-auto border border-emerald-200">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-lg text-[#0F172A]">AI Inspection Engine Ready</h3>
              <p className="text-sm text-[#475569] max-w-sm mx-auto leading-relaxed">
                Select one of the 4 benchmark surface samples above or upload your own road defect photo to run instant Gemini Vision hazard classification and risk scoring.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

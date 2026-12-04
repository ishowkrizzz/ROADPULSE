import React, { useState, useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';

const CATEGORY_FALLBACK_MAP = {
  pothole: '/assets/pothole.jpg',
  damaged_road: '/assets/damaged-road.jpg',
  broken_streetlight: '/assets/broken-streetlight.jpg',
  streetlight: '/assets/broken-streetlight.jpg',
  waterlogging: '/assets/waterlogging.jpg',
  damaged_footpath: '/assets/damaged-footpath.jpg',
  footpath: '/assets/damaged-footpath.jpg',
  unsafe_crossing: '/assets/unsafe-crossing.jpg',
  crossing: '/assets/unsafe-crossing.jpg',
  resolved: '/assets/road_repaired.jpg',
  other: '/assets/uncovered-manhole.jpg'
};

export function getReliableImageSrc(src, categoryId = null, isResolved = false) {
  if (isResolved) {
    if (src && (src.startsWith('/assets/') || src.startsWith('/images/')) && !src.endsWith('.svg')) return src;
    return categoryId === 'broken_streetlight' || categoryId === 'streetlight'
      ? '/assets/streetlight_repaired.jpg'
      : '/assets/road_repaired.jpg';
  }

  // If already a valid local jpg/png/webp image asset, return directly
  if (src && (src.startsWith('/assets/') || src.startsWith('/images/')) && !src.endsWith('.svg')) {
    return src;
  }

  // If valid data URL (e.g. from user file upload or AI inspection)
  if (src && (src.startsWith('data:image/') || src.startsWith('blob:'))) {
    return src;
  }

  // If it matches a known category
  if (categoryId && CATEGORY_FALLBACK_MAP[categoryId]) {
    return CATEGORY_FALLBACK_MAP[categoryId];
  }

  return '/assets/uncovered-manhole.jpg';
}

export default function RoadImage({
  src,
  alt = 'Road hazard evidence',
  categoryId,
  isResolved = false,
  className = '',
  containerClassName = '',
  aspectRatio = 'aspect-video',
  priority = false
}) {
  const [imgSrc, setImgSrc] = useState(() => getReliableImageSrc(src, categoryId, isResolved));
  const [failedOnce, setFailedOnce] = useState(false);
  const [failedCompletely, setFailedCompletely] = useState(false);

  // Sync whenever src or category changes
  useEffect(() => {
    const nextSrc = getReliableImageSrc(src, categoryId, isResolved);
    setImgSrc(nextSrc);
    setFailedOnce(false);
    setFailedCompletely(false);
  }, [src, categoryId, isResolved]);

  const handleError = () => {
    if (!failedOnce) {
      setFailedOnce(true);
      const catFallback = CATEGORY_FALLBACK_MAP[categoryId] || '/assets/uncovered-manhole.jpg';
      setImgSrc(catFallback);
    } else if (imgSrc !== '/assets/uncovered-manhole.jpg') {
      setImgSrc('/assets/uncovered-manhole.jpg');
    } else {
      setFailedCompletely(true);
    }
  };

  return (
    <div
      className={`relative w-full overflow-hidden bg-rp-surface rounded-xl select-none ${aspectRatio} ${containerClassName}`}
    >
      {!failedCompletely ? (
        <img
          src={imgSrc}
          alt={alt}
          onError={handleError}
          loading={priority ? 'eager' : 'lazy'}
          className={`w-full h-full object-cover transition-opacity duration-300 ${className}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-3 bg-rp-card text-center border border-slate-800">
          <AlertTriangle className="w-6 h-6 text-rp-amber mb-1" />
          <span className="text-xs font-semibold text-slate-300">
            Road Hazard Evidence
          </span>
          <span className="text-[10px] text-slate-500 mt-0.5">
            Geotagged Municipal Incident
          </span>
        </div>
      )}
    </div>
  );
}

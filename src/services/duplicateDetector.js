/**
 * Calculates distance between two coordinates in meters using the Haversine formula
 */
export function calculateDistanceMeters(lat1, lon1, lat2, lon2) {
  const R = 6371e3; // Earth radius in meters
  const phi1 = (lat1 * Math.PI) / 180;
  const phi2 = (lat2 * Math.PI) / 180;
  const deltaPhi = ((lat2 - lat1) * Math.PI) / 180;
  const deltaLambda = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(R * c);
}

/**
 * Searches existing reports for nearby open issues within a radius
 * @param {Object} newReport - { lat, lng, categoryId }
 * @param {Array} existingReports
 * @param {number} radiusMeters - default 120m
 */
export function findNearbyDuplicates(newReport, existingReports = [], radiusMeters = 120) {
  if (!newReport || !newReport.lat || !newReport.lng) return [];

  const candidates = [];

  for (const report of existingReports) {
    // Only check active/non-resolved or recently resolved reports
    if (report.status === 'Resolved and Verified') continue;

    const distance = calculateDistanceMeters(
      parseFloat(newReport.lat),
      parseFloat(newReport.lng),
      parseFloat(report.lat),
      parseFloat(report.lng)
    );

    if (distance <= radiusMeters) {
      const isExactCategory = report.categoryId === newReport.categoryId;
      candidates.push({
        ...report,
        distanceMeters: distance,
        isExactCategory,
        similarityScore: isExactCategory ? 92 : 65
      });
    }
  }

  // Sort closest first
  return candidates.sort((a, b) => a.distanceMeters - b.distanceMeters);
}


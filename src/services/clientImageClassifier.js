/**
 * RoadPulse Client-Side Computer Vision Defect Classifier
 * 
 * Analyzes raw canvas pixels in real-time to detect road defect visual characteristics:
 * - Damaged Road / Carriageway Collapse (structural fissures, lane markings, orange warning barriers, asphalt)
 * - Sky / Upright Mast / Lighting Pole geometry (bright sky & canopy in upper frame)
 * - Waterlogging & Stormwater liquid reflections (real standing water & flood sheen)
 * - Localized Pothole cavities vs pavement perimeter
 */

export function classifyImagePixels(canvas) {
  if (!canvas || typeof document === 'undefined') {
    return 'damaged_road';
  }

  try {
    const S_WIDTH = 64;
    const S_HEIGHT = 64;
    const sampleCanvas = document.createElement('canvas');
    sampleCanvas.width = S_WIDTH;
    sampleCanvas.height = S_HEIGHT;
    const sCtx = sampleCanvas.getContext('2d');
    sCtx.drawImage(canvas, 0, 0, S_WIDTH, S_HEIGHT);

    const imgData = sCtx.getImageData(0, 0, S_WIDTH, S_HEIGHT);
    const data = imgData.data;

    let skyPixels = 0;
    let foliagePixels = 0;
    let realWaterFloodPixels = 0;
    let asphaltPixels = 0;
    let laneMarkingWhitePixels = 0;
    let orangeSafetyPixels = 0;
    let darkCavityPixels = 0;
    let perimeterPavementPixels = 0;
    let severeCrackFissurePixels = 0;

    for (let y = 0; y < S_HEIGHT; y++) {
      const isTopThird = y < 24; // rows 0..23 (upper sky/trees/pole area)
      const isBottomHalf = y >= 28; // rows 28..63 (road surface/water)
      const isCenterRegion = y >= 18 && y <= 46;

      for (let x = 0; x < S_WIDTH; x++) {
        const idx = (y * S_WIDTH + x) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];

        const lum = 0.299 * r + 0.587 * g + 0.114 * b;

        // 1. Sky detection in upper area
        const isSky = (b > 125 && b > r + 15 && b >= g * 0.90) || (lum > 195 && Math.abs(r - b) < 15);
        if (isTopThird && isSky) skyPixels++;

        // 2. Foliage / Trees detection
        const isFoliage = (g > r * 1.15 && g > b * 1.15 && g > 45);
        if (isTopThird && isFoliage) foliagePixels++;

        // 3. Real Water / Flood Inundation detection:
        // Genuine water has strong blue reflection or muddy brown standing silt
        const isBlueWater = (b > r + 20 && b > g + 10 && lum > 60 && lum < 180);
        const isMuddyFloodWater = (r > 95 && g > 75 && b < 70 && (r - b) > 30 && lum < 140);
        if (isBottomHalf && (isBlueWater || isMuddyFloodWater)) {
          realWaterFloodPixels++;
        }

        // 4. Asphalt Gray detection: neutral gray road surface
        const isAsphalt = (Math.abs(r - g) < 18 && Math.abs(g - b) < 18 && lum >= 45 && lum <= 170);
        if (isAsphalt) asphaltPixels++;

        // 5. White / Yellow Lane Marking stripes on roads
        const isLaneMarking = (lum > 180 && Math.abs(r - g) < 20 && Math.abs(r - b) < 20);
        if (isBottomHalf && isLaneMarking) laneMarkingWhitePixels++;

        // 6. Orange / Red Traffic cones / Construction barrels / Road barriers
        const isOrangeBarrier = (r > 150 && g > 40 && g < 120 && b < 80);
        if (isOrangeBarrier) orangeSafetyPixels++;

        // 7. Dark Cavity / Crater vs Road Collapse Fissure
        if (lum < 40) {
          severeCrackFissurePixels++;
        }

        const isCenter = isCenterRegion && (x >= 18 && x <= 46);
        if (isCenter && lum < 50) {
          darkCavityPixels++;
        }
        if (!isCenter && isAsphalt && lum > 70) {
          perimeterPavementPixels++;
        }
      }
    }

    const topSkyOrTreeRatio = (skyPixels + foliagePixels) / (24 * S_WIDTH);
    const waterRatio = realWaterFloodPixels / (36 * S_WIDTH);
    const asphaltRatio = asphaltPixels / (S_WIDTH * S_HEIGHT);
    const roadMarkingRatio = laneMarkingWhitePixels / (36 * S_WIDTH);

    console.log('[VisionClassifier] Accurate Pixel Metrics:', {
      topSkyOrTreeRatio: topSkyOrTreeRatio.toFixed(2),
      waterRatio: waterRatio.toFixed(2),
      asphaltRatio: asphaltRatio.toFixed(2),
      roadMarkingRatio: roadMarkingRatio.toFixed(3),
      orangeSafetyPixels,
      severeCrackFissurePixels,
      darkCavityPixels
    });

    // 1. Streetlight / Upright Utility Asset:
    // When camera is angled upwards at the sky / pole / luminaire (> 30% sky/tree in upper frame)
    // AND low road asphalt presence
    if (topSkyOrTreeRatio > 0.30 && asphaltRatio < 0.35) {
      return 'broken_streetlight';
    }

    // 2. Real Waterlogging / Flood Inundation:
    // Requires genuine water/mud/flood color reflections (> 18%) AND no dominant dry road fissure
    if (waterRatio > 0.18 && severeCrackFissurePixels < 300) {
      return 'waterlogging';
    }

    // 3. Damaged Road / Carriageway Collapse / Fissure / Asphalt Cracking:
    // Road asphalt is present, or white lane markings, or orange construction barrels, or large structural fissure
    if (orangeSafetyPixels > 3 || roadMarkingRatio > 0.015 || severeCrackFissurePixels > 250 || asphaltRatio > 0.25) {
      // Differentiate between a localized Pothole vs broad Damaged Road:
      // A pothole has a localized dark cavity surrounded by intact pavement (> 80 intact perimeter pixels)
      // and NO orange construction barrels / fissures spanning across the carriageway
      if (darkCavityPixels > 25 && perimeterPavementPixels > 85 && severeCrackFissurePixels < 280 && orangeSafetyPixels < 3) {
        return 'pothole';
      }
      return 'damaged_road';
    }

    return 'damaged_road';
  } catch (err) {
    console.warn('[VisionClassifier] Error during canvas pixel analysis:', err);
    return 'damaged_road';
  }
}

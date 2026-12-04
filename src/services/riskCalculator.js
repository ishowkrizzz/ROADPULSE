import { ISSUE_CATEGORIES } from '../utils/constants';

/**
 * Calculates a dynamic Road Safety Risk Score (0 - 100)
 *
 * Algorithm Breakdown:
 * 1. Base Category Hazard (35 - 55 pts)
 * 2. Traffic & Population Zone Factor (10 - 25 pts)
 * 3. Proximity to Vulnerable Areas (School/Hospital: +10 pts)
 * 4. Weather / Surface Factor (Rain/Monsoon/Night: +10 pts)
 * 5. Community Confirmation Velocity (+3 pts per upvote, capped at +15 pts)
 * 6. Aging / Unresolved Penalty (+2 pts per day past SLA)
 */
export function calculateRiskScore({
  categoryId,
  zoneType = 'regular',
  isSchoolOrHospitalZone = false,
  isMonsoonOrNight = false,
  communityConfirmations = 0,
  reportedDate = new Date()
}) {
  const cat = ISSUE_CATEGORIES.find(c => c.id === categoryId) || ISSUE_CATEGORIES[0];
  let baseScore = Math.round(cat.baseSeverity * 0.55); // 25 - 47 pts

  // Zone Density modifier
  let zonePoints = 10;
  if (zoneType === 'high_traffic' || zoneType === 'transit') zonePoints = 20;
  if (zoneType === 'arterial_highway') zonePoints = 25;
  if (zoneType === 'residential') zonePoints = 8;

  // Sensitive zones
  let sensitivePoints = isSchoolOrHospitalZone ? 12 : 0;

  // Weather / night hazard
  let environmentalPoints = isMonsoonOrNight ? 10 : 0;

  // Community confirmation velocity
  let communityPoints = Math.min(communityConfirmations * 3, 15);

  // Aging factor
  const daysOld = Math.floor((new Date() - new Date(reportedDate)) / (1000 * 60 * 60 * 24));
  let agingPoints = Math.min(Math.max(0, daysOld * 2), 10);

  let totalScore = baseScore + zonePoints + sensitivePoints + environmentalPoints + communityPoints + agingPoints;
  totalScore = Math.min(Math.max(totalScore, 15), 99);

  let priorityLevel = 'Low';
  let badgeColor = '#14B8A6';

  if (totalScore >= 80) {
    priorityLevel = 'Critical';
    badgeColor = '#EF4444';
  } else if (totalScore >= 65) {
    priorityLevel = 'High';
    badgeColor = '#F59E0B';
  } else if (totalScore >= 45) {
    priorityLevel = 'Medium';
    badgeColor = '#38BDF8';
  }

  return {
    score: totalScore,
    level: priorityLevel,
    color: badgeColor,
    factors: {
      baseCategory: baseScore,
      trafficZone: zonePoints,
      sensitiveZone: sensitivePoints,
      environmental: environmentalPoints,
      communityVotes: communityPoints,
      agingPenalty: agingPoints
    }
  };
}


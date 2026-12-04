import { calculateRiskScore } from './riskCalculator';
import { CHENNAI_SEED_REPORTS } from './chennaiReports';

const STORAGE_KEYS = {
  REPORTS: 'RoadPulse_reports_v2',
  USER_VOTES: 'RoadPulse_user_votes_v2',
  ACTIVE_ROLE: 'RoadPulse_active_role_v1',
  CITIZEN_PROFILE: 'RoadPulse_citizen_profile_v1'
};

export function getLocalAssetForCategory(categoryId, isResolved = false) {
  if (isResolved) {
    return categoryId === 'broken_streetlight' || categoryId === 'streetlight'
      ? '/assets/streetlight_repaired.jpg'
      : '/assets/road_repaired.jpg';
  }

  switch (categoryId) {
    case 'pothole':
      return '/assets/pothole.jpg';
    case 'waterlogging':
      return '/assets/waterlogging.jpg';
    case 'damaged_road':
      return '/assets/damaged-road.jpg';
    case 'broken_streetlight':
    case 'streetlight':
      return '/assets/broken-streetlight.jpg';
    case 'damaged_footpath':
    case 'footpath':
      return '/assets/damaged-footpath.jpg';
    case 'unsafe_crossing':
    case 'crossing':
      return '/assets/unsafe-crossing.jpg';
    default:
      return '/assets/damaged-road.jpg';
  }
}

export const INITIAL_SEED_REPORTS = CHENNAI_SEED_REPORTS;

export const INITIAL_CITIZEN_PROFILE = {
  id: 'usr_citizen_001',
  name: 'Arjun Varma',
  badge: 'Road Guardian Level 3',
  points: 460,
  reportsCount: 4,
  verificationsCount: 19,
  resolvedCount: 3,
  joinedDate: 'January 2025'
};

export const StorageService = {
  getReports() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.REPORTS);
      let reports;
      
      if (data) {
        reports = JSON.parse(data);
      } else {
        // First time loading v2: check if v1 has any genuine user reports to migrate
        let userReports = [];
        try {
          const v1Data = localStorage.getItem('RoadPulse_reports_v1');
          if (v1Data) {
            const parsedV1 = JSON.parse(v1Data);
            userReports = parsedV1.filter(r => r && !r.isSimulated && !r.isDemoData && !r.id?.startsWith('RP-2025-01'));
          }
        } catch (_) {}

        reports = [...userReports, ...INITIAL_SEED_REPORTS];
        localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(reports));
        return reports;
      }

      // Automatically sanitize legacy categories, cartoon SVGs, old paths, or broken URLs
      let hasChanges = false;
      reports = reports.map(r => {
        let copy = { ...r };
        if (copy.categoryId === 'roadside_obstruction') {
          copy.categoryId = 'damaged_road';
          copy.categoryName = 'Damaged Road';
          copy.assignedDepartment = 'Civil Infrastructure Division';
          hasChanges = true;
        } else if (copy.categoryId === 'open_drainage' || copy.categoryId === 'damaged_manhole' || copy.categoryId === 'other') {
          copy.categoryId = 'waterlogging';
          copy.categoryName = 'Waterlogging';
          copy.assignedDepartment = 'Stormwater & Drainage Division';
          hasChanges = true;
        } else if (copy.categoryId === 'missing_signage') {
          copy.categoryId = 'unsafe_crossing';
          copy.categoryName = 'Unsafe Crossing';
          copy.assignedDepartment = 'Traffic Safety Police & Engineering';
          hasChanges = true;
        }

        if (!copy.imageUrl || copy.imageUrl.includes('unsplash.com') || copy.imageUrl.endsWith('.svg') || copy.imageUrl.startsWith('/images/')) {
          copy.imageUrl = getLocalAssetForCategory(copy.categoryId, false);
          hasChanges = true;
        }
        if (copy.isResolved && (!copy.resolutionImageUrl || copy.resolutionImageUrl.includes('unsplash.com') || copy.resolutionImageUrl.endsWith('.svg') || copy.resolutionImageUrl.startsWith('/images/'))) {
          copy.resolutionImageUrl = getLocalAssetForCategory(copy.categoryId, true);
          hasChanges = true;
        }
        return copy;
      });

      // Ensure all Chennai seed reports are populated so the map is richly covered across all sectors
      const existingIds = new Set(reports.map(r => r.id));
      const missingSeeds = INITIAL_SEED_REPORTS.filter(s => !existingIds.has(s.id));
      if (missingSeeds.length > 0) {
        reports = [...reports, ...missingSeeds];
        hasChanges = true;
      }

      if (hasChanges) {
        localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(reports));
      }
      return reports;
    } catch (e) {
      console.error('Storage getReports failed:', e);
      return INITIAL_SEED_REPORTS;
    }
  },

  saveReports(reports) {
    try {
      localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(reports));
    } catch (e) {
      console.error('Storage saveReports failed:', e);
    }
  },

  addReport(newReportData) {
    const reports = this.getReports();
    const newId = `RP-2025-${String(reports.length + 101).padStart(4, '0')}`;

    const riskMeta = calculateRiskScore({
      categoryId: newReportData.categoryId,
      zoneType: newReportData.zoneType || 'high_traffic',
      isSchoolOrHospitalZone: newReportData.isSchoolOrHospitalZone || false,
      isMonsoonOrNight: newReportData.isMonsoonOrNight || false,
      communityConfirmations: 1
    });

    const fullReport = {
      id: newId,
      categoryId: newReportData.categoryId,
      categoryName: newReportData.categoryName,
      title: newReportData.title || `${newReportData.categoryName} reported at ${newReportData.locationName || 'urban sector'}`,
      description: newReportData.description,
      locationName: newReportData.locationName || `${newReportData.lat.toFixed(4)}, ${newReportData.lng.toFixed(4)}`,
      lat: parseFloat(newReportData.lat),
      lng: parseFloat(newReportData.lng),
      zoneType: newReportData.zoneType || 'high_traffic',
      isSchoolOrHospitalZone: !!newReportData.isSchoolOrHospitalZone,
      isMonsoonOrNight: !!newReportData.isMonsoonOrNight,
      status: 'Reported',
      statusHistory: [
        {
          status: 'Reported',
          timestamp: new Date().toISOString(),
          note: 'Initial citizen report submitted via RoadPulse.'
        }
      ],
      imageUrl: newReportData.imageUrl || getLocalAssetForCategory(newReportData.categoryId),
      resolutionImageUrl: null,
      riskScore: riskMeta.score,
      priorityLevel: riskMeta.level,
      reportedBy: newReportData.reportedBy || 'Arjun Varma (You)',
      reportedAt: new Date().toISOString(),
      communityConfirmations: 1,
      assignedDepartment: newReportData.assignedDepartment || 'Public Works Department (Roads)',
      assignedContractor: 'Awaiting Department Triage',
      slaTargetHours: 48,
      slaDeadline: new Date(Date.now() + 48 * 3600 * 1000).toISOString(),
      isResolved: false
    };

    const updated = [fullReport, ...reports];
    this.saveReports(updated);

    // Update citizen points
    const profile = this.getCitizenProfile();
    profile.points += 50;
    profile.reportsCount += 1;
    this.saveCitizenProfile(profile);

    return fullReport;
  },

  updateReportStatus(reportId, newStatus, note = '', resolutionImageUrl = null) {
    const reports = this.getReports();
    const index = reports.findIndex(r => r.id === reportId);
    if (index === -1) return null;

    const current = reports[index];
    const isNowResolved = newStatus === 'Resolved and Verified';

    let resolvedProof = resolutionImageUrl;
    if (isNowResolved && !resolvedProof) {
      resolvedProof = getLocalAssetForCategory(current.categoryId, true);
    }

    const updated = {
      ...current,
      status: newStatus,
      isResolved: isNowResolved,
      resolutionImageUrl: resolvedProof || current.resolutionImageUrl,
      statusHistory: [
        ...current.statusHistory,
        {
          status: newStatus,
          timestamp: new Date().toISOString(),
          note: note || `Status transitioned to ${newStatus}`
        }
      ]
    };

    // If resolved, recalculate risk down
    if (isNowResolved) {
      updated.riskScore = 15;
      updated.priorityLevel = 'Low';
    } else if (newStatus === 'Reopened') {
      updated.riskScore = 90;
      updated.priorityLevel = 'Critical';
    }

    reports[index] = updated;
    this.saveReports(reports);
    return updated;
  },

  confirmIssue(reportId) {
    const userVotes = this.getUserVotes();
    if (userVotes[reportId]) {
      return { success: false, message: 'You have already confirmed this issue.' };
    }

    const reports = this.getReports();
    const index = reports.findIndex(r => r.id === reportId);
    if (index === -1) return { success: false, message: 'Report not found' };

    const report = reports[index];
    report.communityConfirmations = (report.communityConfirmations || 0) + 1;

    // Recalculate risk score with higher community validation
    const riskMeta = calculateRiskScore({
      categoryId: report.categoryId,
      zoneType: report.zoneType,
      isSchoolOrHospitalZone: report.isSchoolOrHospitalZone,
      isMonsoonOrNight: report.isMonsoonOrNight,
      communityConfirmations: report.communityConfirmations,
      reportedDate: report.reportedAt
    });

    report.riskScore = riskMeta.score;
    report.priorityLevel = riskMeta.level;

    // Automatically promote to "Under Verification" if it was just "Reported" and has >= 3 upvotes
    if (report.status === 'Reported' && report.communityConfirmations >= 3) {
      report.status = 'Under Verification';
      report.statusHistory.push({
        status: 'Under Verification',
        timestamp: new Date().toISOString(),
        note: `Fast-tracked to Verification after ${report.communityConfirmations} community citizen endorsements.`
      });
    }

    reports[index] = report;
    this.saveReports(reports);

    // Record user vote
    userVotes[reportId] = true;
    localStorage.setItem(STORAGE_KEYS.USER_VOTES, JSON.stringify(userVotes));

    // Award citizen points
    const profile = this.getCitizenProfile();
    profile.points += 15;
    profile.verificationsCount += 1;
    this.saveCitizenProfile(profile);

    return {
      success: true,
      report,
      message: `Confirmed! Report now has ${report.communityConfirmations} community verifications.`
    };
  },

  getUserVotes() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USER_VOTES);
      return data ? JSON.parse(data) : {};
    } catch {
      return {};
    }
  },

  getActiveRole() {
    try {
      return localStorage.getItem(STORAGE_KEYS.ACTIVE_ROLE) || 'citizen';
    } catch {
      return 'citizen';
    }
  },

  setActiveRole(role) {
    try {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_ROLE, role);
    } catch (e) {
      console.error(e);
    }
  },

  getCitizenProfile() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CITIZEN_PROFILE);
      return data ? JSON.parse(data) : INITIAL_CITIZEN_PROFILE;
    } catch {
      return INITIAL_CITIZEN_PROFILE;
    }
  },

  saveCitizenProfile(profile) {
    try {
      localStorage.setItem(STORAGE_KEYS.CITIZEN_PROFILE, JSON.stringify(profile));
    } catch (e) {
      console.error(e);
    }
  },

  resetToDefaults() {
    localStorage.removeItem(STORAGE_KEYS.REPORTS);
    localStorage.removeItem(STORAGE_KEYS.USER_VOTES);
    localStorage.removeItem('RoadPulse_reports_v1');
    localStorage.removeItem('RoadPulse_user_votes_v1');
    localStorage.removeItem(STORAGE_KEYS.CITIZEN_PROFILE);
    localStorage.removeItem(STORAGE_KEYS.ACTIVE_ROLE);
    return this.getReports();
  }
};



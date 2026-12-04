import React, { createContext, useContext, useState, useEffect } from 'react';
import { StorageService } from '../services/storage';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [role, setRoleState] = useState(StorageService.getActiveRole());
  const [reports, setReports] = useState([]);
  const [userVotes, setUserVotes] = useState({});
  const [citizenProfile, setCitizenProfile] = useState(StorageService.getCitizenProfile());
  const [toast, setToast] = useState(null);
  const [aiDraft, setAiDraft] = useState(null); // Data passed from AI Inspector to Report Issue
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const loadedReports = StorageService.getReports();
    const votes = StorageService.getUserVotes();
    const profile = StorageService.getCitizenProfile();
    setReports(loadedReports);
    setUserVotes(votes);
    setCitizenProfile(profile);
    setLoading(false);
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const switchRole = (newRole) => {
    StorageService.setActiveRole(newRole);
    setRoleState(newRole);
    showToast(`Switched Demo Role to ${newRole === 'citizen' ? 'Citizen Portal' : 'Authority Dashboard'}`, 'info');
  };

  const createReport = (data) => {
    const created = StorageService.addReport(data);
    loadData();
    showToast(`Report ${created.id} submitted successfully! Community notified.`, 'success');
    return created;
  };

  const changeReportStatus = (reportId, newStatus, note, proofUrl) => {
    const updated = StorageService.updateReportStatus(reportId, newStatus, note, proofUrl);
    if (updated) {
      loadData();
      showToast(`Status updated to "${newStatus}" for ${reportId}`, 'success');
    }
    return updated;
  };

  const verifyIssue = (reportId) => {
    const result = StorageService.confirmIssue(reportId);
    if (result.success) {
      loadData();
      showToast(result.message, 'success');
    } else {
      showToast(result.message, 'warning');
    }
    return result;
  };

  const resetAllData = () => {
    StorageService.resetToDefaults();
    loadData();
    showToast('Platform reset to initial seed state', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        role,
        switchRole,
        reports,
        userVotes,
        citizenProfile,
        toast,
        showToast,
        aiDraft,
        setAiDraft,
        createReport,
        changeReportStatus,
        verifyIssue,
        resetAllData,
        refreshReports: loadData,
        loading
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}


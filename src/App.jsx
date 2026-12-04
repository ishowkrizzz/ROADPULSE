import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useApp } from './context/AppContext';

// Layout
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import Footer from './components/layout/Footer';
import ToastNotification from './components/common/ToastNotification';

// Citizen Pages
import CitizenDashboard from './pages/citizen/CitizenDashboard';
import ReportIssue from './pages/citizen/ReportIssue';
import AIRoadInspector from './pages/citizen/AIRoadInspector';
import MyReports from './pages/citizen/MyReports';
import CommunityVerification from './pages/citizen/CommunityVerification';
import SafeRoute from './pages/citizen/SafeRoute';

// Authority Pages
import AuthorityDashboard from './pages/authority/AuthorityDashboard';
import TriageWorkflow from './pages/authority/TriageWorkflow';
import ResolutionReview from './pages/authority/ResolutionReview';

// Public Pages
import PublicSafetyMap from './pages/public/PublicSafetyMap';

export default function App() {
  const { role } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F3F6F5] text-[#0F172A] flex flex-col font-sans">
      <Navbar
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <div className="flex-1 flex">
        {/* Persistent Desktop Sidebar & Responsive Mobile Drawer */}
        <Sidebar
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />

        {/* Main Content Viewport */}
        <main className="flex-1 lg:pl-64 flex flex-col min-h-[calc(100vh-5rem)]">
          <div className="flex-1 p-4 sm:p-6 lg:p-10 w-full max-w-[1680px] mx-auto">
            <Routes>
              {/* Home Route: Dynamically displays active role dashboard */}
              <Route
                path="/"
                element={
                  role === 'authority' ? <AuthorityDashboard /> : <CitizenDashboard />
                }
              />

              {/* Citizen Routes */}
              <Route path="/report" element={<ReportIssue />} />
              <Route path="/ai-inspector" element={<AIRoadInspector />} />
              <Route path="/my-reports" element={<MyReports />} />
              <Route path="/verification" element={<CommunityVerification />} />
              <Route path="/saferoute" element={<SafeRoute />} />

              {/* Authority Routes */}
              <Route path="/authority" element={<AuthorityDashboard />} />
              <Route path="/authority/triage" element={<TriageWorkflow />} />
              <Route path="/authority/resolutions" element={<ResolutionReview />} />

              {/* Shared Public Routes */}
              <Route path="/map" element={<PublicSafetyMap />} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>

          <Footer />
        </main>
      </div>

      <ToastNotification />
    </div>
  );
}


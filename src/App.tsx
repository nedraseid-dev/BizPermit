/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import { AppDataProvider, useAppData } from './contexts/AppDataContext';
import { BoomerangLanding } from './components/BoomerangLanding';
import AdminShell from './components/AdminShell';
import AuthPage, { PortalRole } from './pages/AuthPage';
import AdminDashboard from './pages/AdminDashboard';
import BusinessRegistry from './pages/BusinessRegistry';
import BusinessDetail from './pages/BusinessDetail';
import PermitManagement from './pages/PermitManagement';
import PermitDetail from './pages/PermitDetail';
import NotificationCenter from './pages/NotificationCenter';
import ReportsAnalytics from './pages/ReportsAnalytics';
import AuditLog from './pages/AuditLog';
import ProfilePage from './pages/Profile';
import SettingsPage from './pages/Settings';
import OwnerPortal from './pages/OwnerPortal';
import MunicipalClerkPortal from './pages/MunicipalClerkPortal';
import QRVerifyPage from './pages/QRVerifyPage';

type ViewMode = 'landing' | 'auth' | 'admin' | 'clerk' | 'owner' | 'verify';

interface UserSession {
  name: string;
  role: PortalRole;
  roleLabel: string;
  email: string;
}

function BizPermitAppInner() {
  const { setActiveVerifyPermitNumber } = useAppData();

  const [viewMode, setViewMode] = useState<ViewMode>(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return 'admin';
    if (params.get('verify')) return 'verify';
    return 'landing';
  });

  const [authInitialRole, setAuthInitialRole] = useState<PortalRole>('admin');
  const [currentPage, setCurrentPage] = useState<string>('dashboard');
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('b1');
  const [selectedPermitId, setSelectedPermitId] = useState<string>('p1');
  const [user, setUser] = useState<UserSession>({
    name: 'Lidya Girma',
    role: 'admin',
    roleLabel: 'System Admin · Addis Ababa Trade Bureau',
    email: 'admin@addisababa.gov.et',
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const verifyParam = params.get('verify');
    if (verifyParam) {
      setActiveVerifyPermitNumber(verifyParam);
      setViewMode('verify');
    }
  }, [setActiveVerifyPermitNumber]);

  const handleOpenAuth = (role: PortalRole = 'admin') => {
    setAuthInitialRole(role);
    setViewMode('auth');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogin = (role: PortalRole, email?: string, fullName?: string) => {
    if (role === 'owner') {
      setUser({
        name: fullName || 'Dawit Bekele',
        role: 'owner',
        roleLabel: 'Business Owner · Habesha Restaurant PLC',
        email: email || 'dawit.bekele@habesha.com',
      });
      setViewMode('owner');
    } else if (role === 'clerk') {
      setUser({
        name: fullName || 'Kassahun Tadesse',
        role: 'clerk',
        roleLabel: 'Municipal Clerk · Bole Woreda 03',
        email: email || 'clerk.bole@aaca.gov.et',
      });
      setViewMode('clerk');
    } else {
      setUser({
        name: fullName || 'Lidya Girma',
        role: 'admin',
        roleLabel: 'System Admin · Addis Ababa Trade Bureau',
        email: email || 'admin@addisababa.gov.et',
      });
      setCurrentPage('dashboard');
      setViewMode('admin');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToVerify = (permitNumber?: string) => {
    if (permitNumber) {
      setActiveVerifyPermitNumber(permitNumber);
    }
    setViewMode('verify');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (viewMode === 'landing') {
    return (
      <BoomerangLanding
        onNavigateToAuth={handleOpenAuth}
        onBookDemo={() => handleOpenAuth('admin')}
        onNavigateToApp={() => handleOpenAuth('admin')}
        onNavigateToVerify={() => handleOpenAuth('clerk')}
      />
    );
  }

  if (viewMode === 'auth') {
    return (
      <AuthPage
        initialRole={authInitialRole}
        onLogin={handleLogin}
        onBackToLanding={() => setViewMode('landing')}
      />
    );
  }

  if (viewMode === 'verify') {
    return (
      <QRVerifyPage
        onBackToLanding={() => setViewMode('landing')}
        onOpenPortal={() => handleOpenAuth('clerk')}
      />
    );
  }

  if (viewMode === 'clerk') {
    return (
      <MunicipalClerkPortal
        user={{
          name: user.name,
          roleLabel: user.roleLabel,
          email: user.email,
        }}
        onLogout={() => setViewMode('landing')}
        onSwitchRolePortal={() => handleOpenAuth('clerk')}
        onVerifyPermit={handleNavigateToVerify}
      />
    );
  }

  if (viewMode === 'owner') {
    return (
      <OwnerPortal
        onLogout={() => setViewMode('landing')}
        onSwitchToAdmin={() => handleOpenAuth('admin')}
        onVerifyPermit={handleNavigateToVerify}
      />
    );
  }

  const handleAdminPageChange = (page: string) => {
    if (page === 'landing') {
      setViewMode('landing');
      return;
    }
    if (page === 'verify') {
      setViewMode('verify');
      return;
    }
    if (page === 'owner') {
      handleOpenAuth('owner');
      return;
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AdminShell
      currentPage={currentPage}
      onPageChange={handleAdminPageChange}
      onLogout={() => setViewMode('landing')}
      onSwitchRole={(role) => handleOpenAuth(role)}
      user={{
        name: user.name,
        role: user.roleLabel,
        email: user.email,
        roleKey: user.role,
      }}
    >
      {currentPage === 'dashboard' && (
        <AdminDashboard
          onNavigate={handleAdminPageChange}
          onSelectBusiness={(id) => {
            setSelectedBusinessId(id);
            setCurrentPage('business-detail');
          }}
          onSelectPermit={(id) => {
            setSelectedPermitId(id);
            setCurrentPage('permit-detail');
          }}
        />
      )}
      {currentPage === 'businesses' && (
        <BusinessRegistry
          onSelectBusiness={(id) => {
            setSelectedBusinessId(id);
            setCurrentPage('business-detail');
          }}
        />
      )}
      {currentPage === 'business-detail' && (
        <BusinessDetail
          businessId={selectedBusinessId}
          onBack={() => setCurrentPage('businesses')}
          onSelectPermit={(id) => {
            setSelectedPermitId(id);
            setCurrentPage('permit-detail');
          }}
        />
      )}
      {currentPage === 'permits' && (
        <PermitManagement
          onSelectPermit={(id) => {
            setSelectedPermitId(id);
            setCurrentPage('permit-detail');
          }}
        />
      )}
      {currentPage === 'permit-detail' && (
        <PermitDetail
          permitId={selectedPermitId}
          onBack={() => setCurrentPage('permits')}
          onSelectBusiness={(id) => {
            setSelectedBusinessId(id);
            setCurrentPage('business-detail');
          }}
          onVerifyPermit={handleNavigateToVerify}
        />
      )}
      {currentPage === 'notifications' && <NotificationCenter />}
      {currentPage === 'reports' && <ReportsAnalytics />}
      {currentPage === 'audit' && <AuditLog />}
      {currentPage === 'profile' && <ProfilePage />}
      {currentPage === 'settings' && <SettingsPage />}
    </AdminShell>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppDataProvider>
        <BizPermitAppInner />
      </AppDataProvider>
    </LanguageProvider>
  );
}
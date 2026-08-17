import React, { useState, useEffect } from 'react';
import { BoomerangLanding } from './components/BoomerangLanding';
import AuthPage from './pages/AuthPage';
import AdminShell from './components/AdminShell';
import AdminDashboard from './pages/AdminDashboard';
import BusinessRegistry from './pages/BusinessRegistry';
import BusinessDetail from './pages/BusinessDetail';
import PermitManagement from './pages/PermitManagement';
import PermitDetail from './pages/PermitDetail';
import NotificationCenter from './pages/NotificationCenter';
import AuditLog from './pages/AuditLog';
import ReportsAnalytics from './pages/ReportsAnalytics';
import OwnerPortal from './pages/OwnerPortal';
import QRVerifyPage from './pages/QRVerifyPage';
import SettingsPage from './pages/Settings';
import ProfilePage from './pages/Profile';
import { LanguageProvider } from './contexts/LanguageContext';

type Role = 'admin' | 'clerk' | 'owner' | 'guest';

function AppContent() {
  const [role, setRole] = useState<Role>('guest');
  const [currentPage, setCurrentPage] = useState<string>('landing');
  const [selectedBusinessId, setSelectedBusinessId] = useState<string | null>(null);
  const [selectedPermitId, setSelectedPermitId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string>('');
  // User mock data based on role
  const mockUser = {
    name: role === 'admin' ? 'Lidya Girma' : role === 'clerk' ? 'Kassahun Tadesse' : 'Dawit Bekele',
    role: role === 'admin' ? 'System Admin' : role === 'clerk' ? 'Municipal Clerk' : 'Business Owner',
    email: userEmail  };

  useEffect(() => {
    const path = window.location.pathname;
    if (path.startsWith('/verify/')) {
      setCurrentPage('qr-verify');
    }
  }, []);

  const handleLogin = (userRole: Role, email: string) => {
    setRole(userRole);
    setUserEmail(email);
    setCurrentPage(userRole === 'owner' ? 'owner-portal' : 'dashboard');
  };

  const handleLogout = () => {
    setRole('guest');
    setCurrentPage('landing');
    setSelectedBusinessId(null);
    setSelectedPermitId(null);
  };

  const navigateToBusiness = (id: string) => {
    setSelectedBusinessId(id);
    setCurrentPage('business-detail');
  };

  const navigateToPermit = (id: string) => {
    setSelectedPermitId(id);
    setCurrentPage('permit-detail');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <AdminDashboard onNavigate={setCurrentPage} />;
      case 'businesses': return <BusinessRegistry onSelectBusiness={navigateToBusiness} />;
      case 'business-detail': return selectedBusinessId ? <BusinessDetail businessId={selectedBusinessId} onBack={() => setCurrentPage('businesses')} onSelectPermit={navigateToPermit} /> : <BusinessRegistry onSelectBusiness={navigateToBusiness} />;
      case 'permits': return <PermitManagement onSelectPermit={navigateToPermit} />;
      case 'permit-detail': return selectedPermitId ? <PermitDetail permitId={selectedPermitId} onBack={() => setCurrentPage('permits')} onSelectBusiness={navigateToBusiness} /> : <PermitManagement onSelectPermit={navigateToPermit} />;
      case 'notifications': return <NotificationCenter />;
      case 'reports': return <ReportsAnalytics />;
      case 'audit': return <AuditLog />;
      case 'profile': return <ProfilePage />;
      case 'settings': return <SettingsPage />;
      default: return <AdminDashboard onNavigate={setCurrentPage} />;
    }
  };

  if (currentPage === 'landing') {
    return (
      <BoomerangLanding
        onBookDemo={() => setCurrentPage('login')}
        onNavigateToApp={() => setCurrentPage('login')}
      />
    );
  }

  if (currentPage === 'qr-verify') {
    return <QRVerifyPage />;
  }

  if (role === 'guest' || currentPage === 'login') {
    return (
      <AuthPage
        onLogin={handleLogin}
        onBackToLanding={() => setCurrentPage('landing')}
      />
    );
  }

  if (role === 'owner' || currentPage === 'owner-portal') {
    return <OwnerPortal onLogout={handleLogout} />;
  }

  return (
    <AdminShell 
      currentPage={currentPage.includes('detail') ? (currentPage.startsWith('business') ? 'businesses' : 'permits') : currentPage} 
      onPageChange={(page) => {
        setCurrentPage(page);
        setSelectedBusinessId(null);
        setSelectedPermitId(null);
      }} 
      onLogout={handleLogout}
      user={mockUser}
    >
      {renderPage()}
    </AdminShell>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}



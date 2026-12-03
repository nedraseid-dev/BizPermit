import React, { useState } from 'react';
import {
  LayoutDashboard,
  Building2,
  FileText,
  Bell,
  BarChart3,
  ShieldCheck,
  Settings,
  LogOut,
  Search,
  Languages,
  ChevronDown,
  User,
  QrCode,
  Briefcase,
  ArrowUpRight,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAppData } from '../contexts/AppDataContext';

interface AdminShellProps {
  children: React.ReactNode;
  currentPage: string;
  onPageChange: (page: string) => void;
  onLogout: () => void;
  onSwitchRole?: (role: 'admin' | 'clerk' | 'owner') => void;
  user: { name: string; role: string; email: string; roleKey?: 'admin' | 'clerk' | 'owner' };
}

export default function AdminShell({
  children,
  currentPage,
  onPageChange,
  onLogout,
  onSwitchRole,
  user,
}: AdminShellProps) {
  const { language, setLanguage, t } = useLanguage();
  const { businesses, permits, auditLogs, notifications } = useAppData();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const q = searchQuery.trim().toLowerCase();
  const searchResults =
    q.length > 1
      ? {
          businesses: businesses
            .filter((b) => b.name.toLowerCase().includes(q) || b.tin.includes(q))
            .slice(0, 3),
          permits: permits
            .filter(
              (p) =>
                p.businessName.toLowerCase().includes(q) ||
                p.permitNumber.toLowerCase().includes(q)
            )
            .slice(0, 3),
          logs: auditLogs
            .filter(
              (l) =>
                l.action.toLowerCase().includes(q) || l.target.toLowerCase().includes(q)
            )
            .slice(0, 3),
        }
      : null;

  const navItems = [
    { id: 'dashboard', label: t('dashboard'), icon: LayoutDashboard },
    { id: 'businesses', label: t('businesses'), icon: Building2 },
    { id: 'permits', label: t('permits'), icon: FileText },
    {
      id: 'notifications',
      label: t('notifications'),
      icon: Bell,
      count: notifications.length,
    },
    { id: 'reports', label: t('reports'), icon: BarChart3 },
    { id: 'audit', label: t('audit'), icon: ShieldCheck },
    { id: 'profile', label: t('myProfile'), icon: User },
    { id: 'settings', label: t('settings'), icon: Settings },
  ];

  const activeNavLabel =
    navItems.find((n) => n.id === currentPage)?.label ||
    (currentPage === 'business-detail'
      ? 'Entity Dossier'
      : currentPage === 'permit-detail'
      ? 'Permit Certificate'
      : 'Console');

  return (
    <div className="min-h-screen bg-[#F6F3EC] text-[#1D1612] flex overflow-hidden font-sans">
      {/* Architectural Deep Espresso Sidebar (264px) */}
      <aside className="bg-[#1D1612] border-r border-[#332720] text-[#FAF8F4] w-[264px] shrink-0 flex flex-col justify-between z-40">
        <div>
          {/* Brand Header */}
          <div className="h-16 px-6 border-b border-[#332720] flex items-center justify-between">
            <button
              type="button"
              onClick={() => onPageChange('landing')}
              className="flex items-center gap-2.5 text-base font-display font-semibold tracking-tight text-[#FAF8F4] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="grid grid-cols-3 gap-0.5 w-4 h-3.5" aria-hidden="true">
                <span className="bg-[#FAF8F4] w-1 h-1" />
                <span className="bg-[#FAF8F4] w-1 h-1" />
                <span className="bg-[#E0522D] w-1 h-1" />
                <span className="bg-[#FAF8F4] w-1 h-1" />
                <span className="bg-[#E0522D] w-1 h-1" />
                <span className="bg-[#FAF8F4] w-1 h-1" />
              </span>
              <span>bizpermit</span>
            </button>
            <span className="font-mono text-[10px] text-[#9E8F83]">AACA · 26</span>
          </div>

          {/* Role Switcher Bar */}
          {onSwitchRole && (
            <div className="px-4 pt-4 pb-2 border-b border-[#332720]">
              <p className="text-[10px] font-mono text-[#9E8F83] mb-2 px-1">
                Active Role Context
              </p>
              <div className="grid grid-cols-3 gap-1 bg-[#140F0C] p-1 border border-[#332720]">
                {[
                  { id: 'admin', label: 'Admin' },
                  { id: 'clerk', label: 'Clerk' },
                  { id: 'owner', label: 'Owner' },
                ].map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => onSwitchRole(r.id as 'admin' | 'clerk' | 'owner')}
                    className={`py-1.5 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      (user.roleKey || 'admin') === r.id
                        ? 'bg-[#E0522D] text-white font-semibold'
                        : 'text-[#B8ADA3] hover:text-white'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Primary Navigation */}
          <nav aria-label="Municipal Console Navigation" className="p-3 space-y-0.5">
            {navItems.map((item) => {
              const isActive =
                currentPage === item.id ||
                (item.id === 'businesses' && currentPage === 'business-detail') ||
                (item.id === 'permits' && currentPage === 'permit-detail');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onPageChange(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#2C211B] text-white border border-[#45342B]'
                      : 'text-[#B8ADA3] hover:bg-[#261C17] hover:text-white border border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <item.icon
                      size={16}
                      className={isActive ? 'text-[#E0522D]' : 'text-[#8C7F73]'}
                    />
                    <span>{item.label}</span>
                  </span>
                  {typeof item.count === 'number' && item.count > 0 && (
                    <span className="font-mono text-[10px] text-[#C8BEB4] tabular-nums">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Secondary Utility Links */}
          <div className="px-4 pt-3 border-t border-[#332720] space-y-1">
            <button
              type="button"
              onClick={() => onPageChange('verify')}
              className="w-full flex items-center justify-between px-3 py-2 text-xs text-[#C8BEB4] hover:text-white hover:bg-[#261C17] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="flex items-center gap-2.5">
                <QrCode size={15} className="text-[#E0522D]" />
                <span>Public QR Scanner</span>
              </span>
              <ArrowUpRight size={13} />
            </button>
            <button
              type="button"
              onClick={() => onPageChange('owner')}
              className="w-full flex items-center justify-between px-3 py-2 text-xs text-[#C8BEB4] hover:text-white hover:bg-[#261C17] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="flex items-center gap-2.5">
                <Briefcase size={15} className="text-[#9E8F83]" />
                <span>Business Owner Portal</span>
              </span>
              <ArrowUpRight size={13} />
            </button>
          </div>
        </div>

        {/* Bottom Officer Card */}
        <div className="p-4 border-t border-[#332720] bg-[#17110E]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#2C211B] border border-[#45342B] flex items-center justify-center font-mono text-xs font-semibold text-[#FAF8F4] shrink-0">
              {user.name
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-[#FAF8F4] truncate">{user.name}</p>
              <p className="text-[11px] text-[#9E8F83] truncate">{user.role}</p>
            </div>
            <button
              type="button"
              onClick={onLogout}
              aria-label="Sign out and return to landing"
              className="p-2 text-[#9E8F83] hover:text-white transition-colors cursor-pointer"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden bg-[#F6F3EC]">
        {/* Top Workspace Bar */}
        <header className="h-16 bg-[#FAF8F4] border-b border-[#E2DBD0] px-6 lg:px-8 flex items-center justify-between gap-6 shrink-0 z-30">
          {/* Left Breadcrumb Trail */}
          <div className="flex items-center gap-2 text-xs text-[#6E6258] whitespace-nowrap">
            <button
              type="button"
              onClick={() => onPageChange('landing')}
              className="hover:text-[#1D1612] transition-colors cursor-pointer"
            >
              Addis Ababa Registry
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#1D1612] font-medium">{activeNavLabel}</span>
          </div>

          {/* Center Global Search */}
          <div className="relative max-w-md w-full hidden md:block">
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7D7065]"
              size={15}
            />
            <input
              type="text"
              aria-label="Global municipal search"
              placeholder={t('searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSearchResults(true);
              }}
              onFocus={() => setShowSearchResults(true)}
              className="w-full bg-[#F6F3EC] border border-[#D5CEC2] py-2 pl-9 pr-4 text-xs text-[#1D1612] placeholder:text-[#8C7F73] focus:outline-none focus:border-[#1D1612] transition-colors"
            />

            {showSearchResults && q.length > 1 && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowSearchResults(false)}
                />
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#D5CEC2] shadow-lg p-3 z-50 max-h-[65vh] overflow-y-auto space-y-4">
                  {searchResults?.businesses.length ? (
                    <div>
                      <p className="text-[10px] font-mono text-[#7D7065] mb-1.5 px-2">
                        Registered Entities
                      </p>
                      <div className="space-y-1">
                        {searchResults.businesses.map((b) => (
                          <button
                            key={b.id}
                            type="button"
                            onClick={() => {
                              setShowSearchResults(false);
                              setSearchQuery('');
                              onPageChange('businesses');
                            }}
                            className="w-full flex items-center justify-between p-2 hover:bg-[#F6F3EC] text-left transition-colors cursor-pointer"
                          >
                            <span className="text-xs font-medium text-[#1D1612]">
                              {b.name}
                            </span>
                            <span className="font-mono text-[11px] text-[#6E6258] tabular-nums">
                              TIN {b.tin}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {searchResults?.permits.length ? (
                    <div>
                      <p className="text-[10px] font-mono text-[#7D7065] mb-1.5 px-2">
                        Operational Permits
                      </p>
                      <div className="space-y-1">
                        {searchResults.permits.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => {
                              setShowSearchResults(false);
                              setSearchQuery('');
                              onPageChange('permits');
                            }}
                            className="w-full flex items-center justify-between p-2 hover:bg-[#F6F3EC] text-left transition-colors cursor-pointer"
                          >
                            <span className="text-xs font-medium text-[#1D1612]">
                              {p.businessName}
                            </span>
                            <span className="font-mono text-[11px] text-[#E0522D] tabular-nums">
                              {p.permitNumber}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {!searchResults?.businesses.length &&
                    !searchResults?.permits.length &&
                    !searchResults?.logs.length && (
                      <div className="py-4 text-center text-xs text-[#7D7065]">
                        No matching records for “{searchQuery}”
                      </div>
                    )}
                </div>
              </>
            )}
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F6F3EC] border border-[#D5CEC2] hover:border-[#1D1612] text-xs font-medium text-[#1D1612] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Languages size={14} />
              <span>{language === 'en' ? 'አማርኛ' : 'English'}</span>
            </button>

            <button
              type="button"
              onClick={() => onPageChange('notifications')}
              aria-label="Open Notification Center"
              className="px-3 py-1.5 bg-[#F6F3EC] border border-[#D5CEC2] hover:border-[#1D1612] text-xs font-medium text-[#1D1612] flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Bell size={14} />
              <span className="font-mono tabular-nums">{notifications.length}</span>
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 px-3 py-1.5 bg-[#1D1612] text-[#FAF8F4] text-xs font-medium hover:bg-[#2E231D] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{user.name}</span>
                <ChevronDown size={13} />
              </button>

              {isProfileOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsProfileOpen(false)}
                  />
                  <div className="absolute right-0 mt-1 w-52 bg-white border border-[#D5CEC2] shadow-lg p-1.5 z-50">
                    <button
                      type="button"
                      onClick={() => {
                        setIsProfileOpen(false);
                        onPageChange('profile');
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-[#1D1612] hover:bg-[#F6F3EC] flex items-center gap-2.5 cursor-pointer"
                    >
                      <User size={14} className="text-[#6E6258]" />
                      <span>{t('accountProfile')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsProfileOpen(false);
                        onPageChange('settings');
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-[#1D1612] hover:bg-[#F6F3EC] flex items-center gap-2.5 cursor-pointer"
                    >
                      <Settings size={14} className="text-[#6E6258]" />
                      <span>{t('systemSettings')}</span>
                    </button>
                    <div className="my-1 border-t border-[#E2DBD0]" />
                    <button
                      type="button"
                      onClick={() => {
                        setIsProfileOpen(false);
                        onLogout();
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-[#DC2626] hover:bg-[#FEF2F2] flex items-center gap-2.5 cursor-pointer"
                    >
                      <LogOut size={14} />
                      <span>{t('logout')}</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Scrollable Main Content Viewport */}
        <main className="flex-1 overflow-y-auto px-6 lg:px-10 py-8">
          <div className="max-w-[1280px] mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
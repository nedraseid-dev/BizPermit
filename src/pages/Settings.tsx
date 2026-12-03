import React, { useState } from 'react';
import {
  Settings,
  Shield,
  Bell,
  Languages,
  Database,
  Globe,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function SettingsPage() {
  const { t, language, setLanguage } = useLanguage();
  const [activeTab, setActiveTab] = useState('General Information');
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [notifToggles, setNotifToggles] = useState({
    expiring: true,
    registration: true,
    audit: false,
    updates: true,
  });
  const [savedBanner, setSavedBanner] = useState('');

  const tabs = [
    { label: t('generalInformation'), key: 'General Information', icon: Settings },
    { label: t('securityAndAuth'), key: 'Security & Auth', icon: Shield },
    { label: t('notificationsSettings'), key: 'Notifications', icon: Bell },
    { label: t('systemBackup'), key: 'System Backup', icon: Database },
    { label: t('cloudIntegration'), key: 'Cloud Integration', icon: Globe },
  ];

  const handleSavePreferences = () => {
    setSavedBanner('Municipal configuration and security parameters saved.');
    setTimeout(() => setSavedBanner(''), 3500);
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="pb-6 border-b border-[#E2DBD0]">
        <h1 className="text-3xl font-display font-light text-[#1D1612] tracking-tight">
          {t('settings')}
        </h1>
        <p className="text-xs text-[#6E6258] mt-1">{t('configurePreferences')}</p>
      </div>

      {savedBanner && (
        <div
          role="status"
          className="p-3 bg-[#F0FDF4] border border-[#BBF7D0] text-xs text-[#16A34A]"
        >
          {savedBanner}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-3 space-y-1">
          {tabs.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setActiveTab(item.key)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-medium transition-colors cursor-pointer ${
                activeTab === item.key
                  ? 'bg-[#1D1612] text-white font-semibold'
                  : 'bg-[#FAF8F4] border border-[#D5CEC2] text-[#4A4039] hover:border-[#1D1612]'
              }`}
            >
              <item.icon size={15} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="lg:col-span-9 bg-[#FAF8F4] border border-[#D5CEC2] p-6 sm:p-8 space-y-8">
          {activeTab === 'General Information' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-base font-display font-semibold text-[#1D1612]">
                  {t('systemLanguage')}
                </h2>
                <p className="text-xs text-[#6E6258] mt-0.5">
                  {t('chooseLanguage')}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`p-5 border text-left transition-colors cursor-pointer ${
                    language === 'en'
                      ? 'bg-[#1D1612] text-white border-[#1D1612]'
                      : 'bg-white text-[#1D1612] border-[#D5CEC2] hover:border-[#1D1612]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-base font-display font-semibold">
                      English
                    </span>
                    <Languages size={16} />
                  </div>
                  <p className="text-xs opacity-75 mt-1">
                    International Administrative Standard
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setLanguage('am')}
                  className={`p-5 border text-left transition-colors cursor-pointer ${
                    language === 'am'
                      ? 'bg-[#1D1612] text-white border-[#1D1612]'
                      : 'bg-white text-[#1D1612] border-[#D5CEC2] hover:border-[#1D1612]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-base font-display font-semibold">
                      አማርኛ (Amharic)
                    </span>
                    <Languages size={16} />
                  </div>
                  <p className="text-xs opacity-75 mt-1">
                    Federal Democratic Republic Official Language
                  </p>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'Security & Auth' && (
            <div className="space-y-4">
              <h2 className="text-base font-display font-semibold text-[#1D1612] pb-3 border-b border-[#E2DBD0]">
                {t('securityAndAuth')}
              </h2>
              <div className="p-4 bg-white border border-[#E2DBD0] flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#1D1612]">
                    Two-Factor Authentication (Fayda OTP)
                  </p>
                  <p className="text-[11px] text-[#6E6258] mt-0.5">
                    Require cryptographic hardware token or SMS code for permit issuance
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                  className={`px-3 py-1.5 text-xs font-mono cursor-pointer ${
                    twoFactorEnabled
                      ? 'bg-[#16A34A] text-white'
                      : 'bg-[#EFECE4] text-[#6E6258]'
                  }`}
                >
                  {twoFactorEnabled ? 'ENABLED' : 'DISABLED'}
                </button>
              </div>
            </div>
          )}

          {activeTab === 'Notifications' && (
            <div className="space-y-4">
              <h2 className="text-base font-display font-semibold text-[#1D1612] pb-3 border-b border-[#E2DBD0]">
                Automated Alert Triggers
              </h2>
              {[
                {
                  key: 'expiring' as const,
                  label: t('permitExpiring'),
                  desc: 'Trigger Telegram & SMS alerts 30 days prior to expiration',
                },
                {
                  key: 'registration' as const,
                  label: t('newRegistration'),
                  desc: 'Notify Woreda clerk desk upon new TIN dossier submission',
                },
                {
                  key: 'audit' as const,
                  label: t('auditAlerts'),
                  desc: 'Immediate alert when an operational license is suspended or revoked',
                },
                {
                  key: 'updates' as const,
                  label: t('systemUpdates'),
                  desc: 'Monthly registry synchronization bulletins',
                },
              ].map((item) => (
                <div
                  key={item.key}
                  className="p-4 bg-white border border-[#E2DBD0] flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#1D1612]">
                      {item.label}
                    </p>
                    <p className="text-[11px] text-[#6E6258] mt-0.5">{item.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setNotifToggles({
                        ...notifToggles,
                        [item.key]: !notifToggles[item.key],
                      })
                    }
                    className={`px-3 py-1.5 text-xs font-mono cursor-pointer ${
                      notifToggles[item.key]
                        ? 'bg-[#1D1612] text-white'
                        : 'bg-[#EFECE4] text-[#6E6258]'
                    }`}
                  >
                    {notifToggles[item.key] ? 'ON' : 'OFF'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'System Backup' && (
            <div className="space-y-4">
              <h2 className="text-base font-display font-semibold text-[#1D1612] pb-3 border-b border-[#E2DBD0]">
                {t('systemBackup')}
              </h2>
              <div className="p-5 bg-white border border-[#E2DBD0] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-[#16A34A]" />
                  <div>
                    <p className="text-xs font-semibold text-[#1D1612]">
                      {t('protectionActive')}
                    </p>
                    <p className="text-[11px] text-[#6E6258] mt-0.5">
                      Last automated snapshot completed 4 hours ago (1.2 GB)
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleSavePreferences}
                  className="px-4 py-2 bg-[#1D1612] text-white text-xs font-medium cursor-pointer"
                >
                  {t('manualSync')}
                </button>
              </div>
            </div>
          )}

          {activeTab === 'Cloud Integration' && (
            <div className="space-y-4">
              <h2 className="text-base font-display font-semibold text-[#1D1612] pb-3 border-b border-[#E2DBD0]">
                Federal & Municipal Interoperability Gateways
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    name: 'Federal Revenue Authority',
                    status: 'Connected',
                    desc: 'Real-time 10-digit TIN tax clearance verification',
                  },
                  {
                    name: 'Fayda National Digital ID',
                    status: 'Connected',
                    desc: 'Biometric owner identity verification',
                  },
                  {
                    name: 'Ministry of Trade & Regional Integration',
                    status: 'Connected',
                    desc: 'National commercial registry index sync',
                  },
                  {
                    name: 'AACA Telegram & SMS Gateway',
                    status: 'Connected',
                    desc: 'Automated 30-day renewal notification dispatch',
                  },
                ].map((gw) => (
                  <div
                    key={gw.name}
                    className="p-4 bg-white border border-[#E2DBD0] space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#1D1612]">
                        {gw.name}
                      </span>
                      <span className="font-mono text-[11px] text-[#16A34A]">
                        {gw.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#6E6258]">{gw.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-6 border-t border-[#E2DBD0] flex justify-end">
            <button
              type="button"
              onClick={handleSavePreferences}
              className="px-5 py-2.5 bg-[#E0522D] hover:bg-[#C84320] text-white text-xs font-medium transition-colors cursor-pointer"
            >
              Save Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
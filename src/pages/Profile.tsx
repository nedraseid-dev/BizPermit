import React, { useState } from 'react';
import {
  User,
  Mail,
  MapPin,
  Shield,
  Clock,
  Edit3,
  CheckCircle2,
  Phone,
  Briefcase,
  Globe,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function ProfilePage() {
  const { t } = useLanguage();
  const [isEditing, setIsEditing] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');
  const [profileData, setProfileData] = useState({
    name: 'Lidya Girma',
    role: 'Senior Compliance Officer',
    email: 'l.girma@aaca.gov.et',
    phone: '+251 911 223 344',
    district: 'Bole Sub-City',
    office: 'Woreda 03 Municipal Office',
    employeeId: 'AACA-OFF-2024-0012',
    joinDate: '12 March 2022',
    bio: 'Public administration specialist overseeing digital commercial licensing, TIN verification compliance, and field inspection enforcement across Bole Sub-City.',
  });

  const handleSave = () => {
    setIsEditing(false);
    setSavedNotice('Officer profile credentials updated in municipal directory.');
    setTimeout(() => setSavedNotice(''), 3500);
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2DBD0]">
        <div>
          <p className="text-xs text-[#6E6258]">{t('dashboard')} / Officer Dossier</p>
          <h1 className="text-3xl font-display font-light text-[#1D1612] tracking-tight mt-0.5">
            {t('identityProfile')}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
          className={`px-4 py-2.5 text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer ${
            isEditing
              ? 'bg-[#16A34A] text-white'
              : 'bg-[#1D1612] hover:bg-[#E0522D] text-white'
          }`}
        >
          {isEditing ? (
            <>
              <CheckCircle2 size={14} />
              <span>{t('saveChanges')}</span>
            </>
          ) : (
            <>
              <Edit3 size={14} />
              <span>{t('editProfile')}</span>
            </>
          )}
        </button>
      </div>

      {savedNotice && (
        <div
          role="status"
          className="p-3 bg-[#F0FDF4] border border-[#BBF7D0] text-xs text-[#16A34A]"
        >
          {savedNotice}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Identity Summary */}
        <div className="lg:col-span-4 bg-[#FAF8F4] border border-[#D5CEC2] p-6 space-y-6">
          <div className="flex items-center gap-4 pb-5 border-b border-[#E2DBD0]">
            <div className="w-14 h-14 bg-[#23120B] text-[#FAF8F4] font-mono text-lg font-bold flex items-center justify-center">
              LG
            </div>
            <div>
              <h2 className="text-lg font-display font-semibold text-[#1D1612]">
                {profileData.name}
              </h2>
              <p className="text-xs text-[#E0522D] font-medium">
                {profileData.role}
              </p>
              <p className="font-mono text-[11px] text-[#7D7065] mt-0.5">
                {profileData.employeeId}
              </p>
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between py-1.5 border-b border-[#EFECE4]">
              <span className="text-[#6E6258] flex items-center gap-2">
                <Shield size={13} />
                <span>{t('clearanceLevel')}</span>
              </span>
              <span className="font-mono font-semibold text-[#1D1612]">
                Level 4 · Municipal Admin
              </span>
            </div>
            <div className="flex items-center justify-between py-1.5">
              <span className="text-[#6E6258] flex items-center gap-2">
                <Clock size={13} />
                <span>{t('activeSince')}</span>
              </span>
              <span className="font-mono text-[#1D1612]">{profileData.joinDate}</span>
            </div>
          </div>
        </div>

        {/* Right Editable Particulars */}
        <div className="lg:col-span-8 bg-[#FAF8F4] border border-[#D5CEC2] p-6 sm:p-8 space-y-6">
          <h3 className="text-base font-display font-semibold text-[#1D1612] pb-3 border-b border-[#E2DBD0]">
            {t('personalParticulars')} & {t('jurisdictionalDetail')}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                label: t('fullName'),
                value: profileData.name,
                key: 'name',
                icon: User,
              },
              {
                label: t('designationRole'),
                value: profileData.role,
                key: 'role',
                icon: Briefcase,
              },
              {
                label: t('officialEmail'),
                value: profileData.email,
                key: 'email',
                icon: Mail,
              },
              {
                label: t('contactNumber'),
                value: profileData.phone,
                key: 'phone',
                icon: Phone,
              },
              {
                label: t('primarySubCity'),
                value: profileData.district,
                key: 'district',
                icon: MapPin,
              },
              {
                label: t('stationOffice'),
                value: profileData.office,
                key: 'office',
                icon: Globe,
              },
            ].map((field) => (
              <div key={field.key}>
                <label className="block text-xs font-medium text-[#6E6258] mb-1">
                  {field.label}
                </label>
                <div className="flex items-center gap-2.5 bg-white border border-[#D5CEC2] px-3 py-2">
                  <field.icon size={14} className="text-[#7D7065] shrink-0" />
                  <input
                    type="text"
                    disabled={!isEditing}
                    value={field.value}
                    onChange={(e) =>
                      setProfileData({
                        ...profileData,
                        [field.key]: e.target.value,
                      })
                    }
                    className="w-full text-xs text-[#1D1612] bg-transparent focus:outline-none disabled:text-[#4A4039]"
                  />
                </div>
              </div>
            ))}
          </div>

          <div>
            <label className="block text-xs font-medium text-[#6E6258] mb-1">
              {t('professionalNarrative')}
            </label>
            <textarea
              rows={3}
              disabled={!isEditing}
              value={profileData.bio}
              onChange={(e) =>
                setProfileData({ ...profileData, bio: e.target.value })
              }
              className="w-full bg-white border border-[#D5CEC2] p-3 text-xs text-[#1D1612] leading-relaxed focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
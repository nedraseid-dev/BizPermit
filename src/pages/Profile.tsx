import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  MapPin, 
  Shield, 
  Clock, 
  Camera, 
  Edit3, 
  CheckCircle2, 
  Phone, 
  Briefcase,
  Globe,
  Award
} from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';

export default function ProfilePage() {
  const { t } = useLanguage();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'Lidya Girma',
    role: 'Senior Compliance Officer',
    email: 'l.girma@aaca.gov.et',
    phone: '+251 911 223 344',
    district: 'Bole Sub-City',
    office: 'Woreda 03 Municipal Office',
    employeeId: 'AACA-OFF-2024-0012',
    joinDate: '12 March 2022',
    bio: 'Dedicated public servant with 5+ years of experience in municipal regulatory compliance and business licensing. Focused on streamlining digital transformation for Addis Ababa City.'
  });

  const handleSave = () => {
    setIsEditing(false);
    // Simulate save
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
           <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
              <span>{t('dashboard')}</span>
              <span className="w-1 h-1 bg-slate-200 rounded-full" />
              <span className="text-blue-500">My Profile</span>
           </div>
           <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Identity Profile</h1>
        </div>
        <button 
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all cursor-pointer shadow-lg ${
            isEditing ? 'bg-emerald-600 text-white shadow-emerald-500/20 hover:bg-emerald-700' : 'bg-slate-900 text-white shadow-slate-900/20 hover:bg-slate-800'
          }`}
        >
          {isEditing ? <><CheckCircle2 size={16} /> Save Changes</> : <><Edit3 size={16} /> Edit Profile</>}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-[40px] border border-slate-200 p-8 shadow-sm text-center relative overflow-hidden">
             <div className="absolute top-0 inset-x-0 h-32 bg-slate-900" />
             <div className="relative z-10 pt-12">
                <div className="relative inline-block group">
                   <div className="w-32 h-32 rounded-[32px] bg-white p-1 border-4 border-white shadow-xl overflow-hidden mb-6 mx-auto">
                      <div className="w-full h-full bg-blue-50 text-blue-600 flex items-center justify-center text-4xl font-black rounded-[24px]">
                        L
                      </div>
                   </div>
                   <button className="absolute bottom-4 right-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center border-4 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform">
                      <Camera size={16} />
                   </button>
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{profileData.name}</h3>
                <p className="text-sm font-bold text-blue-600 uppercase tracking-widest mt-1">{profileData.role}</p>
                
                <div className="mt-8 flex items-center justify-center gap-2">
                   <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-100 italic">SYSTEM_VERIFIED</span>
                </div>
             </div>

             <div className="mt-12 space-y-4 pt-8 border-t border-slate-50">
                <div className="flex items-center gap-3 text-left">
                   <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                      <Shield size={18} />
                   </div>
                   <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Clearance Level</p>
                      <p className="text-sm font-bold text-slate-700">Level 4 (Municipal Admin)</p>
                   </div>
                </div>
                <div className="flex items-center gap-3 text-left">
                   <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                      <Clock size={18} />
                   </div>
                   <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Since</p>
                      <p className="text-sm font-bold text-slate-700">{profileData.joinDate}</p>
                   </div>
                </div>
             </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-[32px] p-8 text-white relative overflow-hidden shadow-xl shadow-blue-500/20">
             <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
             <div className="relative z-10 space-y-6">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
                   <Award size={24} />
                </div>
                <div>
                   <h4 className="text-xl font-bold italic tracking-tight">Merit Achievement</h4>
                   <p className="text-sm font-medium text-blue-100 opacity-80 mt-2 leading-relaxed">Recognized for Excellence in Public Service (Q1 2024)</p>
                </div>
                <div className="pt-2">
                   <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                      <div className="h-full bg-white w-3/4" />
                   </div>
                   <p className="text-[10px] font-black uppercase tracking-widest mt-2">Next Rank: Compliance Supervisor</p>
                </div>
             </div>
          </div>
        </div>

        {/* Form Area */}
        <div className="lg:col-span-2 space-y-8">
           <div className="bg-white rounded-[40px] border border-slate-200 p-10 shadow-sm space-y-10">
              <section className="space-y-6">
                 <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <User size={12} /> Personal Particulars
                 </h4>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <ProfileField 
                      label="Full Legal Name" 
                      value={profileData.name} 
                      isEditing={isEditing} 
                      onChange={(v) => setProfileData({...profileData, name: v})}
                      icon={User}
                    />
                    <ProfileField 
                      label="Designation Role" 
                      value={profileData.role} 
                      isEditing={isEditing} 
                      onChange={(v) => setProfileData({...profileData, role: v})}
                      icon={Briefcase}
                    />
                    <ProfileField 
                      label="Official Email" 
                      value={profileData.email} 
                      isEditing={isEditing} 
                      onChange={(v) => setProfileData({...profileData, email: v})}
                      icon={Mail}
                    />
                    <ProfileField 
                      label="Contact Number" 
                      value={profileData.phone} 
                      isEditing={isEditing} 
                      onChange={(v) => setProfileData({...profileData, phone: v})}
                      icon={Phone}
                    />
                 </div>
              </section>

              <section className="space-y-6">
                 <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <MapPin size={12} /> Jurisdictional Detail
                 </h4>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <ProfileField 
                      label="Primary Sub-City" 
                      value={profileData.district} 
                      isEditing={isEditing} 
                      onChange={(v) => setProfileData({...profileData, district: v})}
                      icon={MapPin}
                    />
                    <ProfileField 
                      label="Station Office" 
                      value={profileData.office} 
                      isEditing={isEditing} 
                      onChange={(v) => setProfileData({...profileData, office: v})}
                      icon={Globe}
                    />
                 </div>
              </section>

              <section className="space-y-6">
                 <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Edit3 size={12} /> Professional Narrative
                 </h4>
                 {isEditing ? (
                   <textarea 
                     value={profileData.bio}
                     onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                     className="w-full bg-slate-50 border border-slate-200 rounded-3xl p-6 text-sm font-medium text-slate-700 min-h-[150px] focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500"
                   />
                 ) : (
                   <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 italic text-sm text-slate-600 leading-loose">
                      "{profileData.bio}"
                   </div>
                 )}
              </section>

              {isEditing && (
                <div className="pt-4 flex justify-end gap-4">
                   <button 
                    onClick={() => setIsEditing(false)}
                    className="px-8 py-3 bg-slate-50 text-slate-500 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-100 transition-all cursor-pointer"
                   >
                      Discard
                   </button>
                   <button 
                    onClick={handleSave}
                    className="px-8 py-3 bg-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 cursor-pointer"
                   >
                      Update Database
                   </button>
                </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
}

function ProfileField({ label, value, isEditing, onChange, icon: Icon }: any) {
  return (
    <div className="space-y-2">
       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{label}</label>
       <div className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${
         isEditing ? 'bg-white border-blue-200 focus-within:ring-4 focus-within:ring-blue-500/10 focus-within:border-blue-500' : 'bg-slate-50 border-slate-100'
       }`}>
          <Icon size={16} className={isEditing ? 'text-blue-500' : 'text-slate-400'} />
          <input 
            type="text" 
            value={value} 
            disabled={!isEditing}
            onChange={(e) => onChange(e.target.value)}
            className="w-full bg-transparent text-sm font-bold text-slate-900 border-none p-0 focus:ring-0 placeholder:text-slate-300 disabled:text-slate-600"
          />
       </div>
    </div>
  );
}


import React, { useState, useEffect } from 'react';
import { User, Shield, Mail, School, Target, Bell, Globe, Save } from 'lucide-react';
import { t } from '../services/translations';
import { Language, UserProfile } from '../types';

interface NeuralIdentityProps {
  lang: Language;
}

const defaultProfile: UserProfile = {
  name: 'Student User',
  username: 'student_99',
  email: 'student@ilmsohili.uz',
  bio: 'Aiming for 1550+. Future MIT Engineer.',
  avatar: '🤖',
  targetUniversity: 'MIT',
  targetScore: 1550
};

export const NeuralIdentity: React.FC<NeuralIdentityProps> = ({ lang }) => {
  // 10^40 FIX: Robust hydration of profile data
  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('user_profile');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn("Failed to load profile", e);
    }
    return defaultProfile;
  });

  const [saving, setSaving] = useState(false);

  // Auto-save effect logic with slight debounce to prevent thrashing
  useEffect(() => {
    const handler = setTimeout(() => {
      localStorage.setItem('user_profile', JSON.stringify(profile));
    }, 500);
    return () => clearTimeout(handler);
  }, [profile]);

  const handleSave = () => {
    setSaving(true);
    localStorage.setItem('user_profile', JSON.stringify(profile));
    setTimeout(() => setSaving(false), 1500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-in fade-in duration-700">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center justify-center gap-3">
          <User className="w-10 h-10 text-cyber" />
          {t(lang, 'profile_title')}
        </h1>
        <p className="text-gray-400">{t(lang, 'profile_desc')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Avatar Card */}
        <div className="md:col-span-1">
          <div className="bg-deep-panel rounded-3xl border border-deep-border p-6 flex flex-col items-center relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-cyber shadow-[0_0_10px_#00f0ff]"></div>
             
             <div className="w-32 h-32 rounded-full bg-black border-2 border-cyber flex items-center justify-center text-6xl mb-6 shadow-[0_0_20px_rgba(0,240,255,0.2)]">
               {profile.avatar}
             </div>
             
             <h2 className="text-xl font-bold text-white">{profile.username}</h2>
             <span className="text-xs text-cyber font-mono uppercase tracking-widest mb-6">Level 12 • Scholar</span>

             <div className="w-full space-y-4">
                <div className="bg-black/40 p-3 rounded-lg flex justify-between items-center">
                   <span className="text-gray-500 text-xs uppercase">XP</span>
                   <span className="text-white font-mono font-bold">12,450</span>
                </div>
                <div className="bg-black/40 p-3 rounded-lg flex justify-between items-center">
                   <span className="text-gray-500 text-xs uppercase">Streak</span>
                   <span className="text-orange-500 font-mono font-bold">🔥 14 Days</span>
                </div>
             </div>
          </div>
        </div>

        {/* Settings Form */}
        <div className="md:col-span-2 space-y-6">
           <div className="bg-deep-panel rounded-3xl border border-deep-border p-8 relative">
              <div className="grid grid-cols-1 gap-6">
                 <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Display Name</label>
                    <div className="relative">
                       <User className="absolute left-4 top-3.5 w-4 h-4 text-gray-500" />
                       <input 
                         type="text" 
                         value={profile.name}
                         onChange={(e) => setProfile({...profile, name: e.target.value})}
                         className="w-full bg-black/50 border border-deep-border rounded-xl py-3 pl-10 pr-4 text-white focus:border-cyber outline-none transition-colors"
                       />
                    </div>
                 </div>

                 <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Bio / Mission</label>
                    <textarea 
                       value={profile.bio}
                       onChange={(e) => setProfile({...profile, bio: e.target.value})}
                       className="w-full bg-black/50 border border-deep-border rounded-xl py-3 px-4 text-white focus:border-cyber outline-none transition-colors h-24"
                    />
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Target Uni</label>
                       <div className="relative">
                          <School className="absolute left-4 top-3.5 w-4 h-4 text-gray-500" />
                          <input 
                            type="text" 
                            value={profile.targetUniversity}
                            onChange={(e) => setProfile({...profile, targetUniversity: e.target.value})}
                            className="w-full bg-black/50 border border-deep-border rounded-xl py-3 pl-10 pr-4 text-white focus:border-cyber outline-none transition-colors"
                          />
                       </div>
                    </div>
                    <div>
                       <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Target Score</label>
                       <div className="relative">
                          <Target className="absolute left-4 top-3.5 w-4 h-4 text-cyber" />
                          <input 
                            type="number" 
                            value={profile.targetScore}
                            onChange={(e) => setProfile({...profile, targetScore: Number(e.target.value)})}
                            className="w-full bg-black/50 border border-deep-border rounded-xl py-3 pl-10 pr-4 text-white focus:border-cyber outline-none transition-colors font-mono font-bold"
                          />
                       </div>
                    </div>
                 </div>

                 <div className="pt-6 border-t border-deep-border">
                    <h3 className="text-white font-bold mb-4 flex items-center"><Shield className="w-5 h-5 mr-2 text-cyber" /> Security & Notifications</h3>
                    <div className="space-y-3">
                       <div className="flex items-center justify-between p-3 bg-black/30 rounded-lg">
                          <div className="flex items-center text-gray-400 text-sm"><Mail className="w-4 h-4 mr-3" /> Email Notifications</div>
                          <div className="w-10 h-5 bg-cyber/20 rounded-full relative cursor-pointer"><div className="absolute right-0.5 top-0.5 w-4 h-4 bg-cyber rounded-full"></div></div>
                       </div>
                       <div className="flex items-center justify-between p-3 bg-black/30 rounded-lg">
                          <div className="flex items-center text-gray-400 text-sm"><Bell className="w-4 h-4 mr-3" /> Study Reminders</div>
                          <div className="w-10 h-5 bg-cyber/20 rounded-full relative cursor-pointer"><div className="absolute right-0.5 top-0.5 w-4 h-4 bg-cyber rounded-full"></div></div>
                       </div>
                    </div>
                 </div>

                 <div className="mt-4">
                    <button 
                      onClick={handleSave}
                      className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-cyber transition-all flex items-center justify-center gap-2"
                    >
                      {saving ? 'Updating...' : <><Save className="w-4 h-4" /> {t(lang, 'save_changes')}</>}
                    </button>
                 </div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

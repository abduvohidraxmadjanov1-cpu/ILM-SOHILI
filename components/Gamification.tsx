
import React, { useState, useEffect } from 'react';
import { Trophy, Medal, Star, Shield, Crown, Flame } from 'lucide-react';
import { t } from '../services/translations';
import { Language, Achievement, LeaderboardUser } from '../types';

interface GamificationProps {
  lang: Language;
}

const leaderboardData: LeaderboardUser[] = [
  { rank: 1, name: 'Azizbek K.', xp: 15420, avatar: '👑', isCurrentUser: false },
  { rank: 2, name: 'Sarah J.', xp: 14900, avatar: '🚀', isCurrentUser: false },
  { rank: 3, name: 'Student_99', xp: 12500, avatar: '🤖', isCurrentUser: true }, // Current User
  { rank: 4, name: 'Dmitry V.', xp: 11200, avatar: '🧠', isCurrentUser: false },
  { rank: 5, name: 'Malika R.', xp: 10850, avatar: '⭐', isCurrentUser: false },
];

const achievementsList: Achievement[] = [
  { id: '1', title: 'Early Riser', description: 'Complete a lesson before 8 AM', icon: '🌅', unlocked: true, progress: 100 },
  { id: '2', title: 'Math Whiz', description: 'Score 100% on Algebra module', icon: '➗', unlocked: true, progress: 100 },
  { id: '3', title: 'Streak Master', description: 'Study for 7 days in a row', icon: '🔥', unlocked: false, progress: 70 },
  { id: '4', title: 'Speed Demon', description: 'Answer 5 questions under 30s', icon: '⚡', unlocked: false, progress: 20 },
];

export const Gamification: React.FC<GamificationProps> = ({ lang }) => {
  // Persist User XP
  const [userXp, setUserXp] = useState(() => {
     return parseInt(localStorage.getItem('user_xp') || '12500');
  });

  useEffect(() => {
    localStorage.setItem('user_xp', userXp.toString());
  }, [userXp]);

  // Merge dynamic XP into leaderboard
  const dynamicLeaderboard = leaderboardData.map(u => 
     u.isCurrentUser ? { ...u, xp: userXp } : u
  ).sort((a, b) => b.xp - a.xp).map((u, i) => ({ ...u, rank: i + 1 }));

  const currentUser = dynamicLeaderboard.find(u => u.isCurrentUser);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
      
      {/* User Stats Hero */}
      <div className="relative mb-12 p-8 rounded-3xl border border-cyber/30 overflow-hidden bg-deep-panel">
         <div className="absolute inset-0 bg-gradient-to-r from-cyber/10 to-purple-500/10 opacity-50"></div>
         <div className="absolute -right-20 -top-20 w-64 h-64 bg-cyber/20 rounded-full blur-[80px]"></div>
         
         <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
               <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-cyber to-purple-600 p-[2px] shadow-[0_0_20px_rgba(0,240,255,0.4)]">
                 <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-4xl">
                    🤖
                 </div>
               </div>
               <div>
                 <div className="text-cyber font-bold tracking-widest text-xs uppercase mb-1">Level 12 • Scholar</div>
                 <h2 className="text-3xl font-bold text-white">Student_99</h2>
                 <div className="mt-3 w-48 md:w-64 h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-cyber w-[75%] shadow-[0_0_10px_#00f0ff]"></div>
                 </div>
                 <div className="text-xs text-gray-400 mt-1">2,450 / 3,000 XP to Level 13</div>
               </div>
            </div>

            <div className="flex gap-4">
               <div className="bg-black/40 backdrop-blur border border-white/10 p-4 rounded-xl text-center min-w-[100px]">
                  <Trophy className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">#{currentUser?.rank}</div>
                  <div className="text-xs text-gray-500">{t(lang, 'current_rank')}</div>
               </div>
               <div className="bg-black/40 backdrop-blur border border-white/10 p-4 rounded-xl text-center min-w-[100px]">
                  <Star className="w-6 h-6 text-cyber mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">{userXp.toLocaleString()}</div>
                  <div className="text-xs text-gray-500">{t(lang, 'total_xp')}</div>
               </div>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Leaderboard */}
        <div className="lg:col-span-2 bg-deep-panel rounded-3xl border border-deep-border overflow-hidden">
           <div className="p-6 border-b border-deep-border flex justify-between items-center bg-gradient-to-r from-deep-panel to-deep-border/20">
              <h3 className="text-xl font-bold text-white flex items-center">
                 <Crown className="w-5 h-5 text-yellow-400 mr-3" />
                 {t(lang, 'rankings_title')}
              </h3>
              <span className="text-xs font-mono text-cyber px-2 py-1 bg-cyber/10 rounded border border-cyber/20">GLOBAL ELITE</span>
           </div>
           <div className="divide-y divide-deep-border">
              {dynamicLeaderboard.map((user) => (
                <div key={user.rank} className={`flex items-center p-5 hover:bg-white/5 transition-colors ${user.isCurrentUser ? 'bg-cyber/5 border-l-4 border-cyber' : 'border-l-4 border-transparent'}`}>
                   <div className={`w-8 font-bold text-lg ${user.rank === 1 ? 'text-yellow-400' : user.rank === 2 ? 'text-gray-300' : user.rank === 3 ? 'text-amber-600' : 'text-gray-500'}`}>
                      {user.rank}
                   </div>
                   <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-lg mr-4">
                      {user.avatar}
                   </div>
                   <div className="flex-1">
                      <div className={`font-bold ${user.isCurrentUser ? 'text-cyber' : 'text-white'}`}>{user.name}</div>
                      <div className="text-xs text-gray-500">Global Elite League</div>
                   </div>
                   <div className="font-mono text-cyber font-bold">
                      {user.xp.toLocaleString()} XP
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* Achievements */}
        <div className="bg-deep-panel rounded-3xl border border-deep-border overflow-hidden">
           <div className="p-6 border-b border-deep-border bg-gradient-to-r from-deep-panel to-deep-border/20">
              <h3 className="text-xl font-bold text-white flex items-center">
                 <Medal className="w-5 h-5 text-purple-400 mr-3" />
                 {t(lang, 'achievements')}
              </h3>
           </div>
           <div className="p-6 space-y-6">
              {achievementsList.map((ach) => (
                 <div key={ach.id} className={`relative p-4 rounded-xl border ${ach.unlocked ? 'border-cyber/30 bg-cyber/5' : 'border-gray-800 bg-black/40 grayscale opacity-70'} transition-all group hover:scale-[1.02]`}>
                    <div className="flex items-start gap-4">
                       <div className="text-3xl filter drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]">{ach.icon}</div>
                       <div className="flex-1">
                          <h4 className={`font-bold text-sm mb-1 ${ach.unlocked ? 'text-white' : 'text-gray-500'}`}>{ach.title}</h4>
                          <p className="text-xs text-gray-400 mb-3">{ach.description}</p>
                          <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                             <div className={`h-full ${ach.unlocked ? 'bg-gradient-to-r from-cyber to-purple-500' : 'bg-gray-600'}`} style={{ width: `${ach.progress}%` }}></div>
                          </div>
                       </div>
                    </div>
                    {ach.unlocked && <div className="absolute top-2 right-2 text-cyber"><Shield className="w-4 h-4 fill-cyber" /></div>}
                 </div>
              ))}
           </div>
        </div>

      </div>
    </div>
  );
};

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, Tooltip } from 'recharts';
import { Play, FileText, Award, Lock, Zap } from 'lucide-react';
import { t } from '../services/translations';
import { Language } from '../types';

const data01 = [
  { name: 'Mastered', value: 400 },
  { name: 'Learning', value: 300 },
  { name: 'Not Started', value: 300 },
];

const activityData = [
  { name: 'M', hours: 2 },
  { name: 'T', hours: 1.5 },
  { name: 'W', hours: 3 },
  { name: 'T', hours: 1 },
  { name: 'F', hours: 4 },
  { name: 'S', hours: 5 },
  { name: 'S', hours: 2 },
];

const COLORS = ['#00f0ff', '#004a52', '#1f1f1f'];

interface DashboardProps {
  onStartPractice: () => void;
  onStartMock: () => void;
  lang: Language;
}

export const Dashboard: React.FC<DashboardProps> = ({ onStartPractice, onStartMock, lang }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <h1 className="text-3xl font-bold text-white mb-2">{t(lang, 'welcome_back')}</h1>
      <p className="text-gray-400 mb-8">{t(lang, 'exam_countdown')} <span className="text-cyber font-bold text-xl drop-shadow-[0_0_8px_rgba(0,240,255,0.8)]">1450+</span>.</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Progress Card */}
        <div className="bg-deep-panel p-6 rounded-2xl border border-deep-border shadow-lg hover:shadow-[0_0_20px_rgba(0,240,255,0.05)] transition-shadow">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <Award className="w-5 h-5 mr-2 text-cyber" />
            {t(lang, 'skill_mastery')}
          </h3>
          <div className="h-48 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data01}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {data01.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-bold text-white">40%</span>
              <span className="text-xs text-gray-500">Total</span>
            </div>
          </div>
          <div className="flex justify-center gap-4 mt-2 text-xs text-gray-400">
            <div className="flex items-center"><div className="w-2 h-2 rounded-full bg-cyber mr-2 shadow-[0_0_5px_#00f0ff]"></div>Mastered</div>
            <div className="flex items-center"><div className="w-2 h-2 rounded-full bg-cyber-dark mr-2"></div>Learning</div>
          </div>
        </div>

        {/* Activity Card */}
        <div className="bg-deep-panel p-6 rounded-2xl border border-deep-border shadow-lg">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <Zap className="w-5 h-5 mr-2 text-yellow-400" />
            {t(lang, 'study_activity')}
          </h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityData}>
                <XAxis dataKey="name" stroke="#555" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ backgroundColor: '#0a0a0a', borderColor: '#333', color: '#fff', borderRadius: '8px' }}
                />
                <Bar dataKey="hours" fill="#00f0ff" radius={[4, 4, 0, 0]} animationDuration={1500} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-col gap-4">
          <button 
            onClick={onStartPractice}
            className="flex-1 bg-gradient-to-r from-cyber-dark/40 to-deep-panel border border-cyber/30 rounded-2xl p-6 hover:border-cyber transition-all group text-left relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500">
              <Play className="w-24 h-24 text-cyber" />
            </div>
            <div className="relative z-10">
              <div className="text-cyber font-bold mb-1 tracking-widest text-xs">{t(lang, 'recommended')}</div>
              <h3 className="text-xl font-bold text-white group-hover:text-cyber transition-colors">Math: Advanced Algebra</h3>
              <p className="text-sm text-gray-400 mt-2">Level 3 • Adaptive Drift</p>
            </div>
          </button>

          <button 
             onClick={onStartMock}
             className="flex-1 bg-deep-panel border border-deep-border rounded-2xl p-6 hover:bg-deep-border/50 transition-all flex items-center justify-between group"
          >
            <div>
              <h3 className="text-lg font-bold text-white group-hover:text-cyber transition-colors">{t(lang, 'take_mock')}</h3>
              <p className="text-sm text-gray-400">Bluebook™ Simulator</p>
            </div>
            <FileText className="w-8 h-8 text-gray-500 group-hover:text-white transition-colors" />
          </button>
        </div>
      </div>

      {/* Modules Grid */}
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
        <span className="w-1 h-8 bg-cyber mr-3 rounded-full"></span>
        {t(lang, 'course_modules')}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Heart of Algebra", progress: 100, locked: false, color: 'text-cyber' },
          { title: "Problem Solving", progress: 45, locked: false, color: 'text-purple-400' },
          { title: "Passport to Adv. Math", progress: 0, locked: true, color: 'text-gray-500' },
          { title: "Geometry & Trig", progress: 0, locked: true, color: 'text-gray-500' },
        ].map((mod, i) => (
          <div key={i} className={`p-6 rounded-xl border relative overflow-hidden group ${mod.locked ? 'border-deep-border bg-black/40 opacity-50' : 'border-cyber/20 bg-deep-panel hover:border-cyber/60'} transition-all duration-300 hover:-translate-y-1`}>
            {!mod.locked && <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>}
            
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-lg ${mod.locked ? 'bg-gray-800' : 'bg-cyber/10'}`}>
                 {mod.locked ? <Lock className="w-6 h-6 text-gray-500" /> : <Award className={`w-6 h-6 ${mod.color}`} />}
              </div>
              <span className="font-mono text-2xl font-bold text-white opacity-20 group-hover:opacity-40 transition-opacity">0{i+1}</span>
            </div>
            
            <h4 className="font-bold text-white mb-3 text-lg leading-tight">{mod.title}</h4>
            
            <div className="w-full bg-deep-border h-1.5 rounded-full overflow-hidden">
              <div 
                className={`h-full ${mod.progress === 100 ? 'bg-green-400' : 'bg-cyber'} shadow-[0_0_10px_currentColor]`} 
                style={{ width: `${mod.progress}%` }}
              ></div>
            </div>
            <div className="mt-2 text-xs text-gray-500 text-right font-mono">{mod.progress}% Complete</div>
          </div>
        ))}
      </div>
    </div>
  );
};
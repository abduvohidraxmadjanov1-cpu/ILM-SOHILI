import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Activity, Brain, TrendingUp, Zap } from 'lucide-react';
import { t } from '../services/translations';
import { Language } from '../types';

interface AnalyticsProps {
  lang: Language;
}

const radarData = [
  { subject: 'Algebra', A: 120, fullMark: 150 },
  { subject: 'Geometry', A: 98, fullMark: 150 },
  { subject: 'Adv Math', A: 86, fullMark: 150 },
  { subject: 'Data Analysis', A: 99, fullMark: 150 },
  { subject: 'Reading', A: 85, fullMark: 150 },
  { subject: 'Writing', A: 65, fullMark: 150 },
];

const projectionData = [
  { day: 'Week 1', score: 1050 },
  { day: 'Week 2', score: 1120 },
  { day: 'Week 3', score: 1180 },
  { day: 'Week 4', score: 1240 },
  { day: 'Week 5', score: 1350 },
  { day: 'Week 6', score: 1420 },
  { day: 'Projected', score: 1510 },
];

export const Analytics: React.FC<AnalyticsProps> = ({ lang }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-in fade-in zoom-in-95 duration-700">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center justify-center gap-3">
          <Brain className="w-10 h-10 text-cyber" />
          {t(lang, 'analytics_title')}
        </h1>
        <p className="text-gray-400 font-mono text-sm tracking-wider uppercase text-cyber/70">{t(lang, 'analytics_desc')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Radar Chart */}
        <div className="bg-deep-panel p-6 rounded-3xl border border-deep-border shadow-[0_0_30px_rgba(0,0,0,0.3)] relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Activity className="w-32 h-32 text-cyber" />
          </div>
          <h3 className="text-xl font-bold text-white mb-6 flex items-center">
            <span className="w-2 h-8 bg-cyber rounded-full mr-3"></span>
            {t(lang, 'strength_profile')}
          </h3>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#333" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                <Radar
                  name="Student"
                  dataKey="A"
                  stroke="#00f0ff"
                  strokeWidth={3}
                  fill="#00f0ff"
                  fillOpacity={0.3}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a0a0a', borderColor: '#333', color: '#fff', borderRadius: '12px' }}
                  itemStyle={{ color: '#00f0ff' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Projection Chart */}
        <div className="bg-deep-panel p-6 rounded-3xl border border-deep-border shadow-[0_0_30px_rgba(0,0,0,0.3)] relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-4 opacity-10">
            <TrendingUp className="w-32 h-32 text-green-400" />
          </div>
          <h3 className="text-xl font-bold text-white mb-6 flex items-center">
            <span className="w-2 h-8 bg-green-400 rounded-full mr-3"></span>
            {t(lang, 'score_projection')}
          </h3>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={projectionData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4ade80" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4ade80" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#4b5563" tick={{fill: '#9ca3af'}} />
                <YAxis stroke="#4b5563" tick={{fill: '#9ca3af'}} domain={[800, 1600]} />
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a0a0a', borderColor: '#333', color: '#fff', borderRadius: '12px' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#4ade80" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorScore)" 
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Insight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {[
           { label: 'Calculated IQ', value: '138', desc: 'Top 2% of user base', icon: Brain, color: 'text-purple-400' },
           { label: 'Reaction Time', value: '42s', desc: 'Avg. per hard question', icon: Zap, color: 'text-yellow-400' },
           { label: 'Consistency', value: '98%', desc: 'Study streak adherence', icon: Activity, color: 'text-cyber' },
         ].map((stat, i) => (
           <div key={i} className="bg-deep-panel p-6 rounded-2xl border border-deep-border hover:border-cyber/30 transition-all group">
             <div className="flex items-center justify-between mb-2">
               <span className="text-gray-400 text-sm uppercase tracking-widest">{stat.label}</span>
               <stat.icon className={`w-5 h-5 ${stat.color}`} />
             </div>
             <div className="text-3xl font-bold text-white mb-1 group-hover:scale-105 transition-transform origin-left">{stat.value}</div>
             <div className="text-xs text-gray-500 font-mono">{stat.desc}</div>
           </div>
         ))}
      </div>
    </div>
  );
};
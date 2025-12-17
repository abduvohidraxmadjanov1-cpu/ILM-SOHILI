import React, { useState } from 'react';
import { GraduationCap, Globe, DollarSign, Award, TrendingUp, Search } from 'lucide-react';
import { t } from '../services/translations';
import { Language, Scholarship } from '../types';

interface ScholarshipNexusProps {
  lang: Language;
}

const universities: Scholarship[] = [
  {
    id: '1',
    name: 'Massachusetts Institute of Technology (MIT)',
    country: 'USA',
    minScore: 1540,
    acceptanceRate: '3.9%',
    scholarshipAmount: 'Full Ride',
    logo: 'M',
    match: 75
  },
  {
    id: '2',
    name: 'Harvard University',
    country: 'USA',
    minScore: 1520,
    acceptanceRate: '4.0%',
    scholarshipAmount: '$80,000/yr',
    logo: 'H',
    match: 82
  },
  {
    id: '3',
    name: 'National University of Singapore (NUS)',
    country: 'Singapore',
    minScore: 1480,
    acceptanceRate: '5.0%',
    scholarshipAmount: 'Tuition Grant',
    logo: 'N',
    match: 91
  },
  {
    id: '4',
    name: 'KAIST',
    country: 'South Korea',
    minScore: 1450,
    acceptanceRate: '15%',
    scholarshipAmount: 'Full Tuition + Stipend',
    logo: 'K',
    match: 95
  },
  {
    id: '5',
    name: 'University of Oxford',
    country: 'UK',
    minScore: 1490,
    acceptanceRate: '17%',
    scholarshipAmount: 'Rhodes Scholarship',
    logo: 'O',
    match: 88
  },
  {
    id: '6',
    name: 'Stanford University',
    country: 'USA',
    minScore: 1530,
    acceptanceRate: '3.7%',
    scholarshipAmount: 'Need-based Aid',
    logo: 'S',
    match: 72
  }
];

export const ScholarshipNexus: React.FC<ScholarshipNexusProps> = ({ lang }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredUnis = universities.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-in fade-in duration-700">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center justify-center gap-3">
          <GraduationCap className="w-10 h-10 text-cyber" />
          {t(lang, 'scholarship_title')}
        </h1>
        <p className="text-gray-400">{t(lang, 'scholarship_desc')}</p>
      </div>

      <div className="max-w-2xl mx-auto mb-10">
         <div className="relative group">
            <Search className="absolute left-4 top-4 w-5 h-5 text-gray-500 group-focus-within:text-cyber transition-colors" />
            <input 
              type="text" 
              placeholder="Search universities, countries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-deep-panel border border-deep-border rounded-full py-4 pl-12 pr-6 text-white focus:border-cyber outline-none transition-all shadow-[0_0_20px_rgba(0,0,0,0.5)] focus:shadow-[0_0_20px_rgba(0,240,255,0.2)]"
            />
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredUnis.map((uni) => (
          <div key={uni.id} className="bg-deep-panel rounded-2xl border border-deep-border overflow-hidden hover:border-cyber/50 transition-all hover:translate-x-1 group">
            <div className="p-6 flex flex-col sm:flex-row gap-6">
              {/* Logo / Avatar */}
              <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-gray-800 to-black flex items-center justify-center flex-shrink-0 border border-white/5 shadow-inner">
                <span className="text-4xl font-serif font-bold text-gray-300 group-hover:text-cyber transition-colors">{uni.logo}</span>
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-cyber transition-colors">{uni.name}</h3>
                  <div className="flex items-center text-gray-400 text-xs uppercase tracking-wider bg-black/40 px-2 py-1 rounded">
                    <Globe className="w-3 h-3 mr-1" /> {uni.country}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 my-4">
                  <div className="bg-white/5 p-3 rounded-lg">
                    <div className="text-xs text-gray-500 flex items-center mb-1">
                      <TrendingUp className="w-3 h-3 mr-1" /> SAT Req
                    </div>
                    <div className="font-mono text-lg font-bold text-white">{uni.minScore}+</div>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg">
                    <div className="text-xs text-gray-500 flex items-center mb-1">
                      <DollarSign className="w-3 h-3 mr-1" /> Funding
                    </div>
                    <div className="font-mono text-lg font-bold text-green-400">{uni.scholarshipAmount}</div>
                  </div>
                </div>

                {/* Match Bar */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-400">{t(lang, 'match_chance')}</span>
                    <span className={`font-bold ${uni.match > 80 ? 'text-green-400' : uni.match > 60 ? 'text-yellow-400' : 'text-red-400'}`}>{uni.match}%</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${uni.match > 80 ? 'bg-green-400' : uni.match > 60 ? 'bg-yellow-400' : 'bg-red-400'}`} 
                      style={{ width: `${uni.match}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
            
            <button className="w-full py-3 bg-white/5 hover:bg-cyber hover:text-black text-cyber font-bold text-sm uppercase tracking-widest transition-all">
              Simulate Application
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
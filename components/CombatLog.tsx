import React from 'react';
import { History, CheckCircle, XCircle, Clock, Filter, Calendar } from 'lucide-react';
import { t } from '../services/translations';
import { Language, HistoryItem } from '../types';

interface CombatLogProps {
  lang: Language;
}

const historyData: HistoryItem[] = [
  { id: '1', questionPreview: 'If 3x + 5 = 20, what is x?', skill: 'Linear Equations', result: 'Correct', timeSpent: '12s', date: 'Today, 10:42 AM', difficulty: 'Easy' },
  { id: '2', questionPreview: 'The author implies that the character...', skill: 'Inferences', result: 'Incorrect', timeSpent: '45s', date: 'Today, 10:38 AM', difficulty: 'Hard' },
  { id: '3', questionPreview: 'Circle equation with center (2, -3)...', skill: 'Geometry', result: 'Correct', timeSpent: '28s', date: 'Today, 10:35 AM', difficulty: 'Medium' },
  { id: '4', questionPreview: 'Which choice completes the text...', skill: 'Transitions', result: 'Correct', timeSpent: '15s', date: 'Yesterday, 8:15 PM', difficulty: 'Easy' },
  { id: '5', questionPreview: 'Volume of a cylinder with radius 4...', skill: 'Geometry', result: 'Incorrect', timeSpent: '52s', date: 'Yesterday, 8:10 PM', difficulty: 'Medium' }
];

export const CombatLog: React.FC<CombatLogProps> = ({ lang }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 animate-in fade-in duration-700">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center justify-center gap-3">
          <History className="w-10 h-10 text-cyber" />
          {t(lang, 'history_title')}
        </h1>
        <p className="text-gray-400">{t(lang, 'history_desc')}</p>
      </div>

      <div className="bg-deep-panel rounded-3xl border border-deep-border overflow-hidden shadow-2xl">
        {/* Toolbar */}
        <div className="p-4 border-b border-deep-border flex justify-between items-center bg-black/40">
           <div className="flex items-center space-x-2">
              <span className="text-sm font-bold text-gray-400 uppercase tracking-wider px-3">Filter:</span>
              <button className="px-3 py-1 rounded bg-cyber/20 text-cyber text-xs font-bold border border-cyber/30">All</button>
              <button className="px-3 py-1 rounded bg-transparent text-gray-500 hover:text-white text-xs font-bold border border-transparent hover:border-white/20">Errors</button>
              <button className="px-3 py-1 rounded bg-transparent text-gray-500 hover:text-white text-xs font-bold border border-transparent hover:border-white/20">Math</button>
              <button className="px-3 py-1 rounded bg-transparent text-gray-500 hover:text-white text-xs font-bold border border-transparent hover:border-white/20">Reading</button>
           </div>
           <button className="text-gray-400 hover:text-white">
             <Filter className="w-4 h-4" />
           </button>
        </div>

        {/* List */}
        <div className="divide-y divide-deep-border">
          {historyData.map((item) => (
            <div key={item.id} className="p-5 flex items-center hover:bg-white/5 transition-colors group cursor-pointer">
               {/* Status Icon */}
               <div className="mr-5">
                 {item.result === 'Correct' ? (
                   <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/30">
                     <CheckCircle className="w-5 h-5 text-green-400" />
                   </div>
                 ) : (
                   <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/30">
                     <XCircle className="w-5 h-5 text-red-400" />
                   </div>
                 )}
               </div>

               {/* Content */}
               <div className="flex-1">
                 <div className="flex items-center mb-1">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded mr-3 uppercase tracking-wider ${
                      item.difficulty === 'Easy' ? 'bg-green-900/30 text-green-400' : 
                      item.difficulty === 'Medium' ? 'bg-yellow-900/30 text-yellow-400' : 'bg-red-900/30 text-red-400'
                    }`}>
                      {item.difficulty}
                    </span>
                    <span className="text-xs text-cyber/70 font-mono">{item.skill}</span>
                 </div>
                 <h4 className="text-white font-medium group-hover:text-cyber transition-colors truncate w-full max-w-lg">
                   {item.questionPreview}
                 </h4>
               </div>

               {/* Meta */}
               <div className="text-right pl-4">
                 <div className="flex items-center justify-end text-xs text-gray-400 mb-1">
                   <Clock className="w-3 h-3 mr-1" /> {item.timeSpent}
                 </div>
                 <div className="flex items-center justify-end text-xs text-gray-500">
                   <Calendar className="w-3 h-3 mr-1" /> {item.date}
                 </div>
               </div>
            </div>
          ))}
        </div>
        
        <div className="p-4 bg-black/40 text-center border-t border-deep-border">
           <button className="text-xs text-gray-500 hover:text-white uppercase tracking-widest transition-colors">Load More Entries</button>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Calendar, Target, Clock, Cpu, CheckCircle, ChevronRight, Activity, AlertCircle } from 'lucide-react';
import { generateStudyPlan } from '../services/geminiService';
import { t } from '../services/translations';
import { Language, StudyPlan } from '../types';

interface PlannerProps {
  lang: Language;
}

export const StudyPlanner: React.FC<PlannerProps> = ({ lang }) => {
  const [targetScore, setTargetScore] = useState(1500);
  const [examDate, setExamDate] = useState('2024-08-24');
  const [plan, setPlan] = useState<StudyPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      // Simulate AI thinking delay for effect if response is too fast
      const generated = await generateStudyPlan(targetScore, examDate, lang);
      if (generated) {
        setPlan(generated);
      } else {
        setError("Neural network timeout. Please re-initiate strategy sequence.");
      }
    } catch (e) {
      setError("Critical system error during plan compilation.");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center justify-center gap-3">
          <Activity className="w-8 h-8 text-cyber" />
          {t(lang, 'planner_title')}
        </h1>
        <p className="text-gray-400">{t(lang, 'planner_desc')}</p>
      </div>

      {!plan ? (
        <div className="max-w-xl mx-auto bg-deep-panel p-8 rounded-3xl border border-deep-border shadow-2xl relative overflow-hidden group">
           {/* Cyber Scanline */}
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
           <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] opacity-10 pointer-events-none"></div>
           
           <div className="space-y-6 relative z-10">
             <div>
               <label className="block text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2">{t(lang, 'target_score')}</label>
               <div className="relative group/input">
                 <Target className="absolute left-4 top-3.5 w-5 h-5 text-gray-500 group-focus-within/input:text-cyber transition-colors" />
                 <input 
                   type="number" 
                   value={targetScore}
                   onChange={(e) => setTargetScore(Number(e.target.value))}
                   className="w-full bg-black/50 border border-deep-border rounded-xl py-3 pl-12 pr-4 text-white font-mono text-lg focus:border-cyber focus:shadow-[0_0_15px_rgba(0,240,255,0.1)] outline-none transition-all"
                 />
               </div>
             </div>

             <div>
               <label className="block text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2">{t(lang, 'exam_date')}</label>
               <div className="relative group/input">
                 <Calendar className="absolute left-4 top-3.5 w-5 h-5 text-gray-500 group-focus-within/input:text-cyber transition-colors" />
                 <input 
                   type="date" 
                   value={examDate}
                   onChange={(e) => setExamDate(e.target.value)}
                   className="w-full bg-black/50 border border-deep-border rounded-xl py-3 pl-12 pr-4 text-white font-mono text-sm focus:border-cyber focus:shadow-[0_0_15px_rgba(0,240,255,0.1)] outline-none transition-all"
                 />
               </div>
             </div>

             {error && (
               <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center gap-3 text-red-400 text-sm animate-in slide-in-from-top-2">
                 <AlertCircle className="w-4 h-4" /> {error}
               </div>
             )}

             <button 
               onClick={handleGenerate}
               disabled={loading}
               className="w-full bg-cyber text-black font-black uppercase tracking-widest py-4 rounded-xl hover:bg-white transition-all duration-300 flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(0,240,255,0.3)] disabled:opacity-50 disabled:cursor-not-allowed group/btn"
             >
               {loading ? (
                 <>
                   <Cpu className="w-5 h-5 animate-spin" /> {t(lang, 'loading')}
                 </>
               ) : (
                 <>
                   <Cpu className="w-5 h-5 group-hover/btn:scale-110 transition-transform" /> {t(lang, 'generate_plan')}
                 </>
               )}
             </button>
           </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 animate-in slide-in-from-bottom-8 duration-700">
          <div className="flex justify-between items-center bg-deep-panel p-4 rounded-2xl border border-deep-border">
             <div className="flex gap-4">
                <div className="px-4 py-2 bg-black/40 rounded-xl border border-white/10">
                   <div className="text-xs text-gray-500 uppercase">Target</div>
                   <div className="text-cyber font-bold font-mono">{plan.targetScore}</div>
                </div>
                <div className="px-4 py-2 bg-black/40 rounded-xl border border-white/10">
                   <div className="text-xs text-gray-500 uppercase">Date</div>
                   <div className="text-white font-bold font-mono">{plan.examDate}</div>
                </div>
             </div>
             <button 
               onClick={() => setPlan(null)}
               className="text-gray-500 hover:text-white text-xs uppercase tracking-widest hover:underline transition-all"
             >
               Recalculate
             </button>
          </div>

          {plan.weeks.map((week) => (
            <div key={week.weekNumber} className="bg-deep-panel rounded-3xl border border-deep-border overflow-hidden relative group/week hover:border-cyber/30 transition-colors">
              <div className="bg-black/40 p-6 border-b border-deep-border flex justify-between items-center">
                 <div>
                   <span className="text-cyber font-mono text-xs tracking-widest uppercase mb-1 block flex items-center gap-2">
                      <span className="w-2 h-2 bg-cyber rounded-full animate-pulse"></span>
                      Week 0{week.weekNumber}
                   </span>
                   <h3 className="text-xl font-bold text-white">{week.theme}</h3>
                 </div>
                 <div className="hidden md:block w-32 h-1 bg-gray-800 rounded-full overflow-hidden">
                   <div className="h-full bg-cyber w-1/3 shadow-[0_0_10px_#00f0ff]"></div>
                 </div>
              </div>
              
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {week.days.map((day, idx) => (
                  <div key={idx} className="bg-white/5 rounded-xl p-4 border border-white/5 hover:border-cyber/30 hover:bg-white/10 transition-all group/day cursor-default">
                    <div className="flex justify-between items-start mb-3">
                      <span className="font-bold text-white font-mono">{day.day}</span>
                      <span className="text-[10px] font-bold text-gray-500 flex items-center bg-black/40 px-2 py-1 rounded uppercase tracking-wider">
                        <Clock className="w-3 h-3 mr-1 text-cyber" /> {day.estimatedTime}
                      </span>
                    </div>
                    <div className="text-cyber text-sm font-bold mb-3 uppercase tracking-wide opacity-80 group-hover/day:opacity-100">{day.focus}</div>
                    <ul className="space-y-2">
                      {day.tasks.map((task, tIdx) => (
                        <li key={tIdx} className="flex items-start text-xs text-gray-400 group-hover/day:text-gray-300 transition-colors">
                          <ChevronRight className="w-3 h-3 text-cyber/50 mr-1 mt-0.5 flex-shrink-0 group-hover/day:text-cyber" />
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

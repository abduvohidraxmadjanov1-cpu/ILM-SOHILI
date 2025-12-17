import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Zap, Coffee, Clock } from 'lucide-react';
import { t } from '../services/translations';
import { Language } from '../types';

interface FocusNexusProps {
  lang: Language;
}

export const FocusNexus: React.FC<FocusNexusProps> = ({ lang }) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [totalFocusTime, setTotalFocusTime] = useState(0);

  // SVG Circle Config
  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const progress = timeLeft / (mode === 'focus' ? 25 * 60 : 5 * 60);
  const dashOffset = circumference - progress * circumference;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
        if (mode === 'focus') {
           setTotalFocusTime(t => t + 1);
        }
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      // Play sound logic here potentially
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, mode]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
  };
  
  const switchMode = (newMode: 'focus' | 'break') => {
    setMode(newMode);
    setIsActive(false);
    setTimeLeft(newMode === 'focus' ? 25 * 60 : 5 * 60);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-in fade-in duration-700 min-h-[80vh] flex flex-col items-center justify-center">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-white mb-4 tracking-tighter flex items-center justify-center">
           <Zap className="w-10 h-10 text-cyber mr-3 animate-pulse" />
           {t(lang, 'focus_title')}
        </h1>
        <p className="text-gray-400 font-mono tracking-widest text-sm uppercase">{t(lang, 'focus_desc')}</p>
      </div>

      <div className="relative group">
        {/* Glow Effect */}
        <div className={`absolute inset-0 rounded-full blur-[100px] transition-all duration-1000 ${isActive ? 'bg-cyber/30 scale-110' : 'bg-transparent scale-100'}`}></div>
        
        {/* Timer Container */}
        <div className="relative w-80 h-80 flex items-center justify-center bg-deep-panel rounded-full border border-deep-border shadow-[0_0_50px_rgba(0,0,0,0.5)] z-10">
           {/* SVG Progress */}
           <svg className="absolute w-full h-full transform -rotate-90">
             <circle
               cx="160"
               cy="160"
               r={radius}
               stroke="#1f1f1f"
               strokeWidth="8"
               fill="transparent"
             />
             <circle
               cx="160"
               cy="160"
               r={radius}
               stroke={mode === 'focus' ? '#00f0ff' : '#a855f7'}
               strokeWidth="8"
               fill="transparent"
               strokeDasharray={circumference}
               strokeDashoffset={dashOffset}
               strokeLinecap="round"
               className="transition-all duration-1000 ease-linear"
             />
           </svg>
           
           <div className="text-center z-10">
              <div className={`text-6xl font-mono font-bold tracking-tighter mb-2 ${mode === 'focus' ? 'text-white' : 'text-purple-200'} ${isActive ? 'animate-pulse' : ''}`}>
                 {formatTime(timeLeft)}
              </div>
              <div className={`text-sm font-bold uppercase tracking-widest ${mode === 'focus' ? 'text-cyber' : 'text-purple-400'}`}>
                 {mode === 'focus' ? 'Focus Cycle' : 'Recharge Cycle'}
              </div>
           </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-6 mt-12 z-20">
         <button
           onClick={toggleTimer}
           className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg ${isActive ? 'bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white' : 'bg-cyber text-black hover:bg-white'}`}
         >
           {isActive ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
         </button>
         <button
           onClick={resetTimer}
           className="w-16 h-16 rounded-full bg-deep-border text-gray-400 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 hover:scale-110"
         >
           <RotateCcw className="w-6 h-6" />
         </button>
      </div>

      {/* Mode Switcher */}
      <div className="flex bg-deep-panel border border-deep-border rounded-full p-1 mt-12">
        <button
          onClick={() => switchMode('focus')}
          className={`px-6 py-2 rounded-full text-sm font-bold transition-all flex items-center ${mode === 'focus' ? 'bg-cyber text-black' : 'text-gray-400 hover:text-white'}`}
        >
          <Zap className="w-4 h-4 mr-2" /> Focus
        </button>
        <button
          onClick={() => switchMode('break')}
          className={`px-6 py-2 rounded-full text-sm font-bold transition-all flex items-center ${mode === 'break' ? 'bg-purple-500 text-white' : 'text-gray-400 hover:text-white'}`}
        >
          <Coffee className="w-4 h-4 mr-2" /> Break
        </button>
      </div>

      {/* Stats */}
      <div className="mt-8 flex items-center text-gray-500 text-sm font-mono">
         <Clock className="w-4 h-4 mr-2 text-cyber" />
         Total Focus Today: <span className="text-white ml-2">{Math.floor(totalFocusTime / 60)} min</span>
      </div>
    </div>
  );
};
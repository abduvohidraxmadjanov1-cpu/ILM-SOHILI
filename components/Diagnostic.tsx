
import React, { useState, useEffect } from 'react';
import { Scan, Brain, Check, ChevronRight, Activity, Terminal, Shield, Zap } from 'lucide-react';
import { Language } from '../types';
import { t } from '../services/translations';

interface DiagnosticProps {
  lang: Language;
  onComplete: () => void;
}

const mockQuestions = [
  {
    id: 'd1',
    type: 'Math',
    text: "For x > 0, which of the following is equivalent to √(9x²)?",
    options: ["3x", "3x²", "9x", "9x²"],
    answer: "3x"
  },
  {
    id: 'd2',
    type: 'RW',
    text: "Though the company was ________ to adopt new technology, it eventually embraced the digital age to stay competitive.",
    options: ["eager", "hesitant", "swift", "unprepared"],
    answer: "hesitant"
  },
  {
    id: 'd3',
    type: 'Math',
    text: "If f(x) = 2x + 5, what is f(3)?",
    options: ["8", "11", "13", "16"],
    answer: "11"
  }
];

export const Diagnostic: React.FC<DiagnosticProps> = ({ lang, onComplete }) => {
  const [stage, setStage] = useState<'init' | 'scan' | 'questions' | 'analyzing' | 'results'>('init');
  const [progress, setProgress] = useState(0);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [consoleLog, setConsoleLog] = useState<string[]>([]);

  // Initialization Sequence
  useEffect(() => {
    if (stage === 'init') {
      const logs = [
        "Initializing core systems...",
        "Connecting to neural mainframe...",
        "Bypassing secure protocols...",
        "Link established.",
        "Loading adaptive engine v2.5..."
      ];
      
      let delay = 0;
      logs.forEach((log, i) => {
        setTimeout(() => {
          setConsoleLog(prev => [...prev, log]);
        }, delay);
        delay += 600;
      });

      setTimeout(() => setStage('scan'), 4000);
    }
  }, [stage]);

  // Scan Animation
  useEffect(() => {
    if (stage === 'scan') {
      const interval = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            clearInterval(interval);
            setTimeout(() => setStage('questions'), 500);
            return 100;
          }
          return p + 2;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [stage]);

  // Analysis Sequence
  useEffect(() => {
    if (stage === 'analyzing') {
      const interval = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            clearInterval(interval);
            setTimeout(() => setStage('results'), 800);
            return 100;
          }
          return p + 5;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [stage]);

  const handleAnswer = (option: string) => {
    setAnswers({ ...answers, [mockQuestions[currentQ].id]: option });
    if (currentQ < mockQuestions.length - 1) {
      setCurrentQ(c => c + 1);
    } else {
      setStage('analyzing');
      setProgress(0);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-deep-black flex flex-col items-center justify-center overflow-hidden">
      {/* Background Matrix Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-800 via-black to-black"></div>
      <div className="absolute inset-0 opacity-[0.03]" 
           style={{ backgroundImage: 'linear-gradient(0deg, transparent 24%, #00f0ff 25%, #00f0ff 26%, transparent 27%, transparent 74%, #00f0ff 75%, #00f0ff 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, #00f0ff 25%, #00f0ff 26%, transparent 27%, transparent 74%, #00f0ff 75%, #00f0ff 76%, transparent 77%, transparent)', backgroundSize: '50px 50px' }}>
      </div>

      {stage === 'init' && (
        <div className="max-w-md w-full p-8 font-mono text-sm">
          <div className="text-cyber mb-4 animate-pulse flex items-center gap-2">
            <Terminal className="w-4 h-4" /> {t(lang, 'diag_init')}
          </div>
          <div className="space-y-2">
            {consoleLog.map((log, i) => (
              <div key={i} className="text-gray-400 animate-in fade-in slide-in-from-left-4 duration-300">
                <span className="text-green-500 mr-2">➜</span> {log}
              </div>
            ))}
          </div>
        </div>
      )}

      {stage === 'scan' && (
        <div className="text-center w-full max-w-lg px-8">
          <Scan className="w-24 h-24 text-cyber mx-auto mb-8 animate-pulse" />
          <h2 className="text-2xl font-bold text-white mb-2 tracking-widest uppercase">{t(lang, 'diag_scan')}</h2>
          <p className="text-gray-500 mb-8 font-mono">Calibrating difficulty parameters...</p>
          
          <div className="w-full bg-gray-900 h-2 rounded-full overflow-hidden border border-gray-800">
            <div className="h-full bg-cyber shadow-[0_0_15px_#00f0ff] transition-all duration-100 ease-out" style={{ width: `${progress}%` }}></div>
          </div>
          <div className="flex justify-between text-xs font-mono text-gray-500 mt-2">
            <span>CORE_MEMORY</span>
            <span>{progress}%</span>
          </div>
        </div>
      )}

      {stage === 'questions' && (
        <div className="w-full max-w-4xl px-4 animate-in zoom-in-95 duration-500">
          <div className="flex justify-between items-center mb-12">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-cyber/10 flex items-center justify-center border border-cyber/30">
                {mockQuestions[currentQ].type === 'Math' ? <Activity className="w-6 h-6 text-cyber" /> : <Brain className="w-6 h-6 text-purple-400" />}
              </div>
              <div>
                <div className="text-xs font-mono text-gray-500 uppercase tracking-widest">
                  {mockQuestions[currentQ].type === 'Math' ? t(lang, 'diag_math') : t(lang, 'diag_rw')}
                </div>
                <div className="text-white font-bold">Query Sequence {currentQ + 1}/{mockQuestions.length}</div>
              </div>
            </div>
            <div className="text-cyber font-mono animate-pulse">LIVE_FEED</div>
          </div>

          <div className="bg-deep-panel border border-deep-border rounded-2xl p-8 md:p-12 shadow-2xl relative">
            <h3 className="text-2xl md:text-3xl text-white font-medium mb-10 leading-relaxed">
              {mockQuestions[currentQ].text}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockQuestions[currentQ].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(opt)}
                  className="p-5 text-left bg-black/40 border border-deep-border rounded-xl text-gray-300 hover:text-white hover:border-cyber hover:bg-cyber/10 transition-all duration-200 group flex items-center"
                >
                  <span className="w-8 h-8 rounded bg-gray-800 text-gray-400 flex items-center justify-center mr-4 text-xs font-bold group-hover:bg-cyber group-hover:text-black transition-colors">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {stage === 'analyzing' && (
        <div className="text-center w-full max-w-lg px-8">
          <div className="relative w-32 h-32 mx-auto mb-8">
             <div className="absolute inset-0 border-4 border-gray-800 rounded-full"></div>
             <div className="absolute inset-0 border-4 border-t-cyber rounded-full animate-spin"></div>
             <Brain className="absolute inset-0 m-auto w-12 h-12 text-gray-500" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2 uppercase tracking-widest">{t(lang, 'diag_analyzing')}</h2>
          <div className="w-full bg-gray-900 h-1 rounded-full overflow-hidden mt-8">
            <div className="h-full bg-green-500 shadow-[0_0_15px_#22c55e] transition-all duration-100 ease-out" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      )}

      {stage === 'results' && (
        <div className="max-w-2xl w-full px-4 animate-in slide-in-from-bottom-10 duration-700">
           <div className="bg-deep-panel border border-cyber/50 rounded-3xl p-8 md:p-12 text-center shadow-[0_0_50px_rgba(0,240,255,0.15)] relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber to-transparent"></div>
              
              <Shield className="w-20 h-20 text-cyber mx-auto mb-6" />
              <h1 className="text-4xl font-black text-white mb-4 tracking-tighter">{t(lang, 'diag_complete')}</h1>
              <p className="text-gray-400 mb-8 max-w-md mx-auto">
                 Neural mapping successful. Your baseline cognitive profile has been established. Adaptive protocols are now calibrated to your unique signature.
              </p>

              <div className="grid grid-cols-3 gap-4 mb-10">
                 <div className="bg-black/40 p-4 rounded-xl border border-white/10">
                    <div className="text-xs text-gray-500 uppercase">Math Rating</div>
                    <div className="text-2xl font-bold text-white">620</div>
                 </div>
                 <div className="bg-black/40 p-4 rounded-xl border border-white/10">
                    <div className="text-xs text-gray-500 uppercase">RW Rating</div>
                    <div className="text-2xl font-bold text-white">580</div>
                 </div>
                 <div className="bg-black/40 p-4 rounded-xl border border-white/10">
                    <div className="text-xs text-gray-500 uppercase">Projected</div>
                    <div className="text-2xl font-bold text-cyber">1200</div>
                 </div>
              </div>

              <button 
                onClick={onComplete}
                className="w-full py-4 bg-cyber text-black font-bold text-lg rounded-xl hover:bg-white hover:scale-105 transition-all shadow-[0_0_30px_rgba(0,240,255,0.4)] flex items-center justify-center gap-2"
              >
                 <Zap className="w-5 h-5 fill-current" /> ENTER DASHBOARD
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

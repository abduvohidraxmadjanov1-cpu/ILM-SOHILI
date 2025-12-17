import React, { useState, useEffect } from 'react';
import { Swords, Zap, Shield, Skull, Heart, Trophy } from 'lucide-react';
import { t } from '../services/translations';
import { Language, Question } from '../types';

interface CyberDuelProps {
  lang: Language;
}

const mockQuestions: Question[] = [
  {
    id: 'd1',
    text: "If 5x - 3 = 12, what is the value of x?",
    options: ["2", "3", "5", "8"],
    correctAnswer: "3",
    skill: "Algebra",
    difficulty: "Easy",
    explanation: ""
  },
  {
    id: 'd2',
    text: "The radius of a circle is 4. What is its area?",
    options: ["4π", "8π", "16π", "20π"],
    correctAnswer: "16π",
    skill: "Geometry",
    difficulty: "Medium",
    explanation: ""
  },
  {
    id: 'd3',
    text: "Synonym for 'Ephemeral'?",
    options: ["Lasting", "Brief", "Heavy", "Solid"],
    correctAnswer: "Brief",
    skill: "Vocabulary",
    difficulty: "Hard",
    explanation: ""
  }
];

export const CyberDuel: React.FC<CyberDuelProps> = ({ lang }) => {
  const [gameState, setGameState] = useState<'lobby' | 'matching' | 'battle' | 'victory' | 'defeat'>('lobby');
  const [userHp, setUserHp] = useState(100);
  const [botHp, setBotHp] = useState(100);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [log, setLog] = useState<string[]>([]);
  const [botAction, setBotAction] = useState<string | null>(null);

  // Bot Logic
  useEffect(() => {
    if (gameState === 'battle') {
      const interval = setInterval(() => {
        // Bot attempts to answer every 5-8 seconds
        if (Math.random() > 0.6) {
          const damage = Math.floor(Math.random() * 15) + 5;
          setUserHp(h => Math.max(0, h - damage));
          setBotAction(`Opponent attacked for ${damage} dmg!`);
          setTimeout(() => setBotAction(null), 2000);
          
          if (userHp <= 0) setGameState('defeat');
        }
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [gameState, userHp]);

  const handleStart = () => {
    setGameState('matching');
    setTimeout(() => setGameState('battle'), 3000);
  };

  const handleAnswer = (opt: string) => {
    const q = mockQuestions[currentQIndex];
    if (opt === q.correctAnswer) {
      // Hit
      const damage = 25;
      setBotHp(h => {
        const newHp = Math.max(0, h - damage);
        if (newHp === 0) setGameState('victory');
        return newHp;
      });
      setLog(prev => [`CRITICAL HIT! You dealt ${damage} damage.`, ...prev]);
    } else {
      // Miss
      setUserHp(h => Math.max(0, h - 10));
      setLog(prev => [`MISS! You took 10 recoil damage.`, ...prev]);
    }

    if (currentQIndex < mockQuestions.length - 1) {
      setCurrentQIndex(prev => prev + 1);
    } else {
      // Loop questions for endless mode
      setCurrentQIndex(0);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-in fade-in duration-700 min-h-[80vh] flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
         <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] animate-pulse"></div>
         <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyber/10 rounded-full blur-[100px] animate-pulse delay-1000"></div>
      </div>

      {gameState === 'lobby' && (
        <div className="text-center z-10">
           <Swords className="w-24 h-24 text-cyber mx-auto mb-6 animate-pulse" />
           <h1 className="text-6xl font-bold text-white mb-4 tracking-tighter uppercase glitch-effect" data-text={t(lang, 'duel_title')}>{t(lang, 'duel_title')}</h1>
           <p className="text-xl text-gray-400 mb-12 font-mono tracking-widest">{t(lang, 'duel_desc')}</p>
           
           <button 
             onClick={handleStart}
             className="px-12 py-6 bg-cyber text-black font-bold text-xl rounded-full hover:bg-white hover:scale-110 transition-all shadow-[0_0_50px_rgba(0,240,255,0.5)] flex items-center gap-4 mx-auto"
           >
             <Zap className="w-6 h-6 fill-current" /> {t(lang, 'duel_start')}
           </button>
        </div>
      )}

      {gameState === 'matching' && (
        <div className="text-center z-10">
           <div className="w-24 h-24 border-4 border-cyber border-t-transparent rounded-full animate-spin mx-auto mb-8"></div>
           <h2 className="text-2xl font-mono text-white animate-pulse">SCANNING NETWORK...</h2>
           <div className="mt-4 text-gray-500 font-mono text-sm">
             <div>Connecting to Neural Node [US-EAST]...</div>
             <div>Found Opponent: <span className="text-red-500 font-bold">Bot_Vortex_99</span> (ELO: 1450)</div>
           </div>
        </div>
      )}

      {gameState === 'battle' && (
        <div className="w-full max-w-5xl z-10">
           {/* HUD */}
           <div className="flex justify-between items-center mb-12">
              {/* Player */}
              <div className="w-1/3">
                 <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-cyber rounded-lg flex items-center justify-center text-2xl">🤖</div>
                    <div>
                       <div className="font-bold text-white">YOU</div>
                       <div className="text-xs text-cyber">Level 12</div>
                    </div>
                 </div>
                 <div className="w-full h-4 bg-gray-800 rounded-full skew-x-[-12deg] overflow-hidden border border-gray-700">
                    <div className="h-full bg-cyber transition-all duration-300" style={{ width: `${userHp}%` }}></div>
                 </div>
                 <div className="text-right text-xs text-gray-400 mt-1 font-mono">{userHp}/100 HP</div>
              </div>

              {/* VS */}
              <div className="text-4xl font-black italic text-gray-700">VS</div>

              {/* Opponent */}
              <div className="w-1/3 text-right">
                 <div className="flex items-center justify-end gap-3 mb-2">
                    <div>
                       <div className="font-bold text-red-500">BOT_VORTEX</div>
                       <div className="text-xs text-gray-500">Level 15</div>
                    </div>
                    <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center text-2xl">👾</div>
                 </div>
                 <div className="w-full h-4 bg-gray-800 rounded-full skew-x-[12deg] overflow-hidden border border-gray-700">
                    <div className="h-full bg-red-500 transition-all duration-300" style={{ width: `${botHp}%` }}></div>
                 </div>
                 <div className="text-left text-xs text-gray-400 mt-1 font-mono">{botHp}/100 HP</div>
              </div>
           </div>

           {/* Arena */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Battle Log */}
              <div className="md:col-span-1 bg-black/40 border border-gray-800 rounded-xl p-4 h-64 overflow-hidden relative">
                 <div className="text-xs font-bold text-gray-500 uppercase mb-2">Combat Log</div>
                 <div className="space-y-2 font-mono text-xs">
                    {log.map((l, i) => (
                       <div key={i} className={l.includes('CRITICAL') ? 'text-green-400' : 'text-red-400'}>{l}</div>
                    ))}
                 </div>
                 {botAction && (
                    <div className="absolute inset-0 flex items-center justify-center bg-red-500/20 backdrop-blur-sm animate-pulse">
                       <div className="text-red-500 font-bold text-xl uppercase border-2 border-red-500 p-2 rounded transform rotate-12">{botAction}</div>
                    </div>
                 )}
              </div>

              {/* Question */}
              <div className="md:col-span-2 bg-deep-panel border border-cyber/30 rounded-2xl p-8 relative shadow-[0_0_30px_rgba(0,240,255,0.1)]">
                 <div className="absolute -top-3 -right-3 bg-cyber text-black font-bold px-3 py-1 rounded text-xs uppercase animate-bounce">Rapid Fire</div>
                 <h3 className="text-2xl font-bold text-white mb-8">{mockQuestions[currentQIndex].text}</h3>
                 <div className="grid grid-cols-2 gap-4">
                    {mockQuestions[currentQIndex].options.map(opt => (
                       <button
                         key={opt}
                         onClick={() => handleAnswer(opt)}
                         className="p-4 border border-deep-border rounded-xl text-left hover:bg-cyber/10 hover:border-cyber hover:text-white transition-all text-gray-400 font-mono text-lg"
                       >
                         {opt}
                       </button>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      )}

      {gameState === 'victory' && (
         <div className="text-center z-10 animate-in zoom-in duration-500">
            <Trophy className="w-32 h-32 text-yellow-400 mx-auto mb-6" />
            <h1 className="text-6xl font-black text-white mb-2 tracking-tighter">VICTORY</h1>
            <p className="text-cyber text-xl font-mono mb-8">+150 XP Gained</p>
            <button onClick={() => setGameState('lobby')} className="px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform">Return to Lobby</button>
         </div>
      )}

      {gameState === 'defeat' && (
         <div className="text-center z-10 animate-in zoom-in duration-500">
            <Skull className="w-32 h-32 text-red-500 mx-auto mb-6" />
            <h1 className="text-6xl font-black text-white mb-2 tracking-tighter">DEFEAT</h1>
            <p className="text-gray-500 text-xl font-mono mb-8">System Critical Failure</p>
            <button onClick={() => setGameState('lobby')} className="px-8 py-3 bg-gray-800 text-white font-bold rounded-full hover:bg-white hover:text-black transition-colors">Reboot System</button>
         </div>
      )}
    </div>
  );
};
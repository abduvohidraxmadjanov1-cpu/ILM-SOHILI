
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { PracticeEngine } from './components/PracticeEngine';
import { MockExam } from './components/MockExam';
import { Courses } from './components/Courses';
import { AITutor } from './components/AITutor';
import { StudyPlanner } from './components/StudyPlanner';
import { Flashcards } from './components/Flashcards';
import { Analytics } from './components/Analytics';
import { Gamification } from './components/Gamification';
import { FocusNexus } from './components/FocusNexus';
import { NeuralArchive } from './components/NeuralArchive';
import { ScholarshipNexus } from './components/ScholarshipNexus';
import { CombatLog } from './components/CombatLog';
import { HiveMind } from './components/HiveMind';
import { NeuralIdentity } from './components/NeuralIdentity';
import { NeuralMap } from './components/NeuralMap';
import { CyberDuel } from './components/CyberDuel';
import { NeuralNotes } from './components/NeuralNotes';
import { OmniSearch } from './components/OmniSearch';
import { Atmosphere } from './components/Atmosphere';
import { Diagnostic } from './components/Diagnostic';
import { Language } from './types';
import { t } from './services/translations';
import { Video, Target, Zap, Cpu, Shield, Activity, Users, CheckCircle, Play, Scan, Network, ChevronRight, Terminal } from 'lucide-react';

const useRouter = () => {
  const [route, setRoute] = useState(window.location.hash.replace('#', '') || 'home');
  useEffect(() => {
    const handleHashChange = () => setRoute(window.location.hash.replace('#', '') || 'home');
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);
  const navigate = (newRoute: string) => {
    window.location.hash = newRoute;
  };
  return { route, navigate };
};

export default function App() {
  const { route, navigate } = useRouter();
  
  // Persisted Language State
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('ilm_lang');
    return (saved as Language) || Language.UZBEK;
  });

  useEffect(() => {
    localStorage.setItem('ilm_lang', lang);
  }, [lang]);

  if (route === 'mock-active') {
    return <MockExam onExit={() => navigate('dashboard')} lang={lang} />;
  }

  if (route === 'diagnostic') {
    return <Diagnostic lang={lang} onComplete={() => navigate('dashboard')} />;
  }

  return (
    <div className="min-h-screen bg-deep-black text-white font-sans selection:bg-cyber selection:text-black overflow-x-hidden">
      <Navbar currentLang={lang} setLang={setLang} onNavigate={navigate} currentPage={route} />
      
      {/* Global Command Palette */}
      <OmniSearch lang={lang} onNavigate={navigate} />

      {/* Global Atmosphere Widget */}
      <Atmosphere lang={lang} />

      <main className={route !== 'home' ? "pb-24" : ""}>
        {route === 'home' && (
          <div className="relative isolate overflow-hidden min-h-screen flex flex-col">
             
             {/* 1. Quantum Grid Horizon Background */}
             <div className="absolute inset-0 -z-20 bg-deep-black"></div>
             <div className="absolute inset-0 -z-10 perspective-grid opacity-30">
               <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,#050505_100%)] z-10"></div>
               <div 
                 className="w-[200%] h-[200%] absolute -left-[50%] -top-[50%] animate-grid-move"
                 style={{
                   backgroundSize: '60px 60px',
                   backgroundImage: `linear-gradient(to right, rgba(0, 240, 255, 0.1) 1px, transparent 1px),
                                     linear-gradient(to bottom, rgba(0, 240, 255, 0.1) 1px, transparent 1px)`,
                   transform: 'perspective(500px) rotateX(60deg) translateY(0)',
                   transformOrigin: 'center top'
                 }}
               ></div>
             </div>
             
             {/* Cyber Rain / Particles Overlay */}
             <div className="absolute inset-0 -z-10 opacity-20 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyber/10 via-deep-black to-deep-black"></div>

             {/* 2. Hero Section - Holographic HUD */}
             <div className="relative pt-32 pb-20 sm:pt-48 sm:pb-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16">
                   {/* Text Content */}
                   <div className="flex-1 text-center lg:text-left z-10">
                      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/60 border border-cyber/30 text-cyber text-xs font-mono tracking-[0.2em] uppercase mb-8 animate-in fade-in slide-in-from-left-4 duration-700 backdrop-blur-md shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                         <span className="relative flex h-2 w-2">
                           <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber opacity-75"></span>
                           <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber"></span>
                         </span>
                         {t(lang, 'landing_hero_badge')}
                      </div>
                      
                      <h1 className="text-6xl sm:text-8xl font-black tracking-tighter text-white mb-8 leading-[0.9] animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100 drop-shadow-2xl">
                         {t(lang, 'hero_title_1')} <br />
                         <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber via-white to-cyber bg-[length:200%_auto] animate-shine drop-shadow-[0_0_35px_rgba(0,240,255,0.4)]">
                           {t(lang, 'hero_title_2')}
                         </span>
                      </h1>
                      
                      <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 border-l-2 border-cyber/30 pl-6">
                         {t(lang, 'hero_desc')}
                      </p>
                      
                      <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
                         <button 
                           onClick={() => navigate('diagnostic')}
                           className="group relative px-10 py-5 bg-cyber text-black font-black text-lg rounded-none uppercase tracking-widest overflow-hidden hover:scale-105 transition-transform clip-path-polygon"
                           style={{ clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' }}
                         >
                            <div className="absolute inset-0 bg-white/40 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                            <span className="relative flex items-center gap-3">
                               <Play className="w-5 h-5 fill-current" /> {t(lang, 'landing_cta_primary')}
                            </span>
                         </button>
                         <button className="px-10 py-5 bg-black/40 text-white font-bold text-lg rounded-none border border-white/10 hover:border-cyber/50 hover:bg-cyber/5 transition-all flex items-center gap-3 backdrop-blur-sm uppercase tracking-widest clip-path-polygon"
                           style={{ clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' }}
                         >
                            {t(lang, 'landing_cta_secondary')}
                         </button>
                      </div>
                   </div>

                   {/* Holographic Visual Core */}
                   <div className="flex-1 relative w-full max-w-lg aspect-square lg:aspect-auto lg:h-[600px] flex items-center justify-center animate-in fade-in slide-in-from-right duration-1000 delay-200">
                      {/* Central Core */}
                      <div className="relative w-[400px] h-[400px] flex items-center justify-center z-10 group">
                         {/* Outer Rings */}
                         <div className="absolute inset-0 rounded-full border border-cyber/20 animate-spin-slow-reverse"></div>
                         <div className="absolute inset-4 rounded-full border-t-2 border-cyber/60 animate-spin-slow shadow-[0_0_30px_rgba(0,240,255,0.2)]"></div>
                         <div className="absolute inset-12 rounded-full border-b-2 border-purple-500/60 animate-spin shadow-[0_0_30px_rgba(168,85,247,0.2)]"></div>
                         
                         {/* Core Sphere */}
                         <div className="absolute w-48 h-48 rounded-full bg-gradient-to-br from-black to-gray-900 border border-white/10 flex flex-col items-center justify-center shadow-[0_0_100px_rgba(0,240,255,0.15)] backdrop-blur-xl z-20">
                            <div className="text-[10px] font-mono text-cyber/60 uppercase tracking-[0.3em] mb-1 animate-pulse">Target Locked</div>
                            <div className="text-8xl font-black text-white tracking-tighter drop-shadow-[0_0_20px_rgba(255,255,255,0.8)]">1600</div>
                            <div className="text-xs font-bold text-gray-400 mt-2 bg-white/5 px-3 py-1 rounded-full border border-white/10">PERFECT SCORE</div>
                         </div>

                         {/* Orbiting Data Nodes */}
                         <div className="absolute w-full h-full animate-spin-slow">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-black border border-cyber/50 rounded-xl flex flex-col items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.3)]">
                               <span className="text-cyber font-bold text-lg">M</span>
                               <span className="text-[10px] text-gray-400">800</span>
                            </div>
                         </div>
                         <div className="absolute w-full h-full animate-spin-slow-reverse" style={{ animationDuration: '25s' }}>
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-16 h-16 bg-black border border-purple-500/50 rounded-xl flex flex-col items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                               <span className="text-purple-400 font-bold text-lg">RW</span>
                               <span className="text-[10px] text-gray-400">800</span>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>
             </div>

             {/* 3. Infinite University Marquee */}
             <div className="w-full bg-black border-y border-white/5 py-8 overflow-hidden relative group">
                <div className="absolute inset-0 bg-cyber/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                <div className="max-w-7xl mx-auto mb-6 px-6">
                   <h3 className="text-xs font-mono text-gray-500 uppercase tracking-[0.3em] text-center">{t(lang, 'landing_universities_title')}</h3>
                </div>
                <div className="flex gap-16 animate-marquee whitespace-nowrap items-center">
                   {[...Array(2)].map((_, i) => (
                      <React.Fragment key={i}>
                         <span className="text-3xl font-serif font-bold text-gray-800 hover:text-cyber transition-colors cursor-default drop-shadow-lg px-8">HARVARD</span>
                         <span className="text-3xl font-serif font-bold text-gray-800 hover:text-cyber transition-colors cursor-default drop-shadow-lg px-8">MIT</span>
                         <span className="text-3xl font-serif font-bold text-gray-800 hover:text-cyber transition-colors cursor-default drop-shadow-lg px-8">STANFORD</span>
                         <span className="text-3xl font-serif font-bold text-gray-800 hover:text-cyber transition-colors cursor-default drop-shadow-lg px-8">YALE</span>
                         <span className="text-3xl font-serif font-bold text-gray-800 hover:text-cyber transition-colors cursor-default drop-shadow-lg px-8">PRINCETON</span>
                         <span className="text-3xl font-serif font-bold text-gray-800 hover:text-cyber transition-colors cursor-default drop-shadow-lg px-8">OXFORD</span>
                         <span className="text-3xl font-serif font-bold text-gray-800 hover:text-cyber transition-colors cursor-default drop-shadow-lg px-8">CAMBRIDGE</span>
                         <span className="text-3xl font-serif font-bold text-gray-800 hover:text-cyber transition-colors cursor-default drop-shadow-lg px-8">NUS</span>
                      </React.Fragment>
                   ))}
                </div>
             </div>

             {/* 4. The Protocol (How it works) */}
             <div className="py-32 relative bg-black/80 backdrop-blur-sm border-t border-white/5">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                   <div className="text-center mb-20">
                      <div className="inline-block p-3 rounded-2xl bg-white/5 border border-white/10 mb-6">
                         <Network className="w-8 h-8 text-cyber mx-auto" />
                      </div>
                      <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">{t(lang, 'landing_protocol_title')}</h2>
                      <div className="h-1 w-24 bg-gradient-to-r from-transparent via-cyber to-transparent mx-auto"></div>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                      {/* Connection Line */}
                      <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-cyber/20 via-cyber to-cyber/20 z-0"></div>

                      {[
                         { 
                           step: '01', 
                           title: t(lang, 'landing_step_1_title'), 
                           desc: t(lang, 'landing_step_1_desc'),
                           icon: Scan
                         },
                         { 
                           step: '02', 
                           title: t(lang, 'landing_step_2_title'), 
                           desc: t(lang, 'landing_step_2_desc'),
                           icon: Zap
                         },
                         { 
                           step: '03', 
                           title: t(lang, 'landing_step_3_title'), 
                           desc: t(lang, 'landing_step_3_desc'),
                           icon: Target
                         }
                      ].map((item, i) => (
                         <div key={i} className="relative z-10 group">
                            <div className="w-24 h-24 mx-auto bg-deep-panel border border-deep-border rounded-2xl flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(0,0,0,0.5)] group-hover:border-cyber/50 group-hover:shadow-[0_0_30px_rgba(0,240,255,0.2)] transition-all duration-500 relative">
                               <div className="absolute -top-3 -right-3 bg-black border border-white/10 text-white font-mono text-xs font-bold px-2 py-1 rounded">
                                  {item.step}
                               </div>
                               <item.icon className="w-10 h-10 text-gray-400 group-hover:text-cyber transition-colors duration-500" />
                            </div>
                            <h3 className="text-xl font-bold text-white text-center mb-4 group-hover:text-cyber transition-colors">{item.title}</h3>
                            <p className="text-gray-400 text-center leading-relaxed text-sm">{item.desc}</p>
                         </div>
                      ))}
                   </div>
                </div>
             </div>

             {/* 5. Live Telemetry Strip */}
             <div className="w-full border-y border-white/5 bg-deep-panel/50 overflow-hidden py-12">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
                   {[
                      { label: t(lang, 'landing_stat_active'), value: "14,205", icon: Users, color: "text-cyber" },
                      { label: t(lang, 'landing_stat_solved'), value: "1.2M+", icon: CheckCircle, color: "text-green-400" },
                      { label: t(lang, 'landing_stat_success'), value: "+180", icon: Activity, color: "text-purple-400" },
                      { label: "Uptime", value: "99.99%", icon: Cpu, color: "text-yellow-400" }
                   ].map((stat, i) => (
                      <div key={i} className="flex items-center gap-4 group cursor-default">
                         <div className={`p-4 rounded-2xl bg-black border border-white/5 group-hover:border-cyber/30 transition-all shadow-lg`}>
                            <stat.icon className={`w-6 h-6 ${stat.color} group-hover:scale-110 transition-transform`} />
                         </div>
                         <div>
                            <div className="text-3xl font-black text-white font-mono tracking-tighter">{stat.value}</div>
                            <div className="text-xs text-gray-500 uppercase tracking-widest font-bold">{stat.label}</div>
                         </div>
                      </div>
                   ))}
                </div>
             </div>

             {/* 6. System Footer */}
             <footer className="mt-auto border-t border-deep-border bg-black pt-16 pb-8">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                   <div className="col-span-1 md:col-span-2">
                      <div className="flex items-center gap-3 mb-6">
                         <div className="w-8 h-8 bg-cyber/20 rounded flex items-center justify-center border border-cyber/50">
                            <Activity className="w-5 h-5 text-cyber" />
                         </div>
                         <span className="text-2xl font-bold tracking-tight text-white">ILM<span className="text-cyber">SOHILI</span></span>
                      </div>
                      <p className="text-gray-500 max-w-sm mb-6">
                         Next-generation adaptive learning platform engineered for the Digital SAT. Powered by neural networks and cognitive science.
                      </p>
                      <div className="flex gap-4">
                         <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center border border-white/10 hover:bg-cyber hover:text-black hover:border-cyber transition-all cursor-pointer">
                            <span className="font-bold">X</span>
                         </div>
                         <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center border border-white/10 hover:bg-cyber hover:text-black hover:border-cyber transition-all cursor-pointer">
                            <span className="font-bold">In</span>
                         </div>
                         <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center border border-white/10 hover:bg-cyber hover:text-black hover:border-cyber transition-all cursor-pointer">
                            <span className="font-bold">Tg</span>
                         </div>
                      </div>
                   </div>
                   
                   <div>
                      <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Platform</h4>
                      <ul className="space-y-4 text-sm text-gray-500">
                         <li className="hover:text-cyber cursor-pointer transition-colors">Neural Engine</li>
                         <li className="hover:text-cyber cursor-pointer transition-colors">Bluebook Sim</li>
                         <li className="hover:text-cyber cursor-pointer transition-colors">Pricing</li>
                         <li className="hover:text-cyber cursor-pointer transition-colors">Enterprise</li>
                      </ul>
                   </div>

                   <div>
                      <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Resources</h4>
                      <ul className="space-y-4 text-sm text-gray-500">
                         <li className="hover:text-cyber cursor-pointer transition-colors">Documentation</li>
                         <li className="hover:text-cyber cursor-pointer transition-colors">API Status</li>
                         <li className="hover:text-cyber cursor-pointer transition-colors">Community</li>
                         <li className="hover:text-cyber cursor-pointer transition-colors">Contact Support</li>
                      </ul>
                   </div>
                </div>

                {/* Terminal Bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center px-6 max-w-7xl mx-auto gap-4">
                   <div className="text-xs text-gray-600 font-mono">
                      {t(lang, 'landing_footer_rights')}
                   </div>
                   <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded border border-white/10">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-[10px] font-mono text-green-400 tracking-widest">{t(lang, 'landing_footer_system')}</span>
                   </div>
                </div>
             </footer>
          </div>
        )}

        {route === 'dashboard' && (
          <Dashboard 
            onStartPractice={() => navigate('practice')}
            onStartMock={() => navigate('mock-active')}
            lang={lang}
          />
        )}

        {route === 'practice' && (
          <PracticeEngine skill="Advanced Algebra" language={lang} />
        )}

        {route === 'courses' && (
          <Courses />
        )}
        
        {route === 'map' && (
          <NeuralMap lang={lang} />
        )}

        {route === 'duel' && (
          <CyberDuel lang={lang} />
        )}
        
        {route === 'notes' && (
          <NeuralNotes lang={lang} />
        )}

        {route === 'planner' && (
          <StudyPlanner lang={lang} />
        )}

        {route === 'flashcards' && (
          <Flashcards lang={lang} />
        )}

        {route === 'analytics' && (
          <Analytics lang={lang} />
        )}

        {route === 'rankings' && (
          <Gamification lang={lang} />
        )}

        {route === 'focus' && (
          <FocusNexus lang={lang} />
        )}

        {route === 'archive' && (
          <NeuralArchive lang={lang} />
        )}

        {route === 'scholarships' && (
          <ScholarshipNexus lang={lang} />
        )}

        {route === 'history' && (
          <CombatLog lang={lang} />
        )}
        
        {route === 'community' && (
          <HiveMind lang={lang} />
        )}

        {route === 'profile' && (
          <NeuralIdentity lang={lang} />
        )}
        
        {route === 'mock' && (
           <div className="max-w-7xl mx-auto px-4 py-12 text-center">
             <div className="bg-deep-panel p-16 rounded-3xl border border-deep-border max-w-3xl mx-auto relative overflow-hidden group">
               <div className="absolute inset-0 bg-cyber/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div className="relative z-10">
                <Target className="w-16 h-16 text-cyber mx-auto mb-6" />
                <h2 className="text-3xl font-bold mb-4 text-white">Ready for the Real Thing?</h2>
                <p className="text-gray-400 mb-8 max-w-lg mx-auto">This will launch a full-screen simulation of the Digital SAT. Ensure you have 2.5 hours of uninterrupted time.</p>
                <button 
                  onClick={() => navigate('mock-active')}
                  className="bg-cyber text-black px-10 py-4 rounded-full font-bold hover:bg-white hover:scale-105 transition-all shadow-[0_0_20px_rgba(0,240,255,0.4)]"
                >
                  Launch Exam Simulator
                </button>
               </div>
             </div>
           </div>
        )}
      </main>

      {/* Persistent AI Tutor */}
      <AITutor lang={lang} />
    </div>
  );
}

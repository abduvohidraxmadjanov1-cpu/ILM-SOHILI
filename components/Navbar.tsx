
import React, { useState, useEffect, useRef } from 'react';
import { 
  User, Globe, Activity, LayoutDashboard, Swords, FileText, 
  Network, BookOpen, BarChart2, GraduationCap, Users, History, 
  Zap, Database, Trophy, Calendar, Layers, Target, ChevronDown, 
  Menu, X, LogOut, Settings, Sparkles, ChevronRight, Command, Search,
  Mic, MicOff
} from 'lucide-react';
import { Language, TranslationKey } from '../types';
import { t } from '../services/translations';

interface NavbarProps {
  currentLang: Language;
  setLang: (l: Language) => void;
  onNavigate: (page: string) => void;
  currentPage: string;
}

export const Navbar: React.FC<NavbarProps> = ({ currentLang, setLang, onNavigate, currentPage }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [activeSearchIndex, setActiveSearchIndex] = useState(-1);
  const resultRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Voice Search State
  const [isListening, setIsListening] = useState(false);
  const [micAvailable, setMicAvailable] = useState(false);
  const recognitionRef = useRef<any>(null);

  // Hover State Management with Grace Period
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    
    // Cleanup timeout on unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  // Voice Search Setup
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      setMicAvailable(true);
      try {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;

        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setSearchQuery(transcript);
          setIsListening(false);
          setIsSearchFocused(true);
        };

        recognitionRef.current.onerror = (event: any) => {
          // Ignore 'no-speech' errors as they are common
          if (event.error !== 'no-speech') {
             console.warn("Voice search error", event.error);
          }
          setIsListening(false);
        };

        recognitionRef.current.onend = () => {
          setIsListening(false);
        };
      } catch (e) {
        console.error("Speech Recognition Init Failed", e);
        setMicAvailable(false);
      }
    }
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  // Intelligent Hover Handlers
  const handleMouseEnter = (id: string) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setActiveDropdown(id);
  };

  const handleMouseLeave = () => {
    // 300ms grace period prevents jittery closing when moving mouse diagonally
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 300); 
  };

  const handleNavClick = (page: string) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
    setIsProfileMenuOpen(false);
    setIsLangMenuOpen(false);
    setActiveDropdown(null);
  };

  const getLangCode = (lang: Language) => {
    switch (lang) {
      case Language.UZBEK: return 'UZ';
      case Language.ENGLISH: return 'EN';
      case Language.RUSSIAN: return 'RU';
      default: return 'EN';
    }
  };

  const toggleVoiceSearch = async () => {
    if (!micAvailable || !recognitionRef.current) return;

    if (isListening) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        // ignore errors on stop
      }
      setIsListening(false);
    } else {
      // Explicitly request mic permission first to avoid audio-capture error.
      // This primes the permission for SpeechRecognition.
      try {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          // Important: Stop the tracks immediately. We only needed to trigger the permission prompt.
          // SpeechRecognition manages its own stream.
          stream.getTracks().forEach(track => track.stop());
        }
      } catch (err: any) {
        console.warn("Microphone permission denied or unavailable:", err.message);
        // Do not proceed if permission is denied
        return;
      }

      // Set language dynamically
      if (currentLang === Language.UZBEK) recognitionRef.current.lang = 'uz-UZ';
      else if (currentLang === Language.RUSSIAN) recognitionRef.current.lang = 'ru-RU';
      else recognitionRef.current.lang = 'en-US';

      try {
        recognitionRef.current.start();
        setIsListening(true);
        setIsSearchFocused(true);
      } catch (e) {
        console.error("Could not start speech recognition", e);
        setIsListening(false);
      }
    }
  };

  const navGroups = [
    {
      id: 'hub',
      labelKey: 'nav_group_hub' as TranslationKey,
      items: [
        { id: 'dashboard', icon: LayoutDashboard }
      ]
    },
    {
      id: 'learn',
      labelKey: 'nav_group_learn' as TranslationKey,
      items: [
        { id: 'courses', icon: BookOpen },
        { id: 'map', icon: Network },
        { id: 'flashcards', icon: Layers },
        { id: 'archive', icon: Database },
        { id: 'notes', icon: FileText }
      ]
    },
    {
      id: 'train',
      labelKey: 'nav_group_train' as TranslationKey,
      items: [
        { id: 'mock', icon: Target },
        { id: 'focus', icon: Zap },
        { id: 'history', icon: History }
      ]
    },
    {
      id: 'compete',
      labelKey: 'nav_group_compete' as TranslationKey,
      items: [
        { id: 'duel', icon: Swords },
        { id: 'rankings', icon: Trophy },
        { id: 'community', icon: Users }
      ]
    },
    {
      id: 'strategy',
      labelKey: 'nav_group_strategy' as TranslationKey,
      items: [
        { id: 'analytics', icon: BarChart2 },
        { id: 'planner', icon: Calendar },
        { id: 'scholarships', icon: GraduationCap }
      ]
    }
  ];

  // Search Logic
  const searchableItems = [
    { id: 'dashboard', labelKey: 'nav_dashboard' },
    { id: 'courses', labelKey: 'nav_courses' },
    { id: 'mock', labelKey: 'nav_mock' },
    { id: 'practice', labelKey: 'omni_practice' },
    { id: 'flashcards', labelKey: 'nav_flashcards' },
    { id: 'analytics', labelKey: 'nav_analytics' },
    { id: 'rankings', labelKey: 'nav_rankings' },
    { id: 'focus', labelKey: 'nav_focus' },
    { id: 'archive', labelKey: 'nav_archive' },
    { id: 'scholarships', labelKey: 'nav_scholarships' },
    { id: 'history', labelKey: 'nav_history' },
    { id: 'community', labelKey: 'nav_community' },
    { id: 'profile', labelKey: 'nav_profile' },
    { id: 'map', labelKey: 'nav_map' },
    { id: 'duel', labelKey: 'nav_duel' },
    { id: 'notes', labelKey: 'nav_notes' },
  ];

  const filteredItems = searchQuery 
    ? searchableItems.filter(item => 
        t(currentLang, item.labelKey as TranslationKey).toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  useEffect(() => {
    setActiveSearchIndex(-1);
    resultRefs.current = []; // Reset refs on query change
  }, [searchQuery]);

  // Auto-scroll to active item
  useEffect(() => {
    if (activeSearchIndex >= 0 && resultRefs.current[activeSearchIndex]) {
      resultRefs.current[activeSearchIndex]?.scrollIntoView({
        block: 'nearest',
        behavior: 'smooth'
      });
    }
  }, [activeSearchIndex]);

  const handleSearchSelect = (pageId: string) => {
    onNavigate(pageId);
    setSearchQuery('');
    setIsSearchFocused(false);
    setActiveSearchIndex(-1);
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent) => {
    if (!filteredItems.length) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveSearchIndex(prev => (prev < filteredItems.length - 1 ? prev + 1 : prev));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveSearchIndex(prev => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      // If nothing selected, pick the first one
      const targetIndex = activeSearchIndex >= 0 ? activeSearchIndex : 0;
      if (filteredItems[targetIndex]) {
        handleSearchSelect(filteredItems[targetIndex].id);
      }
    } else if (e.key === 'Escape') {
      setIsSearchFocused(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <nav 
        className={`
          sticky top-0 z-50 w-full transition-all duration-500 border-b
          ${scrolled 
            ? 'bg-[#050505]/90 backdrop-blur-xl border-white/10 py-3 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)]' 
            : 'bg-transparent border-transparent py-5'}
        `}
      >
        {/* Top glow line */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyber/30 to-transparent opacity-50"></div>
        
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-12">
            
            {/* Logo Section - Holographic */}
            <div 
              className="flex-shrink-0 flex items-center cursor-pointer group relative mr-12"
              onClick={() => handleNavClick('home')}
            >
              <div className="relative flex items-center gap-3">
                 <div className="relative w-10 h-10 flex items-center justify-center">
                    <div className="absolute inset-0 bg-cyber rounded-xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500 animate-pulse"></div>
                    <div className="relative bg-gradient-to-br from-gray-900 to-black w-full h-full rounded-xl border border-white/10 flex items-center justify-center overflow-hidden group-hover:border-cyber/50 transition-all duration-500">
                        <Activity className="h-5 w-5 text-cyber relative z-10 group-hover:rotate-180 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-cyber/10 to-transparent"></div>
                    </div>
                 </div>
                 <div className="flex flex-col">
                    <span className="text-xl font-bold tracking-tight text-white leading-none font-sans">
                      ILM<span className="text-cyber drop-shadow-[0_0_8px_rgba(0,240,255,0.5)]">SOHILI</span>
                    </span>
                    <span className="text-[9px] font-mono text-gray-500 tracking-[0.3em] group-hover:text-cyber/70 transition-colors uppercase pt-1 flex items-center gap-1">
                       <span className="w-1 h-1 bg-green-500 rounded-full animate-pulse shadow-[0_0_5px_#22c55e]"></span>
                       Neural Prep
                    </span>
                 </div>
              </div>
            </div>

            {/* Desktop Navigation - Holographic Dropdowns */}
            <div className="hidden xl:flex flex-1 items-center justify-start gap-2">
               {navGroups.map((group) => {
                 const isGroupActive = group.items.some(item => currentPage === item.id);
                 const isOpen = activeDropdown === group.id;
                 
                 return (
                    <div 
                      key={group.id} 
                      className="relative"
                      onMouseEnter={() => handleMouseEnter(group.id)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <button
                        onClick={() => group.items.length === 1 && handleNavClick(group.items[0].id)}
                        aria-expanded={isOpen}
                        aria-haspopup={group.items.length > 1 ? 'true' : undefined}
                        className={`
                          px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 relative overflow-hidden group
                          ${isGroupActive || isOpen
                            ? 'text-cyber bg-cyber/10 shadow-[0_0_15px_rgba(0,240,255,0.1)]' 
                            : 'text-gray-400 hover:text-white hover:bg-white/5'}
                        `}
                      >
                         <span className="relative z-10">{t(currentLang, group.labelKey)}</span>
                         {group.items.length > 1 && (
                            <ChevronDown className={`w-3 h-3 transition-transform duration-300 relative z-10 ${isOpen ? 'rotate-180 text-cyber' : 'text-gray-600 group-hover:text-white'}`} />
                         )}
                         
                         {/* Active Indicator Line */}
                         {(isGroupActive || isOpen) && (
                            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-cyber shadow-[0_0_10px_#00f0ff] animate-in fade-in zoom-in-x duration-300"></div>
                         )}
                      </button>

                      {/* Holographic Dropdown Panel */}
                      {group.items.length > 1 && isOpen && (
                        <div className="absolute top-full left-0 pt-3 z-50 perspective-1000">
                           <div className="w-64 bg-[#050505]/95 backdrop-blur-2xl border border-white/10 rounded-xl shadow-[0_20px_60px_-15px_rgba(0,0,0,1)] overflow-hidden relative animate-in fade-in slide-in-from-top-2 zoom-in-95 duration-300 transform-gpu origin-top-left">
                              {/* Scanline Texture */}
                              <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.3)_50%)] bg-[length:100%_4px] opacity-50 pointer-events-none"></div>
                              
                              {/* Top Glow Border */}
                              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyber/50 to-transparent"></div>
                              
                              <div className="p-2 space-y-1 relative z-10">
                                 {group.items.map((item) => {
                                    const isActive = currentPage === item.id;
                                    return (
                                       <button
                                          key={item.id}
                                          onClick={() => handleNavClick(item.id)}
                                          className={`
                                            w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 group/item relative overflow-hidden
                                            ${isActive 
                                              ? 'bg-cyber/10 text-white' 
                                              : 'text-gray-400 hover:bg-white/5 hover:text-white'}
                                          `}
                                       >
                                          {/* Hover BG Gradient */}
                                          <div className="absolute inset-0 bg-gradient-to-r from-cyber/10 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity duration-300"></div>

                                          <div className={`
                                            w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 relative z-10
                                            ${isActive 
                                              ? 'bg-cyber text-black shadow-[0_0_10px_rgba(0,240,255,0.4)]' 
                                              : 'bg-black/60 text-gray-500 group-hover/item:text-cyber group-hover/item:bg-black border border-white/5 group-hover/item:border-cyber/30'}
                                          `}>
                                            <item.icon className="w-4 h-4" />
                                          </div>
                                          
                                          <div className="flex flex-col items-start relative z-10">
                                             <span className={`leading-none font-bold tracking-wide ${isActive ? 'text-cyber' : 'group-hover/item:text-white'}`}>{t(currentLang, `nav_${item.id}` as any)}</span>
                                          </div>
                                          
                                          {/* Right Chevron on Hover */}
                                          <ChevronRight className="w-3 h-3 ml-auto opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all text-cyber relative z-10" />
                                       </button>
                                    );
                                 })}
                              </div>
                           </div>
                        </div>
                      )}
                    </div>
                 );
               })}
            </div>

            {/* Right Controls - Stats & Profile */}
            <div className="hidden md:flex items-center gap-4 relative z-50 ml-4">
              
              {/* Search Bar */}
              <div className="relative hidden lg:block group mr-2">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className={`h-3.5 w-3.5 transition-colors ${isSearchFocused ? 'text-cyber' : 'text-gray-500 group-hover:text-cyber'}`} />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                  onKeyDown={handleSearchKeyDown}
                  className="block w-56 pl-9 pr-9 py-1.5 border border-white/10 rounded-full text-xs font-medium bg-white/5 text-gray-300 placeholder-gray-600 focus:outline-none focus:bg-black/80 focus:border-cyber/50 focus:shadow-[0_0_15px_rgba(0,240,255,0.2)] focus:text-white transition-all duration-300 hover:bg-white/10 hover:border-white/20"
                  placeholder="Search Ilm Sohili..."
                />
                
                {/* Voice Input Button */}
                {micAvailable && (
                  <button 
                    onClick={toggleVoiceSearch}
                    className={`absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer transition-colors ${isListening ? 'text-red-500 animate-pulse' : 'text-gray-500 hover:text-cyber'}`}
                    title={isListening ? "Stop listening" : "Voice search"}
                  >
                    {isListening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                  </button>
                )}
                
                {/* Search Results Dropdown */}
                {isSearchFocused && searchQuery && (
                  <div className="absolute top-full left-0 w-full mt-2 bg-deep-panel/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 z-[60]">
                    {filteredItems.length > 0 ? (
                      <div className="py-1 max-h-64 overflow-y-auto custom-scrollbar">
                        {filteredItems.map((item, index) => (
                          <button
                            key={item.id}
                            ref={(el) => { resultRefs.current[index] = el; }}
                            onClick={() => handleSearchSelect(item.id)}
                            onMouseEnter={() => setActiveSearchIndex(index)}
                            className={`w-full text-left px-4 py-2 text-xs transition-colors flex items-center gap-2
                              ${index === activeSearchIndex 
                                ? 'bg-cyber/10 text-cyber border-l-2 border-cyber pl-[14px]' 
                                : 'text-gray-300 hover:bg-white/10 hover:text-cyber border-l-2 border-transparent'}
                            `}
                          >
                            <ChevronRight className={`w-3 h-3 ${index === activeSearchIndex ? 'text-cyber' : 'text-gray-500'}`} />
                            {t(currentLang, item.labelKey as TranslationKey)}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="px-4 py-3 text-xs text-gray-500 text-center">
                        No results found.
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Stats Widget */}
              <div className="hidden lg:flex items-center gap-3 px-3 py-1.5 bg-black/40 border border-white/10 rounded-full hover:border-cyber/30 transition-colors cursor-default group backdrop-blur-sm">
                  <div className="flex items-center gap-1.5">
                      <Trophy className="w-3.5 h-3.5 text-yellow-400 group-hover:scale-110 transition-transform" />
                      <span className="text-xs font-mono font-bold text-gray-300">Lvl 12</span>
                  </div>
                  <div className="w-px h-3 bg-white/10"></div>
                  <div className="flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-cyber group-hover:scale-110 transition-transform" />
                      <span className="text-xs font-mono font-bold text-cyber">12.5k XP</span>
                  </div>
              </div>

              {/* Language Selector */}
              <div className="relative group/lang">
                 <button 
                   onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                   className={`h-9 px-3 rounded-full bg-white/5 border border-white/10 flex items-center justify-center gap-2 hover:bg-white/10 transition-all ${isLangMenuOpen ? 'border-cyber text-cyber shadow-[0_0_10px_rgba(0,240,255,0.2)]' : 'text-gray-400 hover:text-white'}`}
                 >
                   <Globe className="w-4 h-4" />
                   <span className="text-xs font-bold font-mono">{getLangCode(currentLang)}</span>
                 </button>
                 {isLangMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-0" onClick={() => setIsLangMenuOpen(false)}></div>
                      <div className="absolute top-full right-0 mt-3 w-40 bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] overflow-hidden animate-in fade-in zoom-in-95 z-50">
                          {Object.values(Language).map((lang) => (
                             <button
                               key={lang}
                               onClick={() => { setLang(lang); setIsLangMenuOpen(false); }}
                               className={`w-full text-left px-4 py-3 text-xs font-bold hover:bg-cyber/10 flex items-center justify-between group/item ${currentLang === lang ? 'text-cyber' : 'text-gray-400'}`}
                             >
                                {lang}
                                {currentLang === lang && <div className="w-1.5 h-1.5 rounded-full bg-cyber shadow-[0_0_5px_#00f0ff]"></div>}
                             </button>
                          ))}
                      </div>
                    </>
                 )}
              </div>

              {/* Profile Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className="flex items-center gap-3 pl-1 pr-3 py-1 rounded-full border border-transparent hover:border-white/10 hover:bg-white/5 transition-all group"
                >
                   <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyber to-blue-600 p-[1px] shadow-[0_0_10px_rgba(0,240,255,0.2)] group-hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-shadow">
                      <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                         <User className="w-4 h-4 text-cyber" />
                      </div>
                   </div>
                   <div className="flex flex-col items-start">
                      <span className="text-xs font-bold text-white group-hover:text-cyber transition-colors">Student</span>
                      <span className="text-[10px] text-gray-500 font-mono">ONLINE</span>
                   </div>
                   <ChevronDown className="w-3 h-3 text-gray-500 group-hover:text-cyber transition-colors" />
                </button>
                
                {isProfileMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-0" onClick={() => setIsProfileMenuOpen(false)}></div>
                    <div className="absolute top-full right-0 mt-3 w-56 bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] z-50 p-2 animate-in fade-in slide-in-from-top-2">
                       <div className="px-3 py-2 border-b border-white/5 mb-2">
                          <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">My Account</div>
                       </div>
                       <button onClick={() => handleNavClick('profile')} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors group">
                          <User className="w-4 h-4 group-hover:text-cyber transition-colors" /> Profile
                       </button>
                       <button onClick={() => handleNavClick('profile')} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors group">
                          <Settings className="w-4 h-4 group-hover:text-cyber transition-colors" /> Settings
                       </button>
                       <div className="h-px bg-white/5 my-2"></div>
                       <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-colors">
                          <LogOut className="w-4 h-4" /> Logout
                       </button>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="xl:hidden flex items-center gap-4">
               {/* Mobile Profile Trigger */}
               <button onClick={() => handleNavClick('profile')} className="md:hidden w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                  <User className="w-4 h-4 text-cyber" />
               </button>

               <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-gray-400 hover:text-white transition-colors border border-transparent hover:border-white/10 rounded-lg active:scale-95 transform"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6 text-cyber" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay - Grid OS Style */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl xl:hidden animate-in fade-in slide-in-from-top-5 duration-300 flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black/50 relative overflow-hidden shrink-0">
             {/* Scanline effect */}
             <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] opacity-20 pointer-events-none"></div>

             <div className="flex items-center gap-3" onClick={() => handleNavClick('home')}>
                 <div className="w-8 h-8 bg-cyber/10 rounded-lg flex items-center justify-center border border-cyber/30">
                    <Activity className="w-4 h-4 text-cyber" />
                 </div>
                 <span className="font-bold text-white text-lg">System Menu</span>
             </div>
             <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-white/5 rounded-lg text-gray-400 hover:text-white border border-transparent hover:border-white/10 transition-all">
                <X className="w-5 h-5" />
             </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 relative">
             <div className="space-y-8 pb-12">
               {navGroups.map((group, groupIndex) => (
                 <div 
                    key={group.id} 
                    className="animate-in fade-in slide-in-from-top-8 duration-500 fill-mode-both" 
                    style={{ animationDelay: `${groupIndex * 75}ms` }}
                 >
                    <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-4 flex items-center">
                       <Sparkles className="w-3 h-3 mr-2 text-cyber opacity-50" />
                       {t(currentLang, group.labelKey)}
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                       {group.items.map((item) => {
                          const isActive = currentPage === item.id;
                          return (
                            <button
                              key={item.id}
                              onClick={() => handleNavClick(item.id)}
                              className={`
                                p-4 rounded-xl flex flex-col items-center justify-center gap-3 text-sm font-bold uppercase tracking-wide transition-all duration-300 border relative overflow-hidden group
                                ${isActive 
                                ? 'bg-cyber/10 text-cyber border-cyber/50 shadow-[0_0_15px_rgba(0,240,255,0.1)]' 
                                : 'bg-white/5 text-gray-400 border-white/5 hover:bg-white/10 hover:border-white/20 hover:text-white'}
                              `}
                            >
                              {/* Hover Glow */}
                              <div className="absolute inset-0 bg-gradient-to-br from-cyber/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                              
                              <item.icon className={`w-6 h-6 z-10 transition-transform group-hover:scale-110 ${isActive ? 'text-cyber' : 'opacity-70 group-hover:text-cyber'}`} />
                              <span className="text-[10px] z-10 text-center leading-tight">{t(currentLang, `nav_${item.id}` as any)}</span>
                              
                              {/* Active Status Dot */}
                              {isActive && <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-cyber rounded-full shadow-[0_0_5px_#00f0ff]"></div>}
                            </button>
                          );
                       })}
                    </div>
                 </div>
               ))}
             </div>

             {/* Mobile Footer Settings */}
             <div className="bg-white/5 rounded-2xl p-5 border border-white/5 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300 mt-auto mb-6">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Interface Language</h3>
                <div className="flex bg-black/40 p-1 rounded-xl border border-white/5">
                  {Object.values(Language).map((lang) => (
                     <button
                       key={lang}
                       onClick={() => setLang(lang)}
                       className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${currentLang === lang ? 'bg-cyber text-black shadow-lg' : 'text-gray-500 hover:text-white'}`}
                     >
                       {getLangCode(lang)}
                     </button>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-white/5 text-center">
                   <p className="text-[10px] text-gray-600 font-mono">ILM SOHILI v2.4.1 // SYSTEM ONLINE</p>
                </div>
             </div>
          </div>
        </div>
      )}
    </>
  );
};

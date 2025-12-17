
import React, { useState, useEffect } from 'react';
import { Search, Command, Zap, BookOpen, Target, User, Users, Map, Trophy, FileText } from 'lucide-react';
import { t } from '../services/translations';
import { Language, TranslationKey } from '../types';

interface OmniSearchProps {
  lang: Language;
  onNavigate: (route: string) => void;
}

export const OmniSearch: React.FC<OmniSearchProps> = ({ lang, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Dynamic actions based on language
  const actions = [
    { id: 'dashboard', label: t(lang, 'omni_dashboard' as TranslationKey), icon: Zap, route: 'dashboard' },
    { id: 'practice', label: t(lang, 'omni_practice' as TranslationKey), icon: Target, route: 'practice' },
    { id: 'notes', label: t(lang, 'omni_notes' as TranslationKey), icon: FileText, route: 'notes' },
    { id: 'mock', label: t(lang, 'omni_mock' as TranslationKey), icon: BookOpen, route: 'mock' },
    { id: 'duel', label: t(lang, 'omni_duel' as TranslationKey), icon: Trophy, route: 'duel' },
    { id: 'map', label: t(lang, 'omni_map' as TranslationKey), icon: Map, route: 'map' },
    { id: 'profile', label: t(lang, 'omni_profile' as TranslationKey), icon: User, route: 'profile' },
    { id: 'community', label: t(lang, 'omni_community' as TranslationKey), icon: Users, route: 'community' },
  ];

  const filteredActions = actions.filter(action => 
    action.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelect = (route: string) => {
    onNavigate(route);
    setIsOpen(false);
    setQuery('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[15vh] animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-deep-panel border border-deep-border rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[60vh]">
        <div className="flex items-center px-4 border-b border-deep-border">
          <Search className="w-5 h-5 text-gray-500 mr-3" />
          <input
            autoFocus
            type="text"
            placeholder={t(lang, 'omni_placeholder')}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent border-none py-4 text-white text-lg focus:ring-0 outline-none placeholder-gray-600"
          />
          <div className="flex items-center gap-1 text-xs text-gray-500 font-mono border border-gray-800 rounded px-2 py-1">
            <span className="text-xs">ESC</span>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-2">
          {filteredActions.length > 0 ? (
             <div className="space-y-1">
               {filteredActions.map((action, idx) => (
                 <button
                   key={action.id}
                   onClick={() => handleSelect(action.route)}
                   className={`w-full flex items-center px-4 py-3 rounded-lg text-left transition-colors ${idx === selectedIndex ? 'bg-cyber/10 text-cyber' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                   onMouseEnter={() => setSelectedIndex(idx)}
                 >
                   <action.icon className="w-5 h-5 mr-3 opacity-70" />
                   <span className="font-medium">{action.label}</span>
                   {idx === selectedIndex && <span className="ml-auto text-xs font-mono opacity-50">↵ Enter</span>}
                 </button>
               ))}
             </div>
          ) : (
             <div className="p-8 text-center text-gray-500">
                No matching commands found.
             </div>
          )}
        </div>
        
        <div className="p-2 border-t border-deep-border bg-black/20 text-xs text-gray-600 flex justify-between px-4">
           <span>ProTip: Use arrows to navigate</span>
           <span className="flex items-center gap-1"><Command className="w-3 h-3" /> K to toggle</span>
        </div>
      </div>
    </div>
  );
};

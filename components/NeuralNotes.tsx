import React, { useState, useEffect } from 'react';
import { FileText, Save, Tag, Terminal, Cpu } from 'lucide-react';
import { t } from '../services/translations';
import { Language } from '../types';

interface NeuralNotesProps {
  lang: Language;
}

export const NeuralNotes: React.FC<NeuralNotesProps> = ({ lang }) => {
  const [content, setContent] = useState(() => localStorage.getItem('neural_notes') || '');
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (content) {
        setIsSaving(true);
        localStorage.setItem('neural_notes', content);
        setLastSaved(new Date());
        setTimeout(() => setIsSaving(false), 800);
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [content]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 animate-in fade-in duration-700 h-[calc(100vh-100px)] flex flex-col">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center justify-center gap-3">
          <Terminal className="w-10 h-10 text-cyber" />
          {t(lang, 'notes_title')}
        </h1>
        <p className="text-gray-400 font-mono text-sm tracking-widest uppercase">{t(lang, 'notes_desc')}</p>
      </div>

      <div className="flex-1 bg-deep-panel border border-deep-border rounded-xl shadow-2xl overflow-hidden flex flex-col relative">
         {/* Toolbar */}
         <div className="bg-black/40 border-b border-deep-border p-3 flex justify-between items-center">
            <div className="flex gap-2">
               <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
               <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
               <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
            </div>
            <div className="flex items-center text-xs text-gray-500 font-mono gap-4">
               {isSaving ? (
                 <span className="text-cyber animate-pulse flex items-center gap-1">
                    <Cpu className="w-3 h-3" /> ENCRYPTING...
                 </span>
               ) : lastSaved ? (
                 <span className="flex items-center gap-1 text-green-400">
                    <Save className="w-3 h-3" /> {t(lang, 'notes_saved')} {lastSaved.toLocaleTimeString()}
                 </span>
               ) : null}
               <span className="bg-deep-border px-2 py-1 rounded">UTF-8</span>
               <span className="bg-deep-border px-2 py-1 rounded">MARKDOWN</span>
            </div>
         </div>

         {/* Editor Area */}
         <div className="flex-1 relative">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={t(lang, 'notes_placeholder')}
              className="w-full h-full bg-transparent text-gray-300 p-6 font-mono text-sm leading-relaxed resize-none focus:outline-none selection:bg-cyber/30 placeholder-gray-700"
              spellCheck={false}
            />
            
            {/* Overlay Grid Effect */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03]" 
                 style={{ backgroundImage: 'linear-gradient(#00f0ff 1px, transparent 1px), linear-gradient(90deg, #00f0ff 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
            </div>
         </div>

         {/* Footer Tags */}
         <div className="bg-black/40 border-t border-deep-border p-3 flex gap-2">
            <div className="flex items-center gap-1 text-xs text-cyber bg-cyber/10 px-2 py-1 rounded border border-cyber/20">
               <Tag className="w-3 h-3" /> #algebra
            </div>
            <div className="flex items-center gap-1 text-xs text-purple-400 bg-purple-500/10 px-2 py-1 rounded border border-purple-500/20">
               <Tag className="w-3 h-3" /> #vocabulary
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-500 border border-dashed border-gray-600 px-2 py-1 rounded hover:border-cyber hover:text-cyber cursor-pointer transition-colors">
               + Add Tag
            </div>
         </div>
      </div>
    </div>
  );
};
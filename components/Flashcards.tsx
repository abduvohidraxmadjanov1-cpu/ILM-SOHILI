import React, { useState, useEffect } from 'react';
import { Layers, RefreshCw, Check, X, Brain } from 'lucide-react';
import { generateFlashcards } from '../services/geminiService';
import { t } from '../services/translations';
import { Language, Flashcard } from '../types';

interface FlashcardsProps {
  lang: Language;
}

export const Flashcards: React.FC<FlashcardsProps> = ({ lang }) => {
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState<'Vocabulary' | 'Math'>('Vocabulary');

  const loadCards = async () => {
    setLoading(true);
    const newCards = await generateFlashcards(category, 10, lang);
    // Fallback if API fails
    if (newCards.length === 0) {
       setCards([
         { id: '1', front: 'Ephemeral', back: 'Lasting for a very short time.', category: 'Vocabulary', mastered: false },
         { id: '2', front: 'Obsequious', back: 'Obedient or attentive to an excessive or servile degree.', category: 'Vocabulary', mastered: false },
         { id: '3', front: 'Volume of Sphere', back: 'V = 4/3 * π * r³', category: 'Math', mastered: false }
       ]);
    } else {
       setCards(newCards);
    }
    setCurrentIndex(0);
    setIsFlipped(false);
    setLoading(false);
  };

  useEffect(() => {
    loadCards();
  }, [category]);

  const handleNext = (mastered: boolean) => {
    // Simple logic: if mastered, remove from deck? For now, just go next.
    setIsFlipped(false);
    setTimeout(() => {
      if (currentIndex < cards.length - 1) {
        setCurrentIndex(c => c + 1);
      } else {
        // Deck finished, reload
        loadCards();
      }
    }, 300); // Wait for flip back
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-in fade-in duration-500 min-h-[80vh] flex flex-col">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-3xl font-bold text-white flex items-center">
           <Layers className="w-8 h-8 text-cyber mr-3" />
           {t(lang, 'flashcards_title')}
        </h1>
        <div className="flex bg-deep-panel border border-deep-border rounded-lg p-1">
          {['Vocabulary', 'Math'].map((c) => (
             <button
               key={c}
               onClick={() => setCategory(c as any)}
               className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${category === c ? 'bg-cyber text-black' : 'text-gray-400 hover:text-white'}`}
             >
               {c}
             </button>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center">
        {loading ? (
          <div className="flex flex-col items-center space-y-4">
             <div className="relative w-24 h-24">
               <div className="absolute inset-0 border-4 border-deep-border rounded-full"></div>
               <div className="absolute inset-0 border-4 border-t-cyber rounded-full animate-spin"></div>
             </div>
             <p className="text-cyber font-mono animate-pulse">Synthesizing Neural Data...</p>
          </div>
        ) : cards.length > 0 ? (
          <div className="w-full max-w-xl perspective-1000">
            <div 
              className={`relative w-full h-80 cursor-pointer transition-transform duration-500 transform-style-3d group ${isFlipped ? 'rotate-y-180' : ''}`}
              onClick={() => setIsFlipped(!isFlipped)}
            >
              {/* Front */}
              <div className="absolute inset-0 w-full h-full bg-deep-panel border border-deep-border rounded-3xl p-8 flex flex-col items-center justify-center backface-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)] group-hover:border-cyber/30 transition-colors">
                 <span className="absolute top-6 left-6 text-xs font-mono text-gray-500 uppercase tracking-widest">{category} Card {currentIndex + 1}/{cards.length}</span>
                 <h2 className="text-4xl font-bold text-white text-center">{cards[currentIndex].front}</h2>
                 <p className="absolute bottom-6 text-cyber/50 text-sm animate-bounce">{t(lang, 'flip_card')}</p>
              </div>

              {/* Back */}
              <div className="absolute inset-0 w-full h-full bg-cyber/10 border border-cyber/50 rounded-3xl p-8 flex flex-col items-center justify-center backface-hidden rotate-y-180 backdrop-blur-xl">
                 <Brain className="w-12 h-12 text-cyber mb-6 opacity-50" />
                 <p className="text-xl text-white text-center leading-relaxed font-medium">{cards[currentIndex].back}</p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex justify-center gap-6 mt-12">
               <button 
                 onClick={() => handleNext(false)}
                 className="flex items-center px-8 py-3 rounded-full border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all"
               >
                 <X className="w-5 h-5 mr-2" /> {t(lang, 'mark_review')}
               </button>
               <button 
                 onClick={() => handleNext(true)}
                 className="flex items-center px-8 py-3 rounded-full bg-cyber text-black font-bold hover:bg-white hover:scale-105 transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)]"
               >
                 <Check className="w-5 h-5 mr-2" /> {t(lang, 'mark_mastered')}
               </button>
            </div>
          </div>
        ) : (
          <div className="text-gray-400">No data.</div>
        )}
      </div>
    </div>
  );
};
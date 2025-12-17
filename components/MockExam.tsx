
import React, { useState, useEffect, useRef } from 'react';
import { Clock, Flag, ChevronLeft, ChevronRight, Calculator, Type, Grid, Eye, EyeOff, BookOpen, MoreVertical, X } from 'lucide-react';
import { ScientificCalculator } from './tools/ScientificCalculator';
import { ReferenceSheet } from './tools/ReferenceSheet';
import { t } from '../services/translations';
import { Language } from '../types';

interface MockExamProps {
  onExit: () => void;
  lang?: Language; // Optional prop, defaulting inside if needed
}

// Mock Data for Exam
const questions = [
  { id: 1, type: 'RW', text: "The following text is from Virginia Woolf's 1925 novel Mrs. Dalloway. Clarissa Dalloway is preparing for a party she is hosting that evening.\n\nMrs. Dalloway said she would buy the flowers herself. For Lucy had her work cut out for her. The doors would be taken off their hinges; Rumpelmayer's men were coming. And then, thought Clarissa Dalloway, what a morning—fresh as if issued to children on a beach.", question: "Which choice best describes the function of the underlined sentence in the text as a whole?", options: ["It sets up a character's motivation for an action described later.", "It provides a flashback to a childhood memory.", "It introduces a minor character who influences the plot.", "It establishes the setting of the party venue."] },
  { id: 2, type: 'RW', text: "Researchers have long debated the function of the stripes on zebras. A 2014 study by Tim Caro and colleagues suggests that the stripes deter biting flies. The study found that tabanid flies land on striped surfaces less frequently than on uniform surfaces.", question: "Which finding, if true, would most directly support Caro's hypothesis?", options: ["Zebras in areas with fewer biting flies have fewer stripes.", "Biting flies are attracted to the scent of zebras regardless of stripes.", "Other animals in the same habitat do not have stripes.", "Striped surfaces are hotter than uniform surfaces."] },
  { id: 3, type: 'Math', text: "If 3x + 12 = 24, what is the value of x + 4?", question: "", options: ["4", "8", "12", "16"] },
  { id: 4, type: 'Math', text: "A circle in the xy-plane has its center at (2, -3) and a radius of 5. Which of the following is the equation of the circle?", question: "", options: ["(x-2)² + (y+3)² = 25", "(x+2)² + (y-3)² = 25", "(x-2)² + (y+3)² = 5", "(x+2)² + (y-3)² = 5"] }
];

export const MockExam: React.FC<MockExamProps> = ({ onExit, lang = Language.ENGLISH }) => {
  const [timeLeft, setTimeLeft] = useState(32 * 60); 
  const endTimeRef = useRef<number>(Date.now() + 32 * 60 * 1000); // Calculate end time absolute timestamp
  
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [eliminated, setEliminated] = useState<Record<number, string[]>>({}); // Map Q ID to list of eliminated option texts
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [isCalcOpen, setIsCalcOpen] = useState(false);
  const [isRefOpen, setIsRefOpen] = useState(false);
  const [isTimerHidden, setIsTimerHidden] = useState(false);
  const [showDirections, setShowDirections] = useState(true);

  const currentQ = questions[currentQIndex];
  const totalQ = questions.length;

  useEffect(() => {
    // 10^40 FIX: Use Date.now() delta instead of simple decrement to prevent drift on inactive tabs
    const interval = setInterval(() => {
      const now = Date.now();
      const remaining = Math.max(0, Math.ceil((endTimeRef.current - now) / 1000));
      setTimeLeft(remaining);
      
      if (remaining <= 0) {
        clearInterval(interval);
        // Auto-submit logic would go here
      }
    }, 250); // High-frequency update for UI responsiveness
    return () => clearInterval(interval);
  }, []);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
        if (isReviewOpen) return;
        const key = e.key.toLowerCase();
        
        // Navigation
        if (key === 'arrowright' && currentQIndex < totalQ - 1) setCurrentQIndex(i => i + 1);
        if (key === 'arrowleft' && currentQIndex > 0) setCurrentQIndex(i => i - 1);
        
        // Answering (1/2/3/4 or A/B/C/D)
        if (['1', 'a'].includes(key)) handleOptionSelect(currentQ.options[0]);
        if (['2', 'b'].includes(key)) handleOptionSelect(currentQ.options[1]);
        if (['3', 'c'].includes(key)) handleOptionSelect(currentQ.options[2]);
        if (['4', 'd'].includes(key)) handleOptionSelect(currentQ.options[3]);
        
        // Flag
        if (key === 'f') toggleFlag();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentQIndex, isReviewOpen]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const toggleFlag = () => {
    setFlagged(prev => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }));
  };

  const handleOptionSelect = (opt: string) => {
    setAnswers(prev => ({ ...prev, [currentQ.id]: opt }));
  };

  const toggleElimination = (opt: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setEliminated(prev => {
      const currentList = prev[currentQ.id] || [];
      if (currentList.includes(opt)) {
        return { ...prev, [currentQ.id]: currentList.filter(o => o !== opt) };
      } else {
        return { ...prev, [currentQ.id]: [...currentList, opt] };
      }
    });
  };

  return (
    <div className="fixed inset-0 bg-white text-black z-[100] flex flex-col font-sans select-none">
      {/* Tools Layer */}
      {isCalcOpen && <ScientificCalculator onClose={() => setIsCalcOpen(false)} />}
      {isRefOpen && <ReferenceSheet onClose={() => setIsRefOpen(false)} />}
      
      {/* Bluebook Header */}
      <div className="h-16 border-b flex items-center justify-between px-6 bg-[#f7f7f7] shadow-sm relative z-50">
        <div className="flex items-center space-x-4">
          <div className="flex flex-col">
            <span className="font-bold text-lg text-gray-800">
               {currentQ.type === 'RW' ? t(lang, 'exam_section_rw') : t(lang, 'exam_section_math')}
            </span>
            <button 
               onClick={() => setShowDirections(!showDirections)} 
               className="text-xs text-blue-800 hover:underline text-left"
            >
               {showDirections ? 'Hide Directions' : 'Show Directions'}
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <div className="flex flex-col items-center w-24">
             {!isTimerHidden ? (
                <div className="font-mono text-xl font-bold flex items-center">
                  {formatTime(timeLeft)}
                </div>
             ) : (
                <div className="h-7 flex items-center text-gray-400 text-sm italic">Hidden</div>
             )}
             <button 
               onClick={() => setIsTimerHidden(!isTimerHidden)}
               className="text-[10px] text-blue-800 hover:underline uppercase tracking-wide"
             >
               {isTimerHidden ? t(lang, 'exam_show_timer') : t(lang, 'exam_hide_timer')}
             </button>
          </div>
          
          <div className="h-8 w-px bg-gray-300"></div>
          
          <div className="flex items-center space-x-2">
             <button 
                onClick={() => setIsCalcOpen(!isCalcOpen)}
                className={`flex flex-col items-center p-2 rounded hover:bg-gray-200 transition-colors ${isCalcOpen ? 'bg-gray-200 text-blue-800' : 'text-gray-600'}`}
                title={t(lang, 'exam_tool_calc')}
             >
                <Calculator className="w-5 h-5 mb-1" />
             </button>
             <button 
                onClick={() => setIsRefOpen(!isRefOpen)}
                className={`flex flex-col items-center p-2 rounded hover:bg-gray-200 transition-colors ${isRefOpen ? 'bg-gray-200 text-blue-800' : 'text-gray-600'}`}
                title={t(lang, 'exam_tool_ref')}
             >
                <BookOpen className="w-5 h-5 mb-1" />
             </button>
             <button 
                className="flex flex-col items-center p-2 rounded hover:bg-gray-200 transition-colors text-gray-600"
                title="Annotate (Select text)"
             >
                <Type className="w-5 h-5 mb-1" />
             </button>
             <button 
                onClick={() => setIsReviewOpen(true)}
                className="flex flex-col items-center p-2 rounded hover:bg-gray-200 transition-colors text-gray-600"
                title="Review Questions"
             >
                <MoreVertical className="w-5 h-5 mb-1" />
             </button>
          </div>

          <div className="h-8 w-px bg-gray-300"></div>
          
          <button 
             onClick={onExit}
             className="text-sm font-bold text-gray-600 hover:bg-gray-200 px-3 py-1 rounded transition-colors"
          >
            {t(lang, 'exam_exit')}
          </button>
        </div>
      </div>

      {/* Directions Bar */}
      {showDirections && (
         <div className="bg-gray-100 border-b px-6 py-2 text-sm text-gray-700 flex justify-between items-center animate-in slide-in-from-top-2">
            <p>Read the passage and question, then choose the best answer. You may use the tools provided.</p>
            <button onClick={() => setShowDirections(false)} className="text-gray-500 hover:text-black"><X className="w-4 h-4" /></button>
         </div>
      )}

      {/* Main Content Split */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Passage/Context */}
        <div className="w-1/2 border-r border-gray-300 flex flex-col bg-white">
           <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
              <div className="prose prose-lg max-w-none font-serif leading-loose text-gray-900 selection:bg-yellow-200 selection:text-black">
                {currentQ.text.split('\n\n').map((para, i) => (
                   <p key={i} className="mb-6">{para}</p>
                ))}
              </div>
           </div>
        </div>

        {/* Right: Question */}
        <div className="w-1/2 flex flex-col bg-[#fafafa]">
           <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
              <div className="flex items-center justify-between mb-6">
                 <div className="bg-black text-white px-3 py-1 text-xs font-bold rounded-sm shadow-sm">
                   {currentQIndex + 1}
                 </div>
                 <button 
                   onClick={toggleFlag}
                   className={`flex items-center text-sm font-bold transition-colors ${flagged[currentQ.id] ? 'text-red-600' : 'text-gray-500 hover:text-black'}`}
                   title="Shortcut: F"
                 >
                   <Flag className={`w-4 h-4 mr-2 ${flagged[currentQ.id] ? 'fill-current' : ''}`} /> 
                   {flagged[currentQ.id] ? 'Flagged' : t(lang, 'exam_tool_mark')}
                 </button>
              </div>
              
              <h3 className="text-xl font-medium mb-8 text-gray-900 leading-relaxed">
                {currentQ.question || "Solve the problem above."}
              </h3>

              <div className="space-y-3">
                {currentQ.options.map((option, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isEliminated = eliminated[currentQ.id]?.includes(option);
                  const isSelected = answers[currentQ.id] === option;

                  return (
                    <div 
                       key={idx} 
                       className={`relative group rounded-lg border-2 transition-all duration-200 
                         ${isSelected ? 'border-blue-700 bg-blue-50 shadow-md z-10' : 'border-gray-300 bg-white hover:border-gray-400'}
                         ${isEliminated ? 'opacity-50 grayscale' : ''}
                       `}
                    >
                       {/* Elimination Toggle */}
                       <button
                         onClick={(e) => toggleElimination(option, e)}
                         className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-red-500 p-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity"
                         title="Eliminate Answer"
                       >
                          {isEliminated ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                       </button>

                       {/* Strikethrough Line */}
                       {isEliminated && (
                          <div className="absolute inset-0 flex items-center pointer-events-none">
                             <div className="w-full h-px bg-gray-500"></div>
                          </div>
                       )}

                       <label className="flex items-start p-4 cursor-pointer w-full h-full relative z-10">
                         <div className={`w-7 h-7 rounded-full border flex-shrink-0 flex items-center justify-center mr-4 text-sm font-bold transition-colors
                            ${isSelected ? 'bg-blue-700 text-white border-blue-700' : 'border-gray-400 text-gray-600 group-hover:border-black group-hover:text-black'}
                         `}>
                           {letter}
                         </div>
                         <div className={`pt-0.5 text-lg leading-relaxed ${isEliminated ? 'text-gray-500 line-through decoration-transparent' : 'text-gray-800'}`}>
                           {option}
                         </div>
                         <input 
                           type="radio" 
                           name="option" 
                           checked={isSelected} 
                           onChange={() => !isEliminated && handleOptionSelect(option)}
                           className="hidden"
                         />
                         
                         {/* Shortcut Hint */}
                         <div className="absolute right-2 bottom-1 text-[10px] text-gray-300 opacity-0 group-hover:opacity-100 font-mono">
                            Key: {idx + 1}
                         </div>
                       </label>
                    </div>
                  );
                })}
              </div>
           </div>
        </div>
      </div>

      {/* Footer Toolbar */}
      <div className="h-16 border-t bg-[#f7f7f7] px-6 flex items-center justify-between shadow-[0_-2px_10px_rgba(0,0,0,0.05)] relative z-50">
        <div className="font-bold text-sm text-gray-700">
           Question {currentQIndex + 1} of {totalQ}
        </div>

        <div className="flex space-x-3">
          <button 
            disabled={currentQIndex === 0}
            onClick={() => setCurrentQIndex(q => q - 1)}
            className="px-6 py-2.5 bg-blue-700 text-white rounded font-bold hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
          >
            {t(lang, 'exam_btn_back')}
          </button>
          <button 
            disabled={currentQIndex === totalQ - 1}
            onClick={() => setCurrentQIndex(q => q + 1)}
            className="px-6 py-2.5 bg-blue-700 text-white rounded font-bold hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
          >
            {t(lang, 'exam_btn_next')}
          </button>
        </div>
      </div>

      {/* Review Overlay */}
      {isReviewOpen && (
         <div className="absolute inset-0 z-[100] bg-white flex flex-col animate-in fade-in slide-in-from-bottom-10 duration-300">
            <div className="h-16 border-b flex items-center justify-center px-6 bg-[#f7f7f7] relative">
               <h2 className="text-xl font-bold">{t(lang, 'exam_review_title')}</h2>
               <button onClick={() => setIsReviewOpen(false)} className="absolute right-6 top-1/2 transform -translate-y-1/2 text-blue-800 font-bold hover:underline">
                  Close
               </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-12">
               <div className="max-w-4xl mx-auto">
                  <div className="flex justify-center gap-8 mb-8 text-sm">
                     <div className="flex items-center"><div className="w-4 h-4 rounded-full border-2 border-dashed border-gray-400 mr-2"></div> {t(lang, 'exam_legend_unanswered')}</div>
                     <div className="flex items-center"><div className="w-4 h-4 rounded-full bg-blue-100 border border-blue-700 text-blue-900 font-bold flex items-center justify-center text-[10px] mr-2"></div> {t(lang, 'exam_legend_answered')}</div>
                     <div className="flex items-center"><Flag className="w-4 h-4 text-red-600 mr-2 fill-current" /> {t(lang, 'exam_legend_flagged')}</div>
                  </div>

                  <div className="grid grid-cols-5 gap-4">
                     {questions.map((q, idx) => {
                        const isAnswered = !!answers[q.id];
                        const isFlagged = !!flagged[q.id];
                        const isCurrent = idx === currentQIndex;

                        return (
                           <button 
                             key={q.id}
                             onClick={() => { setCurrentQIndex(idx); setIsReviewOpen(false); }}
                             className={`h-16 border-2 rounded-lg relative flex items-center justify-center text-lg font-bold transition-all hover:scale-105
                                ${isCurrent ? 'ring-2 ring-blue-500 ring-offset-2' : ''}
                                ${isAnswered ? 'bg-blue-50 border-blue-200 text-blue-900' : 'bg-white border-dashed border-gray-300 text-gray-500'}
                             `}
                           >
                              {idx + 1}
                              {isFlagged && <Flag className="absolute top-1 right-1 w-3 h-3 text-red-600 fill-current" />}
                           </button>
                        );
                     })}
                  </div>
               </div>
            </div>

            <div className="h-20 border-t bg-[#f7f7f7] flex items-center justify-center">
               <button onClick={onExit} className="px-8 py-3 bg-blue-700 text-white font-bold rounded shadow-lg hover:bg-blue-800 transition-colors">
                  {t(lang, 'exam_exit')}
               </button>
            </div>
         </div>
      )}
    </div>
  );
};

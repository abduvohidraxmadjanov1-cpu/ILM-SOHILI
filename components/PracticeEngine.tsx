
import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle, XCircle, Brain, ArrowRight, RefreshCw, AlertTriangle, PenTool, Eraser, Trash2, Scan, Mic, MicOff } from 'lucide-react';
import { getAIExplanation, generatePracticeQuestion, analyzeMathWork } from '../services/geminiService';
import { t } from '../services/translations';
import { Language, Question } from '../types';

interface PracticeProps {
  skill: string;
  language: Language;
}

export const PracticeEngine: React.FC<PracticeProps> = ({ skill, language }) => {
  // Persisted State
  const [streak, setStreak] = useState(() => parseInt(localStorage.getItem('pe_streak') || '0'));
  const [mastery, setMastery] = useState(() => parseInt(localStorage.getItem('pe_mastery') || '35'));

  const [loadingQuestion, setLoadingQuestion] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [aiTip, setAiTip] = useState<string>("");
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [isCanvasOpen, setIsCanvasOpen] = useState(false);
  const [isAnalyzingWork, setIsAnalyzingWork] = useState(false);
  const [workAnalysis, setWorkAnalysis] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [micAvailable, setMicAvailable] = useState(false);
  
  // Canvas Refs
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState<'pen' | 'eraser'>('pen');

  // Initial Question (Fallback)
  const [currentQ, setCurrentQ] = useState<Question>({
    id: 'q1',
    text: "If 3x + 12 = 24, what is the value of x?",
    options: ["2", "4", "6", "8"],
    correctAnswer: "4",
    skill: "Linear Equations",
    difficulty: "Medium",
    explanation: "Subtract 12 from both sides: 3x = 12. Divide by 3: x = 4."
  });

  // Save persistence on change
  useEffect(() => {
    localStorage.setItem('pe_streak', streak.toString());
    localStorage.setItem('pe_mastery', mastery.toString());
  }, [streak, mastery]);

  // --- Voice Recognition Setup ---
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // 10^40 FIX: Feature Detection for Speech Recognition to prevent crashes on Firefox/Unsupported Browsers
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      setMicAvailable(true);
      try {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false; // Stop after one phrase
        recognitionRef.current.interimResults = false;
        
        if (language === Language.UZBEK) recognitionRef.current.lang = 'uz-UZ';
        else if (language === Language.RUSSIAN) recognitionRef.current.lang = 'ru-RU';
        else recognitionRef.current.lang = 'en-US';

        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript.toLowerCase();
          handleVoiceCommand(transcript);
          setIsListening(false);
        };

        recognitionRef.current.onerror = (e: any) => {
           if (e.error !== 'no-speech') {
             console.warn("Speech recognition error", e);
           }
           setIsListening(false);
        }

        recognitionRef.current.onend = () => setIsListening(false);
      } catch (err) {
        console.error("Failed to initialize speech recognition", err);
        setMicAvailable(false);
      }
    } else {
      setMicAvailable(false);
    }
  }, [language, currentQ, feedback]);

  const handleVoiceCommand = (cmd: string) => {
    // Map voice to options
    if (cmd.includes('a') || cmd.includes('one') || cmd.includes('bir')) setSelectedOption(currentQ.options[0]);
    else if (cmd.includes('b') || cmd.includes('two') || cmd.includes('ikki')) setSelectedOption(currentQ.options[1]);
    else if (cmd.includes('c') || cmd.includes('three') || cmd.includes('uch')) setSelectedOption(currentQ.options[2]);
    else if (cmd.includes('d') || cmd.includes('four') || cmd.includes('tort')) setSelectedOption(currentQ.options[3]);
    else if (cmd.includes('check') || cmd.includes('tekshir')) handleSubmit();
    else if (cmd.includes('next') || cmd.includes('keyingi')) nextQuestion();
  };

  const toggleListening = async () => {
    if (!micAvailable || !recognitionRef.current) return;
    if (isListening) {
        try {
            recognitionRef.current.stop();
        } catch(e) { /* ignore already stopped */ }
        setIsListening(false);
    } else {
        try {
          // Pre-check permission to avoid audio-capture error
          if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
             const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
             stream.getTracks().forEach(track => track.stop());
          }
        } catch (err: any) {
           console.warn("Mic permission denied:", err.message);
           return;
        }

        try {
            recognitionRef.current.start();
            setIsListening(true);
        } catch (e) {
            console.error("Mic busy or unavailable", e);
            setIsListening(false);
        }
    }
  };

  // --- High-DPI Canvas Logic ---
  const initCanvas = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const parent = canvas.parentElement;
    if (!parent) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = parent.getBoundingClientRect();

    // Set actual size in memory (scaled to account for extra pixel density)
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    // Normalize coordinate system to use css pixels
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 3;
      contextRef.current = ctx;
    }
    
    // Set visible style width/height
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
  };

  useEffect(() => {
    if (isCanvasOpen) {
      // Delay init slightly to ensure DOM layout is complete
      const timer = setTimeout(() => {
          initCanvas();
      }, 50);
      window.addEventListener('resize', initCanvas);
      return () => {
          clearTimeout(timer);
          window.removeEventListener('resize', initCanvas);
      };
    }
  }, [isCanvasOpen]);

  const startDrawing = ({ nativeEvent }: React.MouseEvent) => {
    if (!contextRef.current) return;
    const { offsetX, offsetY } = nativeEvent;
    contextRef.current.beginPath();
    contextRef.current.moveTo(offsetX, offsetY);
    setIsDrawing(true);
  };

  const finishDrawing = () => {
    if (!contextRef.current) return;
    contextRef.current.closePath();
    setIsDrawing(false);
  };

  const draw = ({ nativeEvent }: React.MouseEvent) => {
    if (!isDrawing || !contextRef.current) return;
    const { offsetX, offsetY } = nativeEvent;
    
    if (tool === 'eraser') {
      contextRef.current.globalCompositeOperation = 'destination-out';
      contextRef.current.lineWidth = 20;
    } else {
      contextRef.current.globalCompositeOperation = 'source-over';
      contextRef.current.lineWidth = 3;
      contextRef.current.strokeStyle = '#00f0ff';
    }
    
    contextRef.current.lineTo(offsetX, offsetY);
    contextRef.current.stroke();
  };

  const clearCanvas = () => {
    if (canvasRef.current && contextRef.current) {
        // Clear based on actual pixel size
        contextRef.current.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
  };

  const handleAnalyzeWork = async () => {
    if (!canvasRef.current) return;
    setIsAnalyzingWork(true);
    const imageBase64 = canvasRef.current.toDataURL('image/png');
    const result = await analyzeMathWork(imageBase64, currentQ.text, language);
    setWorkAnalysis(result);
    setIsAnalyzingWork(false);
  };

  // --- Main Logic ---

  const handleSubmit = async () => {
    if (!selectedOption) return;

    const isCorrect = selectedOption === currentQ.correctAnswer;
    setFeedback(isCorrect ? 'correct' : 'incorrect');

    if (isCorrect) {
      setStreak(s => s + 1);
      setMastery(m => Math.min(100, m + 15));
    } else {
      setStreak(0);
      setMastery(m => Math.max(0, m - 10));
      setIsLoadingAi(true);
      const tip = await getAIExplanation(currentQ.text, selectedOption, language);
      setAiTip(tip);
      setIsLoadingAi(false);
    }
  };

  const nextQuestion = async () => {
    setLoadingQuestion(true);
    const difficulty = feedback === 'incorrect' ? 'Easy' : (streak > 2 ? 'Hard' : 'Medium');
    const newQ = await generatePracticeQuestion(skill, difficulty, language);
    
    if (newQ) {
      setCurrentQ(newQ);
    }
    
    // Reset states
    setSelectedOption(null);
    setFeedback(null);
    setAiTip("");
    setWorkAnalysis(null);
    clearCanvas();
    setLoadingQuestion(false);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 animate-in fade-in duration-500">
      
      {/* Header Stat Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 bg-deep-panel p-6 rounded-2xl border border-deep-border shadow-lg">
        <div className="mb-4 md:mb-0">
          <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">{skill}</h2>
          <div className="flex items-center text-sm text-gray-400">
             <Brain className="w-4 h-4 mr-2 text-cyber animate-pulse" />
             Adaptive Mode: <span className="text-cyber ml-1">{mastery >= 80 ? 'Mastery' : 'Drilling'}</span>
          </div>
        </div>
        <div className="w-full md:w-auto text-right">
          <div className="text-xs text-gray-400 mb-2 uppercase tracking-widest">Skill Mastery</div>
          <div className="w-full md:w-64 h-3 bg-deep-border rounded-full overflow-hidden relative">
             <div className="absolute inset-0 bg-cyber/10"></div>
            <div 
              className="h-full bg-gradient-to-r from-cyber-dark to-cyber transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(0,240,255,0.6)]"
              style={{ width: `${mastery}%` }}
            ></div>
          </div>
          <div className="text-cyber text-lg font-mono mt-2 font-bold">{mastery}%</div>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="relative">
        
        {/* Canvas Layer - Toggleable */}
        <div className={`absolute inset-0 z-20 pointer-events-none transition-opacity duration-300 ${isCanvasOpen ? 'opacity-100' : 'opacity-0'}`}>
           <div className="absolute right-4 top-4 flex flex-col gap-2 pointer-events-auto">
              <button 
                onClick={() => setTool('pen')}
                className={`p-3 rounded-full shadow-lg ${tool === 'pen' ? 'bg-cyber text-black' : 'bg-black/80 text-cyber border border-cyber/50'}`}
              >
                <PenTool className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setTool('eraser')}
                className={`p-3 rounded-full shadow-lg ${tool === 'eraser' ? 'bg-cyber text-black' : 'bg-black/80 text-cyber border border-cyber/50'}`}
              >
                <Eraser className="w-5 h-5" />
              </button>
              <button 
                onClick={clearCanvas}
                className="p-3 rounded-full bg-black/80 text-red-500 border border-red-500/50 shadow-lg hover:bg-red-500/20"
              >
                <Trash2 className="w-5 h-5" />
              </button>
              <button 
                onClick={handleAnalyzeWork}
                disabled={isAnalyzingWork}
                className="p-3 rounded-full bg-black/80 text-purple-400 border border-purple-500/50 shadow-lg hover:bg-purple-500/20"
                title={t(language, 'scratchpad_analyze')}
              >
                 {isAnalyzingWork ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Scan className="w-5 h-5" />}
              </button>
           </div>
           
           <canvas
             ref={canvasRef}
             onMouseDown={startDrawing}
             onMouseUp={finishDrawing}
             onMouseLeave={finishDrawing}
             onMouseMove={draw}
             className="w-full h-full cursor-crosshair pointer-events-auto"
           />
        </div>

        {/* Question Card */}
        <div className="bg-deep-panel border border-deep-border rounded-3xl p-6 md:p-12 shadow-2xl relative overflow-hidden min-h-[600px] flex flex-col">
          {/* Decorative background element */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-cyber/5 rounded-full blur-[100px]"></div>
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-purple-500/5 rounded-full blur-[100px]"></div>

          {loadingQuestion ? (
            <div className="flex-1 flex flex-col items-center justify-center space-y-4">
               <RefreshCw className="w-12 h-12 text-cyber animate-spin" />
               <p className="text-cyber font-mono animate-pulse">Generating tailored problem...</p>
            </div>
          ) : (
            <div className="relative z-10 w-full max-w-3xl mx-auto flex-1 flex flex-col">
              {/* Question Meta */}
              <div className="flex items-center justify-between mb-8">
                 <div className="flex gap-2">
                   <span className="inline-block px-4 py-1.5 rounded-full bg-cyber/10 border border-cyber/20 text-xs text-cyber font-bold tracking-widest uppercase">
                     {currentQ.difficulty}
                   </span>
                   <button 
                     onClick={() => setIsCanvasOpen(!isCanvasOpen)}
                     className={`px-4 py-1.5 rounded-full border text-xs font-bold tracking-widest uppercase transition-all ${isCanvasOpen ? 'bg-purple-500/20 border-purple-500 text-purple-400' : 'bg-gray-800 border-gray-700 text-gray-400'}`}
                   >
                     {t(language, 'scratchpad_toggle')}
                   </button>
                 </div>

                 <div className="flex space-x-1">
                   {[...Array(3)].map((_, i) => (
                     <div key={i} className={`w-2 h-2 rounded-full ${i < streak ? 'bg-green-400 shadow-[0_0_5px_#4ade80]' : 'bg-gray-800'}`}></div>
                   ))}
                 </div>
              </div>

              {/* Work Analysis Result */}
              {workAnalysis && (
                 <div className="mb-6 bg-purple-900/20 border border-purple-500/30 p-4 rounded-xl animate-in slide-in-from-top-4">
                    <div className="flex items-center gap-2 text-purple-400 font-bold mb-2">
                       <Scan className="w-4 h-4" /> {t(language, 'ai_vision_insight')}
                    </div>
                    <p className="text-sm text-gray-300 italic">"{workAnalysis}"</p>
                 </div>
              )}

              {/* Question Text */}
              <h3 className="text-2xl md:text-3xl text-white font-medium mb-10 leading-relaxed font-serif">
                {currentQ.text}
              </h3>

              {/* Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                {currentQ.options?.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => !feedback && setSelectedOption(opt)}
                    disabled={!!feedback}
                    className={`p-5 text-left rounded-xl border-2 transition-all duration-200 group relative overflow-hidden ${
                      selectedOption === opt 
                        ? 'border-cyber bg-cyber/5 text-white shadow-[0_0_20px_rgba(0,240,255,0.15)]' 
                        : 'border-deep-border bg-black/20 text-gray-400 hover:border-gray-600 hover:bg-white/5'
                    } ${feedback === 'correct' && opt === currentQ.correctAnswer ? '!border-green-500 !bg-green-500/10' : ''}
                      ${feedback === 'incorrect' && opt === selectedOption ? '!border-red-500 !bg-red-500/10' : ''}
                    `}
                  >
                    <span className={`font-mono mr-4 text-lg inline-block w-8 ${selectedOption === opt ? 'text-cyber' : 'text-gray-600'}`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-lg">{opt}</span>
                  </button>
                ))}
              </div>

              {/* Action Area */}
              <div className="mt-auto">
                {!feedback ? (
                  <div className="flex gap-4">
                     <button
                       onClick={handleSubmit}
                       disabled={!selectedOption}
                       className={`flex-1 py-4 rounded-xl font-bold tracking-widest uppercase transition-all transform duration-200
                         ${selectedOption 
                           ? 'bg-cyber text-black hover:bg-white hover:scale-[1.02] shadow-[0_0_30px_rgba(0,240,255,0.3)]' 
                           : 'bg-deep-border/50 text-gray-600 cursor-not-allowed border border-deep-border'}
                       `}
                     >
                       {t(language, 'check_answer')}
                     </button>
                     
                     <button
                       onClick={toggleListening}
                       disabled={!micAvailable}
                       className={`w-16 flex items-center justify-center rounded-xl border transition-all ${isListening ? 'bg-red-500 border-red-500 text-white animate-pulse' : 'bg-black/40 border-deep-border text-cyber hover:bg-white/5'} ${!micAvailable ? 'opacity-50 cursor-not-allowed' : ''}`}
                       title={micAvailable ? "Voice Answer" : "Microphone Unavailable"}
                     >
                        {isListening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                     </button>
                  </div>
                ) : (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className={`p-6 rounded-xl mb-6 border ${feedback === 'correct' ? 'border-green-500/30 bg-green-900/10' : 'border-red-500/30 bg-red-900/10'}`}>
                      <div className="flex items-start">
                        {feedback === 'correct' ? (
                          <CheckCircle className="w-8 h-8 text-green-400 mr-4 flex-shrink-0 mt-1" />
                        ) : (
                          <XCircle className="w-8 h-8 text-red-400 mr-4 flex-shrink-0 mt-1" />
                        )}
                        <div className="flex-1">
                          <h4 className={`text-xl font-bold mb-2 ${feedback === 'correct' ? 'text-green-400' : 'text-red-400'}`}>
                            {t(language, feedback)}
                          </h4>
                          <p className="text-gray-300 leading-relaxed border-l-2 border-white/10 pl-4 my-2">{currentQ.explanation}</p>
                          
                          {feedback === 'incorrect' && (
                            <div className="mt-4 pt-4 border-t border-white/10 bg-black/20 -mx-6 -mb-6 p-6 rounded-b-xl">
                              <div className="flex items-center text-cyber text-sm mb-3 font-bold tracking-wide uppercase">
                                <Brain className="w-4 h-4 mr-2" /> AI Tutor Insight
                              </div>
                              {isLoadingAi ? (
                                 <div className="space-y-2">
                                   <div className="h-2 w-full bg-deep-border animate-pulse rounded"></div>
                                   <div className="h-2 w-3/4 bg-deep-border animate-pulse rounded"></div>
                                 </div>
                              ) : (
                                <p className="text-cyan-100/90 italic font-medium leading-relaxed">"{aiTip}"</p>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <button
                      onClick={nextQuestion}
                      className="w-full py-4 rounded-xl bg-white text-black font-bold tracking-widest uppercase hover:bg-gray-200 flex items-center justify-center gap-3 transition-all hover:gap-5 shadow-lg shadow-white/10"
                    >
                      {t(language, 'next_challenge')} <ArrowRight className="w-6 h-6" />
                    </button>
                  </div>
                )}
                
                {isListening && !feedback && (
                   <p className="text-center text-xs text-cyber animate-pulse mt-4">{t(language, 'voice_answer_hint')}</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Bot, Mic, MicOff, Volume2, VolumeX, AlertCircle } from 'lucide-react';
import { chatWithAI } from '../services/geminiService';
import { t } from '../services/translations';
import { Language } from '../types';

interface AITutorProps {
  lang: Language;
}

interface Message {
  role: 'user' | 'ai';
  text: string;
}

export const AITutor: React.FC<AITutorProps> = ({ lang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', text: "Hello! I'm your SAT AI Tutor. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speechEnabled, setSpeechEnabled] = useState(true);
  const [micAvailable, setMicAvailable] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // 10^40 FIX: Ensure SpeechRecognition exists before instantiation
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
        setMicAvailable(true);
        try {
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = false;
            recognitionRef.current.interimResults = false;
            
            // Set language based on prop
            if (lang === Language.UZBEK) recognitionRef.current.lang = 'uz-UZ';
            else if (lang === Language.RUSSIAN) recognitionRef.current.lang = 'ru-RU';
            else recognitionRef.current.lang = 'en-US';

            recognitionRef.current.onresult = (event: any) => {
                const transcript = event.results[0][0].transcript;
                setInput(transcript);
                setIsListening(false);
            };

            recognitionRef.current.onerror = (event: any) => {
                if (event.error !== 'no-speech') {
                   console.error("SR Error:", event.error);
                }
                setIsListening(false);
            };

            recognitionRef.current.onend = () => {
                setIsListening(false);
            };
        } catch (e) {
            console.error("SR Init Failed", e);
            setMicAvailable(false);
        }
    } else {
      setMicAvailable(false);
    }
  }, [lang]);

  const speak = (text: string) => {
    if (!speechEnabled || !window.speechSynthesis) return;
    
    // Cancel any previous speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    // Select voice based on lang
    const voices = window.speechSynthesis.getVoices();
    // Try to find a good voice
    if (lang === Language.ENGLISH) {
       utterance.lang = 'en-US';
       const googleVoice = voices.find(v => v.name.includes('Google US English'));
       if (googleVoice) utterance.voice = googleVoice;
    } else if (lang === Language.RUSSIAN) {
       utterance.lang = 'ru-RU';
    } else {
       // Uzbek might not have a dedicated voice on all browsers, fallback to generic or similar
       utterance.lang = 'tr-TR'; // Turkish often sounds closer than English for Uzbek logic if Uz unavailable
    }
    
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  };

  const toggleListening = async () => {
    if (!micAvailable || !recognitionRef.current) return;
    
    if (isListening) {
        try {
            recognitionRef.current.stop();
        } catch(e) { /* ignore */ }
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
            console.error("Speech recognition already started or busy", e);
        }
    }
  };

  const handleSend = async (manualInput?: string) => {
    const textToSend = manualInput || input;
    if (!textToSend.trim()) return;
    
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: textToSend }]);
    setIsTyping(true);

    const history = messages.map(m => m.text);
    const response = await chatWithAI(textToSend, history, lang);

    setMessages(prev => [...prev, { role: 'ai', text: response }]);
    setIsTyping(false);
    speak(response);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999]">
      {/* Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center justify-center w-16 h-16 bg-deep-panel border border-cyber/50 rounded-full shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:scale-110 transition-transform duration-300"
        >
          <div className="absolute inset-0 bg-cyber opacity-20 rounded-full animate-ping"></div>
          <Bot className="w-8 h-8 text-cyber group-hover:rotate-12 transition-transform" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-96 h-[500px] bg-deep-panel/95 backdrop-blur-xl border border-cyber/30 rounded-2xl shadow-2xl flex flex-col animate-in slide-in-from-bottom-10 zoom-in-95 duration-300">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-deep-border bg-cyber/5 rounded-t-2xl">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-cyber animate-pulse" />
              <span className="font-bold text-white">AI Tutor</span>
              <span className="text-[10px] text-cyber border border-cyber rounded px-1">ONLINE</span>
            </div>
            <div className="flex items-center gap-2">
                <button 
                  onClick={() => setSpeechEnabled(!speechEnabled)}
                  className={`text-gray-400 hover:text-white transition-colors p-1 rounded ${speechEnabled ? 'text-cyber' : ''}`}
                  title="Toggle Text-to-Speech"
                >
                  {speechEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-cyber text-black rounded-tr-none font-medium' 
                    : 'bg-deep-border text-gray-200 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-deep-border p-3 rounded-xl rounded-tl-none flex space-x-1">
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-deep-border">
            {isListening && (
                <div className="mb-2 text-xs text-cyber animate-pulse text-center">
                    <Mic className="w-3 h-3 inline mr-1" /> {t(lang, 'voice_listening')}
                </div>
            )}
            <div className="relative flex gap-2">
               {micAvailable ? (
                 <button
                    onClick={toggleListening}
                    className={`p-3 rounded-full transition-all ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-deep-border text-cyber hover:bg-cyber/10'}`}
                 >
                    {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                 </button>
               ) : (
                 <div className="p-3 rounded-full bg-deep-border text-gray-600 cursor-not-allowed" title="Microphone Unavailable">
                    <AlertCircle className="w-4 h-4" />
                 </div>
               )}
              <div className="relative flex-1">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder={t(lang, 'ai_tutor_placeholder')}
                    className="w-full bg-black/50 border border-deep-border rounded-full py-3 px-4 pr-12 text-sm text-white focus:outline-none focus:border-cyber/50 focus:ring-1 focus:ring-cyber/50 transition-all placeholder-gray-500"
                />
                <button 
                    onClick={() => handleSend()}
                    disabled={!input.trim()}
                    className="absolute right-2 top-2 p-1.5 bg-cyber text-black rounded-full hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

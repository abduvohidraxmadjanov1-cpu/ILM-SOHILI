import React, { useState, useEffect, useRef } from 'react';
import { Headphones, Volume2, VolumeX, Activity, CloudRain, Wind } from 'lucide-react';
import { t } from '../services/translations';
import { Language } from '../types';

interface AtmosphereProps {
  lang: Language;
}

export const Atmosphere: React.FC<AtmosphereProps> = ({ lang }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [mode, setMode] = useState<'brown' | 'pink'>('brown');
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  // Generate Noise Buffer
  const createNoiseBuffer = (ctx: AudioContext, type: 'pink' | 'brown') => {
    const bufferSize = 2 * ctx.sampleRate;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = buffer.getChannelData(0);
    
    if (type === 'pink') {
        let b0, b1, b2, b3, b4, b5, b6;
        b0 = b1 = b2 = b3 = b4 = b5 = b6 = 0.0;
        for (let i = 0; i < bufferSize; i++) {
            const white = Math.random() * 2 - 1;
            b0 = 0.99886 * b0 + white * 0.0555179;
            b1 = 0.99332 * b1 + white * 0.0750759;
            b2 = 0.96900 * b2 + white * 0.1538520;
            b3 = 0.86650 * b3 + white * 0.3104856;
            b4 = 0.55000 * b4 + white * 0.5329522;
            b5 = -0.7616 * b5 - white * 0.0168980;
            output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
            output[i] *= 0.11; // (roughly) compensate for gain
            b6 = white * 0.115926;
        }
    } else {
        // Brown
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
            const white = Math.random() * 2 - 1;
            output[i] = (lastOut + (0.02 * white)) / 1.02;
            lastOut = output[i];
            output[i] *= 3.5; // (roughly) compensate for gain
        }
    }
    return buffer;
  };

  const toggleAudio = async () => {
    if (isPlaying) {
        audioContextRef.current?.close();
        audioContextRef.current = null;
        setIsPlaying(false);
    } else {
        try {
            const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
            const ctx = new AudioContext();
            audioContextRef.current = ctx;

            const buffer = createNoiseBuffer(ctx, mode);
            const source = ctx.createBufferSource();
            source.buffer = buffer;
            source.loop = true;

            const gainNode = ctx.createGain();
            gainNode.gain.value = 0.05; // Low volume
            gainNodeRef.current = gainNode;

            source.connect(gainNode);
            gainNode.connect(ctx.destination);
            source.start();
            setIsPlaying(true);
        } catch (e) {
            console.error("Audio init failed", e);
        }
    }
  };

  // Restart if mode changes while playing
  useEffect(() => {
    if (isPlaying) {
        toggleAudio(); // Stop
        setTimeout(toggleAudio, 50); // Start new
    }
  }, [mode]);

  return (
    <div className={`fixed bottom-6 left-6 z-[9990] transition-all duration-300 ${isExpanded ? 'w-64' : 'w-12'} bg-deep-panel/90 backdrop-blur border border-deep-border rounded-full shadow-2xl overflow-hidden`}>
       <div className="flex items-center h-12">
          <button 
             onClick={() => setIsExpanded(!isExpanded)}
             className="w-12 h-12 flex items-center justify-center text-cyber hover:text-white transition-colors flex-shrink-0"
          >
             {isPlaying ? <Activity className="w-5 h-5 animate-pulse" /> : <Headphones className="w-5 h-5" />}
          </button>
          
          {isExpanded && (
             <div className="flex items-center flex-1 pr-4 gap-2 animate-in fade-in slide-in-from-left-4">
                <button 
                  onClick={() => setMode('brown')}
                  className={`p-1.5 rounded-full ${mode === 'brown' ? 'bg-cyber text-black' : 'text-gray-400 hover:text-white'}`}
                  title={t(lang, 'sound_brown')}
                >
                  <Wind className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setMode('pink')}
                  className={`p-1.5 rounded-full ${mode === 'pink' ? 'bg-cyber text-black' : 'text-gray-400 hover:text-white'}`}
                  title={t(lang, 'sound_pink')}
                >
                  <CloudRain className="w-4 h-4" />
                </button>
                <div className="w-px h-4 bg-gray-700 mx-1"></div>
                <button 
                  onClick={toggleAudio}
                  className={`p-1.5 rounded-full ${isPlaying ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}
                >
                  {isPlaying ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
             </div>
          )}
       </div>
    </div>
  );
};
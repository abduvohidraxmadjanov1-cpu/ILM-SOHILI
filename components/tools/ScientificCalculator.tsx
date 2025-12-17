
import React, { useState, useRef, useEffect } from 'react';
import { X, GripHorizontal, Delete, Divide, Plus, Minus } from 'lucide-react';

interface CalculatorProps {
  onClose: () => void;
}

export const ScientificCalculator: React.FC<CalculatorProps> = ({ onClose }) => {
  const [display, setDisplay] = useState('0');
  const [memory, setMemory] = useState<number | null>(null);
  const [expression, setExpression] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 20, y: 100 });
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  
  const nodeRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    if (nodeRef.current) {
        const rect = nodeRef.current.getBoundingClientRect();
        setDragOffset({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        setPosition({
          x: e.clientX - dragOffset.x,
          y: e.clientY - dragOffset.y
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset]);

  const handleInput = (val: string) => {
    if (display === 'Error') setDisplay(val);
    else if (display === '0' && val !== '.') setDisplay(val);
    else setDisplay(prev => prev + val);
  };

  const calculate = () => {
    try {
      // Basic sanitization
      const result = eval(display.replace('^', '**').replace('√', 'Math.sqrt').replace('π', 'Math.PI').replace('sin', 'Math.sin').replace('cos', 'Math.cos').replace('tan', 'Math.tan').replace('log', 'Math.log10').replace('ln', 'Math.log'));
      setDisplay(String(Number(result.toFixed(8)))); // Precision limit
      setExpression(display + ' =');
    } catch (e) {
      setDisplay('Error');
    }
  };

  const clear = () => {
    setDisplay('0');
    setExpression('');
  };

  const backspace = () => {
    setDisplay(prev => prev.length > 1 ? prev.slice(0, -1) : '0');
  };

  const functionBtnClass = "bg-gray-700 hover:bg-gray-600 text-white rounded p-2 text-xs font-bold transition-colors shadow-inner";
  const numBtnClass = "bg-gray-800 hover:bg-gray-700 text-white rounded p-3 text-lg font-bold transition-colors shadow-[0_2px_0_rgba(0,0,0,0.5)] active:translate-y-[2px] active:shadow-none";
  const opBtnClass = "bg-cyber/20 hover:bg-cyber/30 text-cyber rounded p-3 text-lg font-bold transition-colors border border-cyber/30 shadow-[0_0_10px_rgba(0,240,255,0.1)]";

  return (
    <div 
      ref={nodeRef}
      className="fixed z-[9999] w-80 bg-[#121212]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_20px_60px_-10px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col"
      style={{ left: position.x, top: position.y }}
    >
      {/* Header */}
      <div 
        className="h-10 bg-gradient-to-r from-gray-900 to-black border-b border-white/5 flex items-center justify-between px-3 cursor-move select-none"
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center gap-2 text-xs font-bold text-gray-400">
           <GripHorizontal className="w-4 h-4" /> SCIENTIFIC
        </div>
        <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
           <X className="w-4 h-4" />
        </button>
      </div>

      {/* Screen */}
      <div className="p-4 bg-black/50 text-right">
         <div className="h-6 text-xs text-gray-500 font-mono mb-1 truncate">{expression}</div>
         <div className="text-3xl font-mono text-white truncate tracking-wider">{display}</div>
      </div>

      {/* Controls */}
      <div className="p-4 grid grid-cols-4 gap-2">
         {/* Row 1 - Scientific */}
         <button onClick={() => handleInput('sin(')} className={functionBtnClass}>sin</button>
         <button onClick={() => handleInput('cos(')} className={functionBtnClass}>cos</button>
         <button onClick={() => handleInput('tan(')} className={functionBtnClass}>tan</button>
         <button onClick={() => handleInput('π')} className={functionBtnClass}>π</button>
         
         {/* Row 2 - Scientific */}
         <button onClick={() => handleInput('^')} className={functionBtnClass}>x^y</button>
         <button onClick={() => handleInput('√(')} className={functionBtnClass}>√</button>
         <button onClick={() => handleInput('log(')} className={functionBtnClass}>log</button>
         <button onClick={() => handleInput('ln(')} className={functionBtnClass}>ln</button>

         {/* Row 3 - Memory/Clear */}
         <button onClick={() => setDisplay('(')} className={functionBtnClass}>(</button>
         <button onClick={() => setDisplay(')')} className={functionBtnClass}>)</button>
         <button onClick={clear} className="bg-red-900/40 text-red-400 hover:bg-red-900/60 rounded p-2 text-xs font-bold transition-colors">AC</button>
         <button onClick={backspace} className="bg-orange-900/40 text-orange-400 hover:bg-orange-900/60 rounded p-2 flex items-center justify-center transition-colors"><Delete className="w-4 h-4" /></button>

         {/* Numpad */}
         <button onClick={() => handleInput('7')} className={numBtnClass}>7</button>
         <button onClick={() => handleInput('8')} className={numBtnClass}>8</button>
         <button onClick={() => handleInput('9')} className={numBtnClass}>9</button>
         <button onClick={() => handleInput('/')} className={opBtnClass}><Divide className="w-5 h-5 mx-auto" /></button>

         <button onClick={() => handleInput('4')} className={numBtnClass}>4</button>
         <button onClick={() => handleInput('5')} className={numBtnClass}>5</button>
         <button onClick={() => handleInput('6')} className={numBtnClass}>6</button>
         <button onClick={() => handleInput('*')} className={opBtnClass}>×</button>

         <button onClick={() => handleInput('1')} className={numBtnClass}>1</button>
         <button onClick={() => handleInput('2')} className={numBtnClass}>2</button>
         <button onClick={() => handleInput('3')} className={numBtnClass}>3</button>
         <button onClick={() => handleInput('-')} className={opBtnClass}><Minus className="w-5 h-5 mx-auto" /></button>

         <button onClick={() => handleInput('0')} className={numBtnClass}>0</button>
         <button onClick={() => handleInput('.')} className={numBtnClass}>.</button>
         <button onClick={calculate} className="bg-cyber text-black rounded p-3 text-lg font-bold hover:bg-white transition-colors shadow-[0_0_15px_rgba(0,240,255,0.4)]">=</button>
         <button onClick={() => handleInput('+')} className={opBtnClass}><Plus className="w-5 h-5 mx-auto" /></button>
      </div>
    </div>
  );
};

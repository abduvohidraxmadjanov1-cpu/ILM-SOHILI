
import React from 'react';
import { X, Box, Triangle, Circle, Cylinder, Square } from 'lucide-react';

interface ReferenceSheetProps {
  onClose: () => void;
}

export const ReferenceSheet: React.FC<ReferenceSheetProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-4xl bg-white text-black rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="h-12 bg-gray-100 border-b flex items-center justify-between px-4">
          <span className="font-bold text-lg">Reference Sheet</span>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-8">
           <h3 className="font-serif text-xl font-bold mb-6 border-b pb-2">Area and Volume Formulas</h3>
           
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {/* Circle */}
              <div className="flex flex-col items-center">
                 <div className="w-24 h-24 border-2 border-black rounded-full flex items-center justify-center relative mb-2">
                    <div className="absolute top-1/2 left-1/2 w-12 h-px bg-black origin-left transform rotate-[-45deg]"></div>
                    <span className="absolute top-8 left-14 text-xs italic">r</span>
                 </div>
                 <div className="text-center font-serif">
                    <div className="font-bold">A = πr²</div>
                    <div>C = 2πr</div>
                 </div>
              </div>

              {/* Rectangle */}
              <div className="flex flex-col items-center">
                 <div className="w-28 h-16 border-2 border-black mb-10 relative">
                    <span className="absolute -left-4 top-6 text-xs italic">w</span>
                    <span className="absolute bottom-[-16px] left-10 text-xs italic">l</span>
                 </div>
                 <div className="text-center font-serif">
                    <div className="font-bold">A = lw</div>
                 </div>
              </div>

              {/* Triangle */}
              <div className="flex flex-col items-center">
                 <div className="w-0 h-0 border-l-[30px] border-l-transparent border-r-[30px] border-r-transparent border-b-[60px] border-b-black mb-4 relative">
                 </div>
                 <div className="text-center font-serif">
                    <div className="font-bold">A = ½bh</div>
                 </div>
              </div>

              {/* Box */}
              <div className="flex flex-col items-center">
                 <Box className="w-20 h-20 text-black mb-2" />
                 <div className="text-center font-serif">
                    <div className="font-bold">V = lwh</div>
                 </div>
              </div>
           </div>
           
           <h3 className="font-serif text-xl font-bold mt-12 mb-6 border-b pb-2">Special Triangles</h3>
           <div className="flex justify-around">
              <div className="text-center p-4 bg-gray-50 rounded">
                 <h4 className="font-bold mb-2">Pythagorean Theorem</h4>
                 <div className="text-xl font-serif">a² + b² = c²</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded">
                 <h4 className="font-bold mb-2">30-60-90 Triangle</h4>
                 <div className="text-sm font-serif">x, x√3, 2x</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded">
                 <h4 className="font-bold mb-2">45-45-90 Triangle</h4>
                 <div className="text-sm font-serif">s, s, s√2</div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

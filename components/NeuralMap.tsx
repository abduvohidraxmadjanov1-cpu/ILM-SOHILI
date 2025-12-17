import React, { useState, useEffect, useRef } from 'react';
import { GitBranch, Network, Hexagon, Circle } from 'lucide-react';
import { t } from '../services/translations';
import { Language } from '../types';

interface NeuralMapProps {
  lang: Language;
}

interface Node {
  id: string;
  x: number;
  y: number;
  label: string;
  type: 'root' | 'category' | 'skill';
  status: 'locked' | 'unlocked' | 'mastered' | 'struggle';
  connections: string[];
}

const initialNodes: Node[] = [
  { id: 'root', x: 400, y: 300, label: 'SAT 1600', type: 'root', status: 'unlocked', connections: ['math', 'rw'] },
  // Categories
  { id: 'math', x: 250, y: 300, label: 'Math', type: 'category', status: 'unlocked', connections: ['alg', 'geo', 'adv'] },
  { id: 'rw', x: 550, y: 300, label: 'R&W', type: 'category', status: 'unlocked', connections: ['info', 'craft', 'expr'] },
  // Math Skills
  { id: 'alg', x: 150, y: 200, label: 'Algebra', type: 'skill', status: 'mastered', connections: [] },
  { id: 'geo', x: 150, y: 400, label: 'Geometry', type: 'skill', status: 'struggle', connections: [] },
  { id: 'adv', x: 100, y: 300, label: 'Adv Math', type: 'skill', status: 'locked', connections: [] },
  // RW Skills
  { id: 'info', x: 650, y: 200, label: 'Information', type: 'skill', status: 'mastered', connections: [] },
  { id: 'craft', x: 650, y: 400, label: 'Craft', type: 'skill', status: 'unlocked', connections: [] },
  { id: 'expr', x: 700, y: 300, label: 'Expression', type: 'skill', status: 'locked', connections: [] },
];

export const NeuralMap: React.FC<NeuralMapProps> = ({ lang }) => {
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Animation pulse
  const [pulse, setPulse] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setPulse(p => (p + 1) % 100);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const getNodeColor = (status: string) => {
    switch (status) {
      case 'mastered': return '#4ade80'; // green
      case 'struggle': return '#f87171'; // red
      case 'unlocked': return '#00f0ff'; // cyber
      case 'locked': return '#374151'; // gray
      default: return '#fff';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-in fade-in duration-700">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center justify-center gap-3">
          <Network className="w-10 h-10 text-cyber" />
          {t(lang, 'map_title')}
        </h1>
        <p className="text-gray-400">{t(lang, 'map_desc')}</p>
      </div>

      <div className="relative w-full h-[600px] bg-deep-panel rounded-3xl border border-deep-border overflow-hidden shadow-2xl group cursor-grab active:cursor-grabbing">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-900 via-deep-panel to-black opacity-80"></div>
        
        {/* Grid Background */}
        <div className="absolute inset-0" style={{ 
            backgroundImage: 'linear-gradient(rgba(0, 240, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 240, 255, 0.05) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
        }}></div>

        <svg ref={svgRef} className="absolute inset-0 w-full h-full pointer-events-none">
          {/* Connections */}
          {nodes.map(node => 
            node.connections.map(targetId => {
              const target = nodes.find(n => n.id === targetId);
              if (!target) return null;
              return (
                <line 
                  key={`${node.id}-${targetId}`}
                  x1={node.x} y1={node.y}
                  x2={target.x} y2={target.y}
                  stroke={getNodeColor(target.status)}
                  strokeWidth="2"
                  strokeOpacity="0.3"
                  strokeDasharray="5,5"
                  className="animate-pulse"
                />
              );
            })
          )}
        </svg>

        {/* Nodes */}
        {nodes.map(node => (
          <div
            key={node.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
            style={{ left: node.x, top: node.y }}
            onMouseEnter={() => setHoveredNode(node.id)}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <div className={`relative flex items-center justify-center 
              ${node.type === 'root' ? 'w-24 h-24' : node.type === 'category' ? 'w-16 h-16' : 'w-12 h-12'}
              rounded-full border-2 transition-all duration-300
              ${hoveredNode === node.id ? 'scale-110 shadow-[0_0_20px_currentColor]' : ''}
              ${node.status === 'locked' ? 'bg-gray-900 border-gray-700' : 'bg-black/80'}
            `}
            style={{ borderColor: getNodeColor(node.status), color: getNodeColor(node.status) }}
            >
               {/* Inner Pulse */}
               {node.status !== 'locked' && (
                 <div className="absolute inset-0 rounded-full bg-current opacity-20 animate-ping"></div>
               )}
               
               {node.type === 'root' ? <Hexagon className="w-10 h-10" /> : 
                node.type === 'category' ? <GitBranch className="w-6 h-6" /> : 
                <Circle className="w-4 h-4 fill-current" />}
            </div>
            
            {/* Label */}
            <div className={`absolute top-full mt-2 left-1/2 transform -translate-x-1/2 text-center whitespace-nowrap
               ${hoveredNode === node.id ? 'text-white font-bold scale-110' : 'text-gray-400 text-xs'}
               transition-all duration-300 bg-black/50 px-2 py-1 rounded backdrop-blur-sm
            `}>
              {node.label}
            </div>
            
            {/* Hover Detail */}
            {hoveredNode === node.id && (
               <div className="absolute bottom-full mb-4 left-1/2 transform -translate-x-1/2 bg-deep-panel border border-cyber/30 p-4 rounded-xl w-48 shadow-[0_0_30px_rgba(0,0,0,0.5)] z-50 pointer-events-none animate-in fade-in slide-in-from-bottom-2">
                  <h4 className="text-white font-bold mb-1">{node.label}</h4>
                  <p className="text-xs text-gray-400 capitalize mb-2">Status: <span style={{ color: getNodeColor(node.status) }}>{node.status}</span></p>
                  <div className="w-full bg-gray-800 h-1 rounded-full overflow-hidden">
                     <div className="h-full bg-cyber w-2/3"></div>
                  </div>
                  <p className="text-[10px] text-gray-500 mt-1 text-right">67% Proficiency</p>
               </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="mt-8 flex justify-center gap-8 text-xs font-mono text-gray-400">
         <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-green-400 mr-2 shadow-[0_0_5px_currentColor]"></div>Mastered</div>
         <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-[#00f0ff] mr-2 shadow-[0_0_5px_currentColor]"></div>Unlocked</div>
         <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-red-400 mr-2 shadow-[0_0_5px_currentColor]"></div>Struggle</div>
         <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-gray-600 mr-2"></div>Locked</div>
      </div>
    </div>
  );
};
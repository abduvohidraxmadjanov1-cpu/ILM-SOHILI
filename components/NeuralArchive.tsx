import React, { useState } from 'react';
import { Database, Search, Hash, BookOpen, PenTool, Layers } from 'lucide-react';
import { t } from '../services/translations';
import { Language, ArchiveItem } from '../types';

interface ArchiveProps {
  lang: Language;
}

const archiveData: ArchiveItem[] = [
  { 
    id: '1', 
    title: 'Quadratic Formula', 
    category: 'Math', 
    content: 'x = (-b ± √(b² - 4ac)) / 2a. Used to find roots of ax² + bx + c = 0. The term under the root (b²-4ac) is the Discriminant.', 
    tags: ['Algebra', 'Quadratics', 'Roots'] 
  },
  { 
    id: '2', 
    title: 'Semicolon Usage', 
    category: 'Writing', 
    content: 'Use a semicolon to join two independent clauses that are closely related in thought. Example: "I love the SAT; it determines my future."', 
    tags: ['Grammar', 'Punctuation', 'Clauses'] 
  },
  { 
    id: '3', 
    title: 'Circle Equation', 
    category: 'Math', 
    content: '(x - h)² + (y - k)² = r². Center is (h, k) and r is the radius.', 
    tags: ['Geometry', 'Circles', 'Formulas'] 
  },
  { 
    id: '4', 
    title: 'Transition Words', 
    category: 'Reading', 
    content: 'Contrast: However, On the other hand. Addition: Furthermore, Moreover. Causation: Therefore, Consequently.', 
    tags: ['Vocabulary', 'Transitions', 'Logic'] 
  },
  { 
    id: '5', 
    title: 'Vertex Form', 
    category: 'Math', 
    content: 'y = a(x - h)² + k. The vertex is at (h, k). If a > 0, parabola opens up.', 
    tags: ['Algebra', 'Quadratics', 'Parabolas'] 
  },
  { 
    id: '6', 
    title: 'Dangling Modifier', 
    category: 'Writing', 
    content: 'A modifier must be placed next to the word it describes. Incorrect: "Walking down the street, the trees looked beautiful." (Trees cannot walk).', 
    tags: ['Grammar', 'Modifiers', 'Syntax'] 
  }
];

export const NeuralArchive: React.FC<ArchiveProps> = ({ lang }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'All' | 'Math' | 'Writing' | 'Reading'>('All');

  const filteredData = archiveData.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFilter = filter === 'All' || item.category === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-in fade-in duration-700">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center justify-center gap-3">
          <Database className="w-10 h-10 text-cyber" />
          {t(lang, 'archive_title')}
        </h1>
        <p className="text-gray-400">{t(lang, 'archive_desc')}</p>
      </div>

      {/* Search & Filter */}
      <div className="max-w-3xl mx-auto mb-12 space-y-6">
         <div className="relative group">
            <Search className="absolute left-4 top-4 w-5 h-5 text-gray-500 group-focus-within:text-cyber transition-colors" />
            <input 
              type="text" 
              placeholder={t(lang, 'search_archive')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-deep-panel border border-deep-border rounded-2xl py-4 pl-12 pr-6 text-white focus:border-cyber outline-none transition-all shadow-lg focus:shadow-[0_0_20px_rgba(0,240,255,0.1)]"
            />
         </div>

         <div className="flex justify-center gap-2">
            {[
              { id: 'All', icon: Layers },
              { id: 'Math', icon: Hash },
              { id: 'Writing', icon: PenTool },
              { id: 'Reading', icon: BookOpen }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id as any)}
                className={`flex items-center px-4 py-2 rounded-lg border transition-all ${filter === cat.id ? 'bg-cyber text-black border-cyber' : 'bg-transparent text-gray-400 border-deep-border hover:border-gray-500'}`}
              >
                <cat.icon className="w-4 h-4 mr-2" />
                {cat.id}
              </button>
            ))}
         </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {filteredData.map((item) => (
           <div key={item.id} className="bg-deep-panel rounded-xl border border-deep-border p-6 hover:border-cyber/50 transition-all hover:-translate-y-1 group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                 {item.category === 'Math' && <Hash className="w-24 h-24" />}
                 {item.category === 'Writing' && <PenTool className="w-24 h-24" />}
                 {item.category === 'Reading' && <BookOpen className="w-24 h-24" />}
              </div>
              
              <div className="relative z-10">
                 <div className={`inline-flex items-center px-2 py-1 rounded text-xs font-bold uppercase mb-4 ${
                    item.category === 'Math' ? 'bg-blue-500/10 text-blue-400' :
                    item.category === 'Writing' ? 'bg-green-500/10 text-green-400' :
                    'bg-orange-500/10 text-orange-400'
                 }`}>
                    {item.category}
                 </div>
                 
                 <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyber transition-colors">{item.title}</h3>
                 <p className="text-gray-400 text-sm leading-relaxed mb-4">{item.content}</p>
                 
                 <div className="flex flex-wrap gap-2">
                    {item.tags.map(tag => (
                      <span key={tag} className="text-xs font-mono text-gray-600 bg-black/50 px-2 py-1 rounded border border-white/5">
                        #{tag}
                      </span>
                    ))}
                 </div>
              </div>
           </div>
         ))}
      </div>
      
      {filteredData.length === 0 && (
         <div className="text-center text-gray-500 py-12">
            No data chips found matching query.
         </div>
      )}
    </div>
  );
};
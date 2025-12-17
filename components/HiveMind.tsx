import React, { useState } from 'react';
import { Share2, MessageSquare, ThumbsUp, Hash, Search, Radio, CheckCircle2, MoreHorizontal } from 'lucide-react';
import { t } from '../services/translations';
import { Language, ForumPost } from '../types';

interface HiveMindProps {
  lang: Language;
}

const mockPosts: ForumPost[] = [
  {
    id: '1',
    author: 'Azizbek K.',
    avatar: '👨‍🎓',
    title: 'Help with harder Quadratics?',
    content: 'I keep getting stuck on questions where the coefficient of x² is negative. Does anyone have a shortcut?',
    category: 'Math',
    upvotes: 42,
    comments: 15,
    isSolved: true,
    timestamp: '2h ago',
    tags: ['Algebra', 'Hard']
  },
  {
    id: '2',
    author: 'Sarah J.',
    avatar: '👩‍💻',
    title: 'Vocab in Context strategy',
    content: 'Are we supposed to read the whole paragraph or just the sentence? I feel like I run out of time.',
    category: 'Reading',
    upvotes: 28,
    comments: 8,
    isSolved: false,
    timestamp: '5h ago',
    tags: ['Strategy', 'Time Management']
  },
  {
    id: '3',
    author: 'Dmitry V.',
    avatar: '🚀',
    title: 'Is Desmos allowed for every math question?',
    content: 'Or just the calculator section? I heard Digital SAT is different.',
    category: 'General',
    upvotes: 156,
    comments: 42,
    isSolved: true,
    timestamp: '1d ago',
    tags: ['Tools', 'Desmos']
  }
];

export const HiveMind: React.FC<HiveMindProps> = ({ lang }) => {
  const [posts, setPosts] = useState<ForumPost[]>(mockPosts);
  const [filter, setFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'Trending' | 'New'>('Trending');

  const handleUpvote = (id: string) => {
    setPosts(prev => prev.map(p => p.id === id ? { ...p, upvotes: p.upvotes + 1 } : p));
  };

  const filteredPosts = posts.filter(p => filter === 'All' || p.category === filter);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 animate-in fade-in duration-700">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center justify-center gap-3">
          <Share2 className="w-10 h-10 text-cyber" />
          {t(lang, 'hive_title')}
        </h1>
        <p className="text-gray-400">{t(lang, 'hive_desc')}</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Controls */}
        <div className="w-full md:w-64 space-y-6">
          <button className="w-full py-4 bg-cyber text-black font-bold rounded-xl hover:bg-white transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)] flex items-center justify-center gap-2">
            <Radio className="w-5 h-5 animate-pulse" /> {t(lang, 'create_post')}
          </button>

          <div className="bg-deep-panel rounded-xl border border-deep-border p-4">
            <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-4">Channels</h3>
            <div className="space-y-2">
              {['All', 'Math', 'Reading', 'Writing', 'General'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${filter === cat ? 'bg-cyber/10 text-cyber border border-cyber/20' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                >
                  # {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Feed */}
        <div className="flex-1 space-y-4">
          {/* Filters */}
          <div className="flex justify-between items-center bg-deep-panel p-2 rounded-xl border border-deep-border">
             <div className="relative flex-1 mr-4">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
                <input 
                  type="text" 
                  placeholder="Search transmissions..."
                  className="w-full bg-black/50 border-none rounded-lg py-2 pl-10 pr-4 text-sm text-white focus:ring-1 focus:ring-cyber"
                />
             </div>
             <div className="flex bg-black/50 rounded-lg p-1">
                <button 
                  onClick={() => setSortBy('Trending')}
                  className={`px-3 py-1.5 rounded text-xs font-bold transition-colors ${sortBy === 'Trending' ? 'bg-cyber/20 text-cyber' : 'text-gray-500 hover:text-white'}`}
                >
                  Trending
                </button>
                <button 
                  onClick={() => setSortBy('New')}
                  className={`px-3 py-1.5 rounded text-xs font-bold transition-colors ${sortBy === 'New' ? 'bg-cyber/20 text-cyber' : 'text-gray-500 hover:text-white'}`}
                >
                  New
                </button>
             </div>
          </div>

          {filteredPosts.map((post) => (
            <div key={post.id} className="bg-deep-panel border border-deep-border rounded-xl p-6 hover:border-cyber/30 transition-all group">
               <div className="flex items-start gap-4">
                  {/* Vote Column */}
                  <div className="flex flex-col items-center gap-1">
                     <button 
                       onClick={() => handleUpvote(post.id)}
                       className="p-1.5 rounded-lg hover:bg-cyber/10 hover:text-cyber text-gray-500 transition-colors"
                     >
                       <ThumbsUp className="w-5 h-5" />
                     </button>
                     <span className="font-mono font-bold text-white">{post.upvotes}</span>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                     <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                           <span className="text-xl bg-gray-800 rounded-full w-8 h-8 flex items-center justify-center">{post.avatar}</span>
                           <span className="font-bold text-sm text-gray-300">{post.author}</span>
                           <span className="text-xs text-gray-600">• {post.timestamp}</span>
                        </div>
                        <div className="flex items-center gap-2">
                           {post.isSolved && (
                             <span className="px-2 py-1 rounded bg-green-500/10 text-green-400 text-xs font-bold border border-green-500/20 flex items-center">
                               <CheckCircle2 className="w-3 h-3 mr-1" /> Solved
                             </span>
                           )}
                           <span className={`px-2 py-1 rounded text-xs font-bold border ${
                             post.category === 'Math' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 
                             post.category === 'Reading' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' : 
                             'bg-gray-500/10 text-gray-400 border-gray-500/20'
                           }`}>
                             {post.category}
                           </span>
                        </div>
                     </div>

                     <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyber transition-colors cursor-pointer">{post.title}</h3>
                     <p className="text-gray-400 text-sm leading-relaxed mb-4">{post.content}</p>

                     <div className="flex items-center justify-between">
                        <div className="flex gap-2">
                           {post.tags.map(tag => (
                             <span key={tag} className="flex items-center text-xs text-gray-500 bg-black/40 px-2 py-1 rounded">
                               <Hash className="w-3 h-3 mr-1 opacity-50" /> {tag}
                             </span>
                           ))}
                        </div>
                        <div className="flex items-center gap-4 text-xs text-gray-500 font-bold">
                           <button className="flex items-center gap-1 hover:text-white transition-colors">
                             <MessageSquare className="w-4 h-4" /> {post.comments} Comments
                           </button>
                           <button className="hover:text-white transition-colors">
                             <MoreHorizontal className="w-4 h-4" />
                           </button>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
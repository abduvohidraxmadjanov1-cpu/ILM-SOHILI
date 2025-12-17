import React, { useState } from 'react';
import { ChevronDown, ChevronRight, CheckCircle, Circle, PlayCircle, BookOpen } from 'lucide-react';

const courses = [
  {
    id: 'math',
    title: 'SAT Math',
    description: 'Master algebra, geometry, and advanced math concepts.',
    modules: [
      { id: 'm1', title: 'Heart of Algebra', topics: ['Linear Equations', 'Systems of Equations', 'Linear Inequalities'] },
      { id: 'm2', title: 'Problem Solving and Data Analysis', topics: ['Ratios and Percentages', 'Scatterplots', 'Probability'] },
      { id: 'm3', title: 'Passport to Advanced Math', topics: ['Quadratics', 'Exponential Functions', 'Polynomials'] },
      { id: 'm4', title: 'Geometry and Trigonometry', topics: ['Area and Volume', 'Lines and Angles', 'Right Triangles'] }
    ]
  },
  {
    id: 'rw',
    title: 'Reading & Writing',
    description: 'Develop critical reading and standard English convention skills.',
    modules: [
      { id: 'rw1', title: 'Information and Ideas', topics: ['Command of Evidence', 'Central Ideas', 'Inferences'] },
      { id: 'rw2', title: 'Craft and Structure', topics: ['Words in Context', 'Text Structure', 'Cross-Text Connections'] },
      { id: 'rw3', title: 'Expression of Ideas', topics: ['Rhetorical Synthesis', 'Transitions'] },
      { id: 'rw4', title: 'Standard English Conventions', topics: ['Boundaries', 'Form, Structure, and Sense'] }
    ]
  }
];

export const Courses: React.FC = () => {
  const [expandedModule, setExpandedModule] = useState<string | null>('m1');

  const toggleModule = (id: string) => {
    setExpandedModule(expandedModule === id ? null : id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Academic Curriculum</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          A structured path to 1600. Our modules are designed to break down complex topics into atomic concepts.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {courses.map((course) => (
          <div key={course.id} className="bg-deep-panel rounded-2xl border border-deep-border overflow-hidden">
            <div className="p-6 border-b border-deep-border bg-gradient-to-r from-deep-panel to-deep-border/30">
              <h2 className="text-2xl font-bold text-white flex items-center">
                <BookOpen className="w-6 h-6 text-cyber mr-3" />
                {course.title}
              </h2>
              <p className="text-gray-400 mt-2 text-sm">{course.description}</p>
            </div>
            
            <div className="divide-y divide-deep-border">
              {course.modules.map((module) => (
                <div key={module.id} className="bg-deep-black/20">
                  <button
                    onClick={() => toggleModule(module.id)}
                    className="w-full flex items-center justify-between p-5 hover:bg-white/5 transition-colors"
                  >
                    <span className="font-semibold text-gray-200 text-left">{module.title}</span>
                    {expandedModule === module.id ? (
                      <ChevronDown className="w-5 h-5 text-cyber" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-gray-500" />
                    )}
                  </button>
                  
                  {expandedModule === module.id && (
                    <div className="bg-black/40 p-5 pt-0 space-y-2 animate-in slide-in-from-top-2">
                      {module.topics.map((topic, idx) => (
                        <div key={idx} className="flex items-center p-3 rounded-lg hover:bg-white/5 cursor-pointer group transition-all">
                          {idx === 0 ? (
                            <CheckCircle className="w-4 h-4 text-green-500 mr-3" />
                          ) : (
                            <Circle className="w-4 h-4 text-gray-600 mr-3 group-hover:text-cyber transition-colors" />
                          )}
                          <span className={`text-sm ${idx === 0 ? 'text-gray-300 line-through decoration-green-500/50' : 'text-gray-400 group-hover:text-white'}`}>
                            {topic}
                          </span>
                          <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                            <PlayCircle className="w-4 h-4 text-cyber" />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
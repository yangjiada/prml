import React, { useState } from 'react';
import { SECTIONS } from './data/content';
import { SectionId } from './types';
import { Menu, ChevronRight, BookOpen, Activity, GitBranch, AlertTriangle, Scale, Network } from 'lucide-react';

const ICONS: Record<SectionId, React.ReactNode> = {
  [SectionId.INTRO]: <BookOpen size={18} />,
  [SectionId.POLY_FIT]: <Activity size={18} />,
  [SectionId.PROBABILITY]: <Scale size={18} />,
  [SectionId.MODEL_SELECTION]: <GitBranch size={18} />,
  [SectionId.CURSE_DIM]: <AlertTriangle size={18} />,
  [SectionId.DECISION]: <Network size={18} />,
  [SectionId.INFO_THEORY]: <Activity size={18} />,
};

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionId>(SectionId.INTRO);
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const currentContent = SECTIONS.find(s => s.id === activeSection);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 w-full bg-slate-900 text-white p-4 z-20 flex justify-between items-center shadow-md">
        <h1 className="font-bold">PRML Ch.1</h1>
        <button onClick={() => setSidebarOpen(!isSidebarOpen)}>
          <Menu />
        </button>
      </div>

      {/* Sidebar */}
      <aside 
        className={`
          fixed lg:static top-0 left-0 h-full z-10 w-72 bg-slate-900 text-slate-300 flex flex-col transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          pt-16 lg:pt-0
        `}
      >
        <div className="p-6 border-b border-slate-800 hidden lg:block">
          <h1 className="text-xl font-bold text-white tracking-tight">PRML Interactive</h1>
          <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider">Chapter 1: Introduction</p>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-3">
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <button
                  onClick={() => {
                    setActiveSection(section.id);
                    if (window.innerWidth < 1024) setSidebarOpen(false);
                  }}
                  className={`
                    w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors
                    ${activeSection === section.id 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' 
                      : 'hover:bg-slate-800 hover:text-white'}
                  `}
                >
                  {ICONS[section.id]}
                  <span className="truncate text-left">{section.title}</span>
                  {activeSection === section.id && <ChevronRight size={14} className="ml-auto" />}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        
        <div className="p-4 border-t border-slate-800 text-xs text-slate-500">
           Based on C.M. Bishop's PRML
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 h-full overflow-y-auto pt-16 lg:pt-0 scroll-smooth">
        <div className="max-w-4xl mx-auto p-6 lg:p-12">
          {currentContent ? (
            <div className="animate-fade-in">
              <header className="mb-8 border-b border-slate-200 pb-6">
                <div className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-2">
                  Chapter 1
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">
                  {currentContent.title}
                </h2>
                <p className="text-xl text-slate-500 font-serif italic">
                  {currentContent.subtitle}
                </p>
              </header>
              
              <div className="prose prose-slate max-w-none prose-lg prose-headings:font-bold prose-a:text-blue-600">
                {currentContent.content}
              </div>

              {/* Navigation Footer */}
              <div className="mt-16 pt-8 border-t border-slate-200 flex justify-between">
                <button 
                  onClick={() => {
                     const idx = SECTIONS.findIndex(s => s.id === activeSection);
                     if (idx > 0) setActiveSection(SECTIONS[idx - 1].id);
                  }}
                  disabled={activeSection === SECTIONS[0].id}
                  className="text-sm font-medium text-slate-500 hover:text-blue-600 disabled:opacity-30 disabled:hover:text-slate-500 transition-colors"
                >
                  ← Previous Section
                </button>
                <button 
                  onClick={() => {
                     const idx = SECTIONS.findIndex(s => s.id === activeSection);
                     if (idx < SECTIONS.length - 1) setActiveSection(SECTIONS[idx + 1].id);
                  }}
                  disabled={activeSection === SECTIONS[SECTIONS.length - 1].id}
                  className="text-sm font-medium text-slate-500 hover:text-blue-600 disabled:opacity-30 disabled:hover:text-slate-500 transition-colors"
                >
                  Next Section →
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-slate-400">
              Select a section to begin
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
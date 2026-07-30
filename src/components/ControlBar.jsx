import React from 'react';
import { Play, RotateCcw, Cpu, ChevronRight } from 'lucide-react';

export default function ControlBar({ mode, setMode, subAlgo, setSubAlgo, onPlay, isRunning, speed, setSpeed, onReset }) {
  const sortingAlgos = [
    { id: 'bubble', label: 'Bubble' },
    { id: 'selection', label: 'Selection' },
    { id: 'insertion', label: 'Insertion' },
    { id: 'merge', label: 'Merge' },
  ];

  const llOps = [
    { id: 'insertStart', label: 'Add Start' },
    { id: 'insertEnd', label: 'Add End' },
    { id: 'deleteStart', label: 'Del Start' },
    { id: 'deleteEnd', label: 'Del End' },
  ];

  return (
    <header className="border-b border-gray-100 bg-white sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-6 py-4 flex flex-col gap-4">
        
        {/* Main Tabs */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl text-accent-pro">
            <Cpu size={28} /> <span>AlgoScribe Studio</span>
          </div>
          <div className="bg-gray-100 p-1 rounded-2xl flex">
            {['sorting', 'linkedlist', 'quiz'].map(t => (
              <button 
                key={t} onClick={() => setMode(t)}
                className={`px-6 py-2 rounded-xl text-sm font-bold capitalize transition-all ${mode === t ? 'bg-white text-accent-pro shadow-sm' : 'text-gray-400'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Sub-Menu */}
        {mode !== 'quiz' && (
          <div className="flex items-center justify-between border-t border-gray-50 pt-4 animate-fade-in">
            <div className="flex gap-2">
              {(mode === 'sorting' ? sortingAlgos : llOps).map(item => (
                <button
                  key={item.id} onClick={() => setSubAlgo(item.id)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold border transition-all ${subAlgo === item.id ? 'bg-accent-pro border-accent-pro text-white' : 'bg-white border-gray-200 text-gray-500'}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-4">
              <input type="range" min="50" max="800" value={speed} onChange={(e) => setSpeed(e.target.value)} className="w-24 accent-accent-pro" />
              <button onClick={onReset} className="p-2 text-gray-400 hover:text-accent-pro"><RotateCcw size={18}/></button>
              <button onClick={onPlay} disabled={isRunning} className="bg-accent-pro text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 disabled:opacity-50">
                <Play size={16} fill="currentColor"/> Run
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
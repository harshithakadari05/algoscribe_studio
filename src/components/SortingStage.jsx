import React from 'react';

export default function SortingStage({ array, pJ, pMin }) {
  return (
    <div className="flex items-center justify-center gap-6">
      {array.map((val, idx) => {
        let status = "bg-white border-gray-200 text-gray-700";
        if (idx === pJ || idx === pJ + 1) status = "bg-amber-400 border-amber-500 text-white scale-125 z-10 shadow-lg";
        if (idx === pMin) status = "bg-purple-500 border-purple-600 text-white scale-125 z-10 shadow-lg";

        return (
          <div 
            key={idx}
            className={`w-16 h-16 rounded-full border-4 flex items-center justify-center text-xl font-black ball-transition ${status}`}
          >
            {val}
          </div>
        );
      })}
    </div>
  );
}
import React from 'react';

const CODES = {
  bubble: ["for i in 0..n-1:", "  for j in 0..n-i-1:", "    if arr[j] > arr[j+1]:", "      swap(arr[j], arr[j+1])"],
  selection: ["for i in 0..n-1:", "  min_idx = i", "  for j in i+1..n:", "    if arr[j] < arr[min_idx]:", "      min_idx = j", "  swap(arr[i], arr[min_idx])"],
  insertStart: ["Node* newNode = new Node(val)", "newNode->next = head", "head = newNode"]
};

export default function CodePanel({ subAlgo, activeLine }) {
  const lines = CODES[subAlgo] || ["// Logic processing..."];

  return (
    <div className="bg-gray-900 rounded-3xl p-6 font-mono text-sm overflow-hidden shadow-2xl border border-gray-800">
      <div className="text-gray-500 mb-4 flex items-center gap-2 border-b border-gray-800 pb-2">
        <div className="w-3 h-3 rounded-full bg-red-500"/>
        <div className="w-3 h-3 rounded-full bg-amber-500"/>
        <div className="w-3 h-3 rounded-full bg-green-500"/>
        <span className="ml-2 text-xs uppercase tracking-widest font-bold">PseudoCode Execution</span>
      </div>
      {lines.map((line, i) => (
        <div key={i} className={`py-1 px-4 rounded-lg transition-all ${activeLine === i ? 'bg-accent-pro/20 text-accent-pro border-l-4 border-accent-pro' : 'text-gray-400'}`}>
          <span className="mr-4 text-gray-700">{i + 1}</span>
          {line}
        </div>
      ))}
    </div>
  );
}
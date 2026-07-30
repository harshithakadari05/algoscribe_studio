import React from 'react';
import { ArrowRight, PlusCircle } from 'lucide-react';

export default function LinkedListStage({ listNodes, activeNode }) {
  // Sort list arrays so nodes display in pointer sequence
  const getOrderedNodes = () => {
    if (listNodes.length === 0) return [];
    let ordered = [];
    let current = listNodes.find(n => n.id === 1); // Start at Mock Head
    
    while (current) {
      ordered.push(current);
      current = listNodes.find(n => n.id === current.next);
    }
    
    // Catch orphaned/newly unlinked allocated nodes
    listNodes.forEach(n => {
      if (!ordered.find(o => o.id === n.id)) ordered.push(n);
    });
    return ordered;
  };

  const ordered = getOrderedNodes();

  return (
    <div className="w-full flex flex-wrap items-center justify-center gap-6 py-6 transition-all">
      {ordered.map((node) => {
        const isCurrentActive = node.id === activeNode;
        
        return (
          <div key={node.id} className="flex items-center gap-4 animate-fadeIn">
            {/* The Structured Node Block */}
            <div className={`flex items-center border rounded-xl overflow-hidden shadow-xs font-mono text-sm transition-all duration-300 ${
              node.isNew ? 'border-dashed border-green-500 bg-green-50/40 ring-4 ring-green-100' :
              isCurrentActive ? 'border-amber-500 bg-amber-50 ring-4 ring-amber-100 scale-105' : 'border-gray-200 bg-white'
            }`}>
              {/* Data Segment */}
              <div className={`px-4 py-3 font-bold border-r ${node.isNew ? 'border-green-200 text-green-700' : isCurrentActive ? 'border-amber-200 text-amber-800' : 'border-gray-100 text-gray-700'}`}>
                {node.val}
              </div>
              {/* Next Memory Address Pointer Segment */}
              <div className="px-3 py-3 text-xs bg-gray-50 font-medium text-gray-400">
                {node.next ? `PTR → 0x${node.next}` : 'NULL'}
              </div>
            </div>

            {/* Logical Arrow Connector Link */}
            {node.next ? (
              <ArrowRight size={18} className={isCurrentActive ? 'text-amber-500 animate-pulse' : 'text-gray-300'} />
            ) : !node.isNew ? (
              <span className="text-xs font-bold text-gray-300 border px-2 py-1 rounded-md bg-gray-100/50">∅</span>
            ) : (
              <span className="text-xs font-bold text-green-500 border border-green-200 px-2 py-1 rounded-md bg-green-50">New Node</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
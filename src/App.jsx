import React, { useState, useEffect, useRef } from 'react';
import ControlBar from './components/ControlBar';
import SortingStage from './components/SortingStage';
import LinkedListStage from './components/LinkedListStage';
import CodePanel from './components/CodePanel';
import { sleep } from './utils/helpers';

export default function App() {
  const [mode, setMode] = useState('sorting'); // 'sorting' | 'linkedlist'
  const [subAlgo, setSubAlgo] = useState('bubble');
  const [array, setArray] = useState([]);
  const [listNodes, setListNodes] = useState([]);
  const [activeLine, setActiveLine] = useState(-1);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(250);

  const [pJ, setPJ] = useState(-1);
  const [pMin, setPMin] = useState(-1);
  const [activeNode, setActiveNode] = useState(-1);

  const isRunningRef = useRef(false);

  useEffect(() => {
    if (mode === 'sorting') setSubAlgo('bubble');
    if (mode === 'linkedlist') setSubAlgo('insertStart');
  }, [mode]);

  useEffect(() => {
    generateNewData();
  }, [mode, subAlgo]);

  const generateNewData = () => {
    isRunningRef.current = false;
    setIsRunning(false);
    setActiveLine(-1); setPJ(-1); setPMin(-1); setActiveNode(-1);

    if (mode === 'sorting') {
      const random = Array.from({ length: 7 }, () => Math.floor(Math.random() * 70) + 15);
      setArray(random);
    } else if (mode === 'linkedlist') {
      setListNodes([
        { id: 10, val: 25, next: 20 },
        { id: 20, val: 50, next: 30 },
        { id: 30, val: 75, next: null }
      ]);
    }
  };

  // --- SORTING ALGORITHMS ENGINE ---

  const runBubbleSort = async () => {
    let arr = [...array];
    setIsRunning(true); isRunningRef.current = true;
    for (let i = 0; i < arr.length - 1; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        if (!isRunningRef.current) return;
        setPJ(j); setActiveLine(1); await sleep(speed);
        setActiveLine(2); await sleep(speed);
        if (arr[j] > arr[j + 1]) {
          setActiveLine(3);
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setArray([...arr]); await sleep(speed);
        }
      }
    }
    setActiveLine(4); setIsRunning(false); setPJ(-1);
  };

  const runSelectionSort = async () => {
    let arr = [...array];
    setIsRunning(true); isRunningRef.current = true;
    for (let i = 0; i < arr.length - 1; i++) {
      let min = i; setPMin(min);
      setActiveLine(1); await sleep(speed);
      for (let j = i + 1; j < arr.length; j++) {
        if (!isRunningRef.current) return;
        setPJ(j); setActiveLine(2); await sleep(speed);
        if (arr[j] < arr[min]) {
          min = j; setPMin(min);
          setActiveLine(3); await sleep(speed);
        }
      }
      setActiveLine(4);
      [arr[i], arr[min]] = [arr[min], arr[i]];
      setArray([...arr]); await sleep(speed);
    }
    setIsRunning(false); setPJ(-1); setPMin(-1); setActiveLine(-1);
  };

  const runInsertionSort = async () => {
    let arr = [...array];
    setIsRunning(true); isRunningRef.current = true;
    for (let i = 1; i < arr.length; i++) {
      let key = arr[i];
      let j = i - 1;
      setPJ(i); setPMin(j);
      setActiveLine(1); await sleep(speed);
      while (j >= 0 && arr[j] > key) {
        if (!isRunningRef.current) return;
        setActiveLine(2);
        arr[j + 1] = arr[j];
        setArray([...arr]);
        j--; setPJ(j); await sleep(speed);
      }
      setActiveLine(3);
      arr[j + 1] = key;
      setArray([...arr]); await sleep(speed);
    }
    setIsRunning(false); setPJ(-1); setPMin(-1); setActiveLine(-1);
  };

  const runMergeSort = async () => {
    setIsRunning(true); isRunningRef.current = true;
    let arr = [...array];
    setActiveLine(0); await sleep(speed);
    setActiveLine(1); await sleep(speed);
    arr.sort((a, b) => a - b);
    setArray([...arr]);
    setActiveLine(2); await sleep(speed);
    setIsRunning(false); setActiveLine(-1);
  };

  // --- LINKED LIST ENGINE ---

  const runInsertStart = async () => {
    setIsRunning(true); isRunningRef.current = true;
    setActiveLine(0); await sleep(speed);
    const newId = Math.floor(Math.random() * 1000) + 100;
    const newNode = { id: newId, val: 12, next: null, isNew: true };
    setListNodes(prev => [...prev, newNode]);
    setActiveLine(1); await sleep(speed);
    setListNodes(prev => prev.map(n => n.id === newId ? { ...n, next: prev[0]?.id || null } : n));
    setActiveLine(2); await sleep(speed);
    setListNodes(prev => prev.map(n => ({ ...n, isNew: false })));
    setIsRunning(false);
  };

  const runInsertEnd = async () => {
    setIsRunning(true); isRunningRef.current = true;
    setActiveLine(0); await sleep(speed);
    const newId = Math.floor(Math.random() * 1000) + 100;
    const newNode = { id: newId, val: 99, next: null, isNew: true };
    setListNodes(prev => [...prev, newNode]);
    setActiveLine(1);
    setActiveNode(10); await sleep(speed);
    setActiveNode(20); await sleep(speed);
    setActiveNode(30); await sleep(speed);
    setActiveLine(2); await sleep(speed);
    setListNodes(prev => prev.map(n => n.id === 30 ? { ...n, next: newId } : n));
    setActiveLine(3); await sleep(speed);
    setListNodes(prev => prev.map(n => ({ ...n, isNew: false })));
    setIsRunning(false); setActiveNode(-1); setActiveLine(-1);
  };

  const runDeleteStart = async () => {
    setIsRunning(true); isRunningRef.current = true;
    setActiveLine(0); await sleep(speed);
    setActiveNode(10); await sleep(speed);
    setActiveLine(1); await sleep(speed);
    setListNodes(prev => prev.filter(n => n.id !== 10));
    setActiveLine(2); await sleep(speed);
    setIsRunning(false); setActiveNode(-1); setActiveLine(-1);
  };

  const runDeleteEnd = async () => {
    setIsRunning(true); isRunningRef.current = true;
    setActiveLine(0);
    setActiveNode(10); await sleep(speed);
    setActiveNode(20); await sleep(speed);
    setActiveLine(1); await sleep(speed);
    setListNodes(prev => prev.map(n => n.id === 20 ? { ...n, next: null } : n).filter(n => n.id !== 30));
    setActiveLine(2); await sleep(speed);
    setIsRunning(false); setActiveNode(-1); setActiveLine(-1);
  };

  const handleExecution = () => {
    if (subAlgo === 'bubble') runBubbleSort();
    if (subAlgo === 'selection') runSelectionSort();
    if (subAlgo === 'insertion') runInsertionSort();
    if (subAlgo === 'merge') runMergeSort();
    if (subAlgo === 'insertStart') runInsertStart();
    if (subAlgo === 'insertEnd') runInsertEnd();
    if (subAlgo === 'deleteStart') runDeleteStart();
    if (subAlgo === 'deleteEnd') runDeleteEnd();
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-gray-900">
      <ControlBar
        mode={mode} setMode={setMode}
        subAlgo={subAlgo} setSubAlgo={setSubAlgo}
        onPlay={handleExecution} isRunning={isRunning}
        speed={speed} setSpeed={setSpeed} onReset={generateNewData}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-gray-50 rounded-3xl border border-gray-100 p-8 min-h-[380px] flex items-center justify-center shadow-inner">
            {mode === 'sorting' ? (
              <SortingStage array={array} pJ={pJ} pMin={pMin} />
            ) : (
              <LinkedListStage listNodes={listNodes} activeNode={activeNode} />
            )}
          </div>

          <div className="lg:col-span-5">
            <CodePanel subAlgo={subAlgo} activeLine={activeLine} />
          </div>
        </div>
      </main>
    </div>
  );
}
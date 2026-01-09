"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, RefreshCw, Terminal, Info, BarChart3 } from "lucide-react";

// --- 1. Algorithm Data (The Knowledge Base) ---
const ALGO_INFO = {
  Bubble: {
    name: "Bubble Sort",
    desc: "Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order. Large elements 'bubble' to the top.",
    complexity: "O(n²)",
    best: "O(n)",
    worst: "O(n²)"
  },
  Selection: {
    name: "Selection Sort",
    desc: "Divides the list into a sorted and unsorted part. Repeatedly finds the minimum element from the unsorted sublist and moves it to the sorted part.",
    complexity: "O(n²)",
    best: "O(n²)",
    worst: "O(n²)"
  },
  Insertion: {
    name: "Insertion Sort",
    desc: "Builds the final sorted array one item at a time. It takes each element and inserts it into its correct position within the already sorted part.",
    complexity: "O(n²)",
    best: "O(n)",
    worst: "O(n²)"
  },
  Merge: {
    name: "Merge Sort",
    desc: "A Divide and Conquer algorithm. Recursively divides the array into halves until they contain one element, then merges the sorted halves back together.",
    complexity: "O(n log n)",
    best: "O(n log n)",
    worst: "O(n log n)"
  },
  Quick: {
    name: "Quick Sort",
    desc: "Picks a 'pivot' element and partitions the array into two sub-arrays: elements less than the pivot and elements greater than the pivot. Recursively sorts them.",
    complexity: "O(n log n)",
    best: "O(n log n)",
    worst: "O(n²)"
  }
};

type AlgoType = keyof typeof ALGO_INFO;

export default function Playground() {
  const [array, setArray] = useState<number[]>([]);
  const [isSorting, setIsSorting] = useState(false);
  const [selectedAlgo, setSelectedAlgo] = useState<AlgoType>("Bubble");
  const [compareIndices, setCompareIndices] = useState<number[]>([]); // For visual highlights

  // --- 2. Helper Functions ---
  
  // Pause execution for animation effect
  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  const resetArray = () => {
    if (isSorting) return;
    const newArray = [];
    for (let i = 0; i < 30; i++) {
      newArray.push(Math.floor(Math.random() * 90) + 10);
    }
    setArray(newArray);
    setCompareIndices([]);
  };

  useEffect(() => {
    resetArray();
  }, []);

  // --- 3. Sorting Algorithms ---

  const bubbleSort = async () => {
    const arr = [...array];
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        setCompareIndices([j, j + 1]);
        await sleep(20);
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setArray([...arr]);
        }
      }
    }
  };

  const selectionSort = async () => {
    const arr = [...array];
    for (let i = 0; i < arr.length; i++) {
      let minIdx = i;
      for (let j = i + 1; j < arr.length; j++) {
        setCompareIndices([i, j]);
        await sleep(20);
        if (arr[j] < arr[minIdx]) {
          minIdx = j;
        }
      }
      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        setArray([...arr]);
      }
    }
  };

  const insertionSort = async () => {
    const arr = [...array];
    for (let i = 1; i < arr.length; i++) {
      let key = arr[i];
      let j = i - 1;
      while (j >= 0 && arr[j] > key) {
        setCompareIndices([j, j + 1]);
        await sleep(20);
        arr[j + 1] = arr[j];
        setArray([...arr]);
        j = j - 1;
      }
      arr[j + 1] = key;
      setArray([...arr]);
    }
  };

  // Helper for Merge Sort
  const merge = async (arr: number[], l: number, m: number, r: number) => {
    const n1 = m - l + 1;
    const n2 = r - m;
    const L = new Array(n1);
    const R = new Array(n2);

    for (let i = 0; i < n1; i++) L[i] = arr[l + i];
    for (let j = 0; j < n2; j++) R[j] = arr[m + 1 + j];

    let i = 0, j = 0, k = l;
    
    while (i < n1 && j < n2) {
      setCompareIndices([k]);
      await sleep(30); // Slightly slower for Merge to see the overwrite
      if (L[i] <= R[j]) {
        arr[k] = L[i];
        i++;
      } else {
        arr[k] = R[j];
        j++;
      }
      setArray([...arr]);
      k++;
    }

    while (i < n1) {
      setCompareIndices([k]);
      await sleep(30);
      arr[k] = L[i];
      setArray([...arr]);
      i++;
      k++;
    }
    while (j < n2) {
      setCompareIndices([k]);
      await sleep(30);
      arr[k] = R[j];
      setArray([...arr]);
      j++;
      k++;
    }
  };

  const mergeSortHelper = async (arr: number[], l: number, r: number) => {
    if (l >= r) return;
    const m = l + Math.floor((r - l) / 2);
    await mergeSortHelper(arr, l, m);
    await mergeSortHelper(arr, m + 1, r);
    await merge(arr, l, m, r);
  };

  const mergeSort = async () => {
    const arr = [...array];
    await mergeSortHelper(arr, 0, arr.length - 1);
  };

  // Helper for Quick Sort
  const partition = async (arr: number[], low: number, high: number) => {
    let pivot = arr[high];
    let i = low - 1;
    
    for (let j = low; j < high; j++) {
      setCompareIndices([j, high]); // Compare with pivot
      await sleep(20);
      
      if (arr[j] < pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        setArray([...arr]);
      }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    setArray([...arr]);
    return i + 1;
  };

  const quickSortHelper = async (arr: number[], low: number, high: number) => {
    if (low < high) {
      let pi = await partition(arr, low, high);
      await quickSortHelper(arr, low, pi - 1);
      await quickSortHelper(arr, pi + 1, high);
    }
  };

  const quickSort = async () => {
    const arr = [...array];
    await quickSortHelper(arr, 0, arr.length - 1);
  };

  // --- 4. Main Runner ---
  const handleSort = async () => {
    setIsSorting(true);
    if (selectedAlgo === "Bubble") await bubbleSort();
    if (selectedAlgo === "Selection") await selectionSort();
    if (selectedAlgo === "Insertion") await insertionSort();
    if (selectedAlgo === "Merge") await mergeSort();
    if (selectedAlgo === "Quick") await quickSort();
    setIsSorting(false);
    setCompareIndices([]);
  };

  return (
    <section className="py-24 px-4 bg-[#0b0c10] border-t border-white/5 relative z-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex p-3 bg-white/5 rounded-full border border-white/10 mb-6">
             <Terminal className="text-purple-400" size={32} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            The <span className="text-[#66FCF1]">Playground</span>
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            Algorithm Visualizer. Select a sorting technique to visualize its logic and understand its complexity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT: Controls & Info Panel */}
          <div className="space-y-6">
            
            {/* 1. Algorithm Selector */}
            <div className="bg-[#1f2833]/50 p-6 rounded-xl border border-white/10">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <BarChart3 size={20} className="text-[#66FCF1]" /> Select Algorithm
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {Object.keys(ALGO_INFO).map((key) => (
                  <button
                    key={key}
                    onClick={() => !isSorting && setSelectedAlgo(key as AlgoType)}
                    className={`
                      px-4 py-2 text-sm rounded-lg font-mono transition-all border
                      ${selectedAlgo === key 
                        ? "bg-[#66FCF1] text-black border-[#66FCF1] font-bold" 
                        : "bg-transparent text-gray-400 border-white/10 hover:border-white/30"}
                      ${isSorting ? "opacity-50 cursor-not-allowed" : ""}
                    `}
                  >
                    {key}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Info Card (Dynamic) */}
            <div className="bg-[#1f2833]/50 p-6 rounded-xl border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Info size={100} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{ALGO_INFO[selectedAlgo].name}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 relative z-10">
                {ALGO_INFO[selectedAlgo].desc}
              </p>
              
              <div className="space-y-3 font-mono text-sm relative z-10">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-500">Avg Complexity</span>
                  <span className="text-[#66FCF1]">{ALGO_INFO[selectedAlgo].complexity}</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-gray-500">Best Case</span>
                  <span className="text-emerald-400">{ALGO_INFO[selectedAlgo].best}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Worst Case</span>
                  <span className="text-rose-400">{ALGO_INFO[selectedAlgo].worst}</span>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT: The Visualizer */}
          <div className="lg:col-span-2 bg-[#1f2833]/50 p-8 rounded-2xl border border-white/10 shadow-2xl flex flex-col justify-between min-h-[500px]">
            
            {/* Bars */}
            <div className="flex items-end justify-center gap-1 h-80 w-full mb-8">
              {array.map((value, idx) => {
                const isComparing = compareIndices.includes(idx);
                return (
                  <motion.div
                    key={idx}
                    layout
                    initial={{ height: 0 }}
                    animate={{ height: `${value}%` }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className={`
                      w-full rounded-t-sm shadow-[0_0_10px_rgba(0,0,0,0.5)] transition-colors duration-100
                      ${isComparing ? "bg-purple-500 shadow-[0_0_15px_#a855f7]" : "bg-[#45A29E]"}
                    `}
                  />
                );
              })}
            </div>

            {/* Play Controls */}
            <div className="flex justify-between items-center pt-6 border-t border-white/10">
               <button 
                 onClick={resetArray}
                 disabled={isSorting}
                 className="flex items-center gap-2 px-4 py-3 text-sm font-mono text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all disabled:opacity-50"
               >
                 <RefreshCw size={18} className={isSorting ? "animate-spin" : ""} /> SHUFFLE
               </button>

               <button 
                 onClick={handleSort}
                 disabled={isSorting}
                 className="flex items-center gap-2 px-8 py-3 bg-[#66FCF1] text-black font-bold rounded-lg hover:bg-white hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(102,252,241,0.3)]"
               >
                 <Play size={18} fill="black" /> {isSorting ? "SORTING..." : `RUN ${selectedAlgo.toUpperCase()}`}
               </button>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
"use client";
import { useEffect, useRef } from "react";
// @ts-ignore
import TagCloud from "TagCloud";

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isLoaded = useRef(false);

  useEffect(() => {
    // Prevent double-loading in React Strict Mode
    if (isLoaded.current) return;
    isLoaded.current = true;

    const container = containerRef.current;
    
    // Your actual skills from CV
    const texts = [
      "Python", "Java", "C++", "C",
      "React", "Next.js", "Tailwind",
      "OpenCV", "MediaPipe", "NumPy",
      "Pandas", "Matplotlib", "Seaborn",
      "TensorFlow", "Scikit-learn", "Git",
      "Data Structures", "Algorithms", "OOP"
    ];

    const options = {
      radius: 300,        // Size of the sphere
      maxSpeed: "fast",   // Initial rotation speed
      initSpeed: "normal",
      direction: 135,
      keep: true,
      
      // This styles the text inside the sphere
      useContainerInlineStyles: false,
      sectionContainer: null, 
    };

    // Initialize the Cloud
    if (container) {
      TagCloud(container, texts, options);
    }

    return () => {
      // Cleanup if needed (TagCloud doesn't have a robust destroy method, 
      // but preventing double-load handles most issues)
    };
  }, []);

  return (
    <section className="min-h-[80vh] flex flex-col md:flex-row items-center justify-center bg-[#0b0c10] overflow-hidden py-20 relative">
      
      {/* 1. The Text Side */}
      <div className="md:w-1/2 px-8 z-10 mb-10 md:mb-0">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Technical <span className="text-[#66FCF1]">Arsenal</span>
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-lg">
          My expertise bridges the gap between <strong className="text-purple-400">Systems Engineering</strong> and <strong className="text-cyan-400">Data Science</strong>. 
          Whether it's optimizing C++ algorithms or building computer vision models, I focus on performance and precision.
        </p>
        
        {/* Stat Cards */}
        <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-[#1f2833] rounded-lg border-l-4 border-cyan-400">
                <h3 className="text-2xl font-bold text-white">4+</h3>
                <p className="text-sm text-gray-400">Languages (Java, Py, C, C++)</p>
            </div>
            <div className="p-4 bg-[#1f2833] rounded-lg border-l-4 border-purple-500">
                <h3 className="text-2xl font-bold text-white">DS/ML</h3>
                <p className="text-sm text-gray-400">Specialization</p>
            </div>
        </div>
      </div>

      {/* 2. The 3D Sphere Side */}
      <div className="md:w-1/2 flex justify-center items-center relative z-10">
        {/* This div is where the magic happens */}
        <div 
          ref={containerRef} 
          className="text-[#66FCF1] font-mono text-xl font-bold cursor-pointer hover:text-white transition-colors tagcloud-container"
        />
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      
      {/* Global Style for the TagCloud text */}
      <style jsx global>{`
        .tagcloud {
          font-family: 'Courier New', Courier, monospace;
          font-size: 1.2rem;
          font-weight: 600;
        }
        .tagcloud--item {
          color: #45A29E;
          transition: all 0.3s;
          padding: 0.5rem;
        }
        .tagcloud--item:hover {
          color: #66FCF1;
          background: rgba(102, 252, 241, 0.1);
          border-radius: 4px;
          cursor: pointer;
          transform: scale(1.2);
        }
      `}</style>
    </section>
  );
}
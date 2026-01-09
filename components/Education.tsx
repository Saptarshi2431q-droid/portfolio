"use client";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, BookOpen, History, Star, School } from "lucide-react";

export default function Education() {
  const eras = [
    {
      id: "chapter-3",
      eraTitle: "CHAPTER III: THE FRONTIER",
      eraSubtitle: "Specialization & Innovation",
      year: "2024 - 2028",
      items: [
        {
          degree: "B. Tech in Computer Science",
          institution: "BIT Mesra",
          score: "CGPA: 8.0",
          desc: "Deepening knowledge in Data Structures, AI, and Full Stack Development.",
          color: "border-[#66FCF1]",
          text: "text-[#66FCF1]",
          icon: <GraduationCap size={24} />
        }
      ]
    },
    {
      id: "chapter-2",
      eraTitle: "CHAPTER II: THE INTERMEDIATE",
      eraSubtitle: "Core Sciences & Mathematics",
      year: "2023",
      items: [
        {
          degree: "Class XII (ICSE Board)",
          institution: "Hill Top School",
          score: "86.5%",
          desc: "Built a strong foundation in Calculus, Physics, and Computer Science basics.",
          color: "border-purple-500",
          text: "text-purple-400",
          icon: <School size={24} />
        }
      ]
    },
    {
      id: "chapter-1",
      eraTitle: "CHAPTER I: THE ORIGIN",
      eraSubtitle: "Early Academic Foundations",
      year: "2021",
      items: [
        {
          degree: "Class X (ICSE Board)",
          institution: "Hill Top School",
          score: "95.33%",
          desc: "Achieved academic excellence and developed early interest in technology.",
          color: "border-gray-500",
          text: "text-gray-400",
          icon: <Star size={24} />
        }
      ]
    }
  ];

  return (
    <section className="py-24 px-4 bg-[#0b0c10] text-white relative overflow-hidden">
      {/* Background Element - Faded History Symbol */}
      <div className="absolute top-20 right-[-100px] opacity-5 pointer-events-none">
        <History size={400} />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">The <span className="text-[#66FCF1]">Archives</span></h2>
          <p className="text-gray-400">A historical log of my academic progression.</p>
        </motion.div>

        <div className="relative">
          {/* The Central Time Stream Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#66FCF1] via-purple-500 to-gray-800 -translate-x-1/2" />

          {eras.map((era, eraIndex) => (
            <div key={era.id} className="mb-24 relative">
              
              {/* Chapter Marker (The "Historical" Badge) */}
              <div className="flex flex-col md:items-center mb-10 relative">
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  className="absolute left-8 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#0b0c10] border-4 border-[#C5C6C7] flex items-center justify-center z-20 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                >
                  <span className="font-bold text-xs text-white">{3 - eraIndex}</span>
                </motion.div>
                
                <div className="ml-20 md:ml-0 md:mt-16 md:text-center">
                  <span className="text-sm font-mono text-[#66FCF1] tracking-widest uppercase">{era.year}</span>
                  <h3 className="text-2xl font-bold text-white mt-1">{era.eraTitle}</h3>
                  <p className="text-gray-500 text-sm italic">{era.eraSubtitle}</p>
                </div>
              </div>

              {/* The Content Card */}
              {era.items.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: eraIndex % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`relative ml-16 md:ml-0 flex ${
                    eraIndex % 2 === 0 ? "md:justify-end md:pr-12" : "md:justify-start md:pl-12"
                  }`}
                >
                  {/* Card Body */}
                  <div className={`
                    bg-[#1f2833]/80 backdrop-blur-md p-6 rounded-xl border-l-4 ${item.color} 
                    w-full md:w-[45%] shadow-xl hover:shadow-[#66FCF1]/10 hover:translate-y-[-5px] transition-all duration-300
                  `}>
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-xl font-bold text-white">{item.degree}</h4>
                      <div className={`${item.text} p-2 bg-white/5 rounded-lg`}>
                        {item.icon}
                      </div>
                    </div>
                    
                    <p className="text-lg text-gray-300 mb-4">{item.institution}</p>
                    
                    <div className="text-sm text-gray-400 mb-4 font-mono leading-relaxed">
                      {item.desc}
                    </div>

                    <div className="flex items-center gap-2 pt-4 border-t border-white/10">
                      <BookOpen size={16} className={item.text} />
                      <span className="font-bold text-white">{item.score}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
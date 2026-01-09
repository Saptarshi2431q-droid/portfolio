"use client";
import { motion } from "framer-motion";
import { ExternalLink, Github, Code2, Database, Activity } from "lucide-react";

const projects = [
  {
    title: "AI-Powered Multi-Gym Trainer",
    description: "Real-time computer vision app tracking human pose for 4 exercises (Squats, Curls, etc.). Uses Finite State Machines for rep counting.",
    tags: ["Python", "OpenCV", "MediaPipe", "NumPy"],
    icon: <Activity className="text-rose-400" size={32} />,
    color: "from-rose-500/20 to-orange-500/5",
    border: "group-hover:border-rose-500/50"
  },
  {
    title: "911 Calls Data Analysis",
    description: "Analyzed large-scale emergency call datasets to extract insights on traffic, fire, and EMS frequency using heatmaps and cluster maps.",
    tags: ["Pandas", "Seaborn", "Matplotlib", "Data Science"],
    icon: <Database className="text-blue-400" size={32} />,
    color: "from-blue-500/20 to-cyan-500/5",
    border: "group-hover:border-blue-500/50"
  },
  {
    title: "Finance Stock Analysis",
    description: "Evaluated market performance and risk for major banks over a 5-year period. Calculated moving averages and stock volatility.",
    tags: ["Python", "EDA", "Financial Modeling", "Visualization"],
    icon: <Code2 className="text-emerald-400" size={32} />,
    color: "from-emerald-500/20 to-green-500/5",
    border: "group-hover:border-emerald-500/50"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-4 bg-[#0b0c10] relative z-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Selected <span className="text-[#66FCF1]">Works</span></h2>
          <div className="h-1 w-20 bg-purple-500 rounded-full" />
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group relative"
            >
              {/* Card Background & Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              {/* Main Card Content */}
              <div className={`relative h-full bg-[#1f2833]/50 backdrop-blur-sm border border-white/10 ${project.border} p-8 rounded-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl`}>
                
                {/* Icon Header */}
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                    {project.icon}
                  </div>
                  <div className="flex gap-3">
                    <Github className="text-gray-400 hover:text-white cursor-pointer transition-colors" size={20} />
                    <ExternalLink className="text-gray-400 hover:text-white cursor-pointer transition-colors" size={20} />
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-[#C5C6C7] mb-3 group-hover:text-white transition-colors">{project.title}</h3>
                <p className="text-gray-400 mb-6 text-sm leading-relaxed">{project.description}</p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-xs font-mono px-2 py-1 rounded bg-[#0b0c10] text-[#66FCF1] border border-[#66FCF1]/20">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
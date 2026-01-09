"use client";
import { Mail, Phone, Linkedin, Github } from "lucide-react";

export default function Contact() {
  return (
    <footer id="contact" className="py-20 bg-black text-white border-t border-white/10">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-6">Let's <span className="text-purple-400">Connect</span></h2>
        <p className="text-gray-400 mb-10 max-w-lg mx-auto">
          I am currently seeking opportunities in Data Science and Full Stack Development. 
          Feel free to reach out for collaborations or just a friendly chat.
        </p>

        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <a href="mailto:duttasaptarshi3009@gmail.com" className="flex items-center gap-2 px-6 py-3 bg-[#1f2833] rounded-full hover:bg-[#66FCF1] hover:text-black transition-all group">
            <Mail size={20} />
            <span>duttasaptarshi3009@gmail.com</span>
          </a>
          
          <a href="tel:+918603198382" className="flex items-center gap-2 px-6 py-3 bg-[#1f2833] rounded-full hover:bg-[#66FCF1] hover:text-black transition-all">
            <Phone size={20} />
            <span>+91-8603198382</span>
          </a>

          <a href="https://linkedin.com/in/saptarshi-dutta-b42381375" target="_blank" className="flex items-center gap-2 px-6 py-3 bg-[#1f2833] rounded-full hover:bg-[#0077b5] hover:text-white transition-all">
            <Linkedin size={20} />
            <span>LinkedIn</span>
          </a>
        </div>

        <p className="text-gray-600 text-sm">
          © 2026 Saptarshi Dutta. Built with Next.js & Tailwind.
        </p>
      </div>
    </footer>
  );
}
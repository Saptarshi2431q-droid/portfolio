import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="bg-[#0b0c10] min-h-screen">
       <Hero />
       <Projects />
       <Skills />
       <Education />
       <Contact />
    </main>
  );
}
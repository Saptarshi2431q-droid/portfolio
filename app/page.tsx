import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Playground from "@/components/Playground"; // <--- Import this
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="bg-[#0b0c10] min-h-screen">
       <Hero />
       <Projects />
       <Skills />
       <Education />
       <Playground /> {/* <--- Add this here */}
       <Contact />
    </main>
  );
}
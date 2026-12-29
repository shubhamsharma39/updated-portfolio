import Hero from "@/components/ui/Hero";
import About from "@/components/ui/About";
import Experience from "@/components/ui/Experience";
import Qualification from "@/components/ui/Qualification";
import Skills from "@/components/ui/Skills";
import Projects from "@/components/ui/Projects";
import Certifications from "@/components/ui/Certifications";
import Training from "@/components/ui/Training";
import PythonSection from "@/components/ui/PythonSection";
import Contact from "@/components/ui/Contact";
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <PythonSection />
      <Training />
      <Certifications />
      <Qualification />
      <Contact />
    </>
  );
}

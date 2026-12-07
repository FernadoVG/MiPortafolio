import About from "@/components/About";
import BrandsMarquee from "@/components/BrandsMarquee";
import Contact from "@/components/Contact";
import Certificates from "@/components/Certificates";
import Experience from "@/components/Experience";
import Intro from "@/components/Intro";
import Milestones from "@/components/Milestones";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <main className="flex w-full flex-col">
      <Intro />
      <About />
      <BrandsMarquee />
      <Skills />
      <Projects />
      <Experience />
      <Milestones />
      <Certificates />
      <Contact />
    </main>
  );
}

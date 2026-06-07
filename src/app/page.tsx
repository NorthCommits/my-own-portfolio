import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { ChatSection } from "@/components/chat-section";
import { Prism } from "@/components/prism";
import { Work } from "@/components/work";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { Writing } from "@/components/writing";
import { About } from "@/components/about";
import { Recommendations } from "@/components/recommendations";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { ChatLauncher } from "@/components/chat-launcher";
import { GrainOverlay } from "@/components/grain";

export default function Home() {
  return (
    <>
      <GrainOverlay />
      <Nav />
      <main>
        <Hero />
        <ChatSection />
        <Prism />
        <Work />
        <Projects />
        <Skills />
        <Writing />
        <About />
        <Recommendations />
        <Contact />
      </main>
      <Footer />
      <ChatLauncher />
    </>
  );
}

import { Hero } from "./components/Hero";
import About from "./components/About";
import ProjectsPreview from "./components/ProjectsPreview";
import Capabilities from "./components/Capabilities";
import Journey from "./components/Journey";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Marquee from "@/components/Marquee";
import ScrollProgress from "@/components/shared/ScrollProgress";
import { ErrorBoundary } from "@/components/shared/ErrorBoundary";
import CustomCursor from "@/components/ui/CustomCursor";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <ScrollProgress />

      <main className="flex flex-col">
        <ErrorBoundary>
          <Hero />
        </ErrorBoundary>
        <ErrorBoundary>
          <About />
        </ErrorBoundary>
        <Marquee text="Frontend Developer ✦ UI/UX Enthusiast ✦ " />
        <ErrorBoundary>
          <ProjectsPreview />
        </ErrorBoundary>
        <Capabilities />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

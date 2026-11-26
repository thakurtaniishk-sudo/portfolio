
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AnimatedBackground from "./components/AnimatedBackground";

import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";

// Advanced animation components
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import SmoothScroll from "./components/SmoothScroll";
import ScrollProgress from "./components/ScrollProgress";

// Styles
import "./App.css";
import "./styles/sections.css";
import "./styles/animations.css";

function App() {
  return (
    <div className="portfolio">

      {/* Cinematic Introduction */}
      <Preloader />

      {/* Global Animations */}
      <SmoothScroll />
      <CustomCursor />
      <ScrollProgress />

      {/* Futuristic Background */}
      <AnimatedBackground />

      {/* Navigation */}
      <Navbar />

      {/* Main Portfolio */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
      </main>

    </div>
  );
}

export default App;

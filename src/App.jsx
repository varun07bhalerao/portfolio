import React, { useState } from 'react';
import ParticlesBackground from './components/ParticlesBackground';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import { ScrollProgress, BackToTop } from './components/ScrollUtils';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Resume from './sections/Resume';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* Loading Screen */}
      <LoadingScreen onComplete={() => setIsLoading(false)} />

      {/* Main Portfolio Content */}
      {!isLoading && (
        <div className="relative min-h-screen bg-[#0A0A0F] text-white selection:bg-indigoDefault/30 selection:text-accentCyan antialiased">
          {/* Dynamic Interactive Background */}
          <ParticlesBackground />

          {/* Page Top Scroll Indicator */}
          <ScrollProgress />

          {/* Sticky Header Navigation */}
          <Navbar />

          {/* Portfolio Sections */}
          <main className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Education />
            <Resume />
            <Contact />
          </main>

          {/* Footer */}
          <Footer />

          {/* Back to top utility */}
          <BackToTop />
        </div>
      )}
    </>
  );
}

export default App;

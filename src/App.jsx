import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import VisionVerse from './components/VisionVerse';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#D9EAF4] text-[#1A2B38] selection:bg-[#1E5F8A]/20 selection:text-[#1A2B38] relative">
      <Navbar />
      <main>
        <Hero />
        <About />
        <VisionVerse />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Awards from './sections/Awards';

function App() {
  return (
    <div className="min-h-screen bg-dark-bg">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Awards />
      
      <footer className="py-8 px-6 bg-dark-surface border-t border-gray-800">
        <div className="container mx-auto text-center text-gray-400">
          <p>© 2026 임현우. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

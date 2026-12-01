import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Companies from './components/Companies';
import Contact from './components/Contact';
import { startSmoothScroll } from './lib/smoothScroll';

export default function App() {
  useEffect(() => startSmoothScroll(), []);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main className="bg-black">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Companies />
        <Contact />
      </main>
    </MotionConfig>
  );
}

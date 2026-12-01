import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Loader from './components/Loader';
import Background from './components/Background';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechStrip from './components/TechStrip';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Companies from './components/Companies';
import Contact from './components/Contact';

export default function App() {
  const [ready, setReady] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <Loader onDone={() => setReady(true)} />
      <Background />
      <Cursor />
      <Navbar ready={ready} />
      <main className="relative">
        <Hero ready={ready} />
        <TechStrip />
        <Experience />
        <Projects />
        <Skills />
        <Companies />
        <Contact />
      </main>
    </MotionConfig>
  );
}

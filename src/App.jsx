import { Suspense, lazy } from 'react';
import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import "./App.css";

const About = lazy(() => import('./Components/About'));
const Experience = lazy(() => import('./Components/Experience'));
const Skills = lazy(() => import('./Components/Skills'));
const Projects = lazy(() => import('./Components/Projects'));
const Education = lazy(() => import('./Components/Education'));
const CodingProfiles = lazy(() => import('./Components/CodingProfiles'));
const Footer = lazy(() => import('./Components/Footer'));

const SectionFallback = () => (
  <div className="section-fallback">
    <div className="section-fallback-inner" />
  </div>
);

function App() {
  return (
    <div className="app-root">
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Education />
          <CodingProfiles />
          <Footer />
        </Suspense>
      </main>
    </div>
  );
}

export default App;

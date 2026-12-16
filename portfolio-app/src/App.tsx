import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Internships } from './components/Internships';
import { OpenSource } from './components/OpenSource';
import { Skills } from './components/Skills';
import { Certificates } from './components/Certificates';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenResume={() => setResumeOpen(true)} />
      <main className="flex-1">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <Projects />
        <Internships />
        <OpenSource />
        <Skills />
        <Certificates />
        <Education />
        <Contact />
      </main>
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <Footer />
    </div>
  );
}

export default App;

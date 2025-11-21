import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Features } from './components/Features';
import { AiConsultation } from './components/AiConsultation';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Features />
        <AiConsultation />
        <Testimonials />
      </main>
      <Contact />
    </div>
  );
};

export default App;
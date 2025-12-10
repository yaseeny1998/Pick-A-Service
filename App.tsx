import React, { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Features } from './components/Features';
import { AiConsultation } from './components/AiConsultation';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { ChatWidget } from './components/ChatWidget';
import { StickyCallButton } from './components/StickyCallButton';
import emailjs from '@emailjs/browser';

const App: React.FC = () => {
  
  // Visitor Notification Logic
  useEffect(() => {
    const notifyOwner = async () => {
      const hasVisited = sessionStorage.getItem('hasVisited');
      
      if (!hasVisited) {
        try {
          // IMPORTANT: Replace these placeholders with your actual EmailJS credentials
          // Get these from https://dashboard.emailjs.com/admin
          const SERVICE_ID = 'YOUR_SERVICE_ID';
          const TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
          const PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

          // Only attempt to send if keys are replaced (checking length to avoid default string errors)
          if (SERVICE_ID !== 'YOUR_SERVICE_ID') {
             await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
                message: 'A new user has visited the Pick A Service website.',
                time: new Date().toLocaleString(),
                platform: navigator.platform,
                userAgent: navigator.userAgent
             }, PUBLIC_KEY);
             console.log("Visitor notification email sent.");
          } else {
             console.log("EmailJS is not configured. Please add your SERVICE_ID, TEMPLATE_ID, and PUBLIC_KEY in App.tsx.");
          }
          
          sessionStorage.setItem('hasVisited', 'true');
        } catch (error) {
          console.error("Failed to send visitor notification:", error);
        }
      }
    };

    notifyOwner();
  }, []);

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
      <StickyCallButton />
      <ChatWidget />
    </div>
  );
};

export default App;
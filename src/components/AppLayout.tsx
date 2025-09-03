import React, { useState } from 'react';
import Navigation from './Navigation';
import Hero from './Hero';
import About from './About';
import Benefits from './Benefits';
import Services from './Services';
import Stretches from './Stretches';
import StretchingModalities from './StretchingModalities';
import LogoBanner from './LogoBanner';
import MeetTherapist from './MeetTherapist';
import Testimonials from './Testimonials';
import FAQ from './FAQ';
import Promotion from './Promotion';
import BookingSection from './BookingSection';
import Payment from './Payment';
import Contact from './Contact';
import Footer from './Footer';
import { Separator } from './ui/separator';

const AppLayout: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Navigation isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />
      
      <main>
        <section id="home">
          <Hero />
        </section>
        
        <Separator className="my-8" />
        
        <LogoBanner />
        
        <Separator className="my-8" />
        
        <section id="about">
          <About />
        </section>
        
        <Separator className="my-8" />
        
        <section id="benefits">
          <Benefits />
        </section>
        
        <Separator className="my-8" />
        
        <section id="services">
          <Services />
        </section>
        
        <Separator className="my-8" />
        
        <section id="stretches">
          <Stretches />
        </section>
        
        <Separator className="my-8" />
        
        <section id="modalities">
          <StretchingModalities />
        </section>
        
        <Separator className="my-8" />
        
        <MeetTherapist />
        
        <Separator className="my-8" />
        
        <section id="testimonials">
          <Testimonials />
        </section>
        
        <Separator className="my-8" />
        
        <BookingSection />
        
        <Separator className="my-8" />
        
        <Promotion />
        
        <Separator className="my-8" />
        
        <section id="faq">
          <FAQ />
        </section>
        
        <Separator className="my-8" />
        
        <section id="payment">
          <Payment />
        </section>
        
        <Separator className="my-8" />
        
        <section id="contact">
          <Contact />
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default AppLayout;
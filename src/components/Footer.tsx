import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:646-678-2496';
  };

  const handleEmailClick = () => {
    window.location.href = 'mailto:stretchprotherapy@gmail.com';
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for subscribing to our newsletter!');
  };

  const quickLinks = [
    { name: 'About Us', href: 'about' },
    { name: 'Services', href: 'services' },
    { name: 'Benefits', href: 'benefits' },
    { name: 'Payment', href: 'payment' },
    { name: 'Contact', href: 'contact' }
  ];

  const services = [
    { name: 'Individual Sessions', href: 'services' },
    { name: 'Stretch Techniques', href: 'stretches' },
    { name: 'Book Appointment', href: 'book' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-blue-400">Stretchprotherapy</h3>
            <p className="text-gray-300">
              Professional assisted stretching services to improve your flexibility, 
              reduce pain, and enhance overall wellness.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-blue-400" />
                <span className="text-sm">Washington Heights New York City 10032</span>
              </div>
              <button 
                onClick={handlePhoneClick}
                className="flex items-center space-x-2 hover:text-blue-400 transition-colors"
              >
                <Phone className="h-4 w-4 text-blue-400" />
                <span className="text-sm">(646) 678-2496</span>
              </button>
              <button 
                onClick={handleEmailClick}
                className="flex items-center space-x-2 hover:text-blue-400 transition-colors"
              >
                <Mail className="h-4 w-4 text-blue-400" />
                <span className="text-sm">Stretchprotherapy@gmail.com</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button 
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Services</h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <button 
                    onClick={() => scrollToSection(service.href)}
                    className="text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    {service.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Stay Updated</h4>
            <p className="text-gray-300 text-sm">
              Subscribe to our newsletter for stretching tips and special offers.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <Input 
                type="email" 
                placeholder="Enter your email"
                className="bg-gray-800 border-gray-700 text-white"
                required
              />
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                Subscribe
              </Button>
            </form>
            <div className="flex items-center space-x-2 text-sm text-gray-300">
              <Clock className="h-4 w-4" />
              <span>Mon-Fri: 6AM-9PM | Sat-Sun: 8AM-6PM</span>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 Stretchprotherapy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
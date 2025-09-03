import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative bg-gradient-to-br from-blue-50 to-blue-100 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                <span className="font-extrabold">Expert Guided</span> Flexibility and Mobility
                <span className="text-blue-600 block font-extrabold">for Everyone</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Welcome to <span className="font-bold text-blue-600">Stretchprotherapy</span>, where your journey towards 
                <span className="font-bold"> improved mobility</span> and <span className="font-bold">enhanced performance</span> begins. 
                Our <span className="font-bold">certified health professionals</span> specialize in 
                <span className="font-bold">one-on-one assisted stretching services</span> tailored to meet your individual needs. 
                We are dedicated to helping you achieve <span className="font-bold">optimal physical function</span> through 
                <span className="font-bold">personalized care</span> and <span className="font-bold">expert guidance</span>.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold"
                onClick={() => scrollToSection('book')}
              >
                <span className="font-bold">Book Your Session</span>
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="px-8 py-4 text-lg border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold"
                onClick={() => scrollToSection('about')}
              >
                Learn More
              </Button>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="text-gray-600 font-medium">
                Trusted by <span className="font-bold text-blue-600">1000+ clients</span>
              </span>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://d64gsuwffb70l.cloudfront.net/682955c33a24f4a0a67c830b_1752313321850_cfdf653b.png" 
              alt="Man stretching in StretchPro Therapy tank top"
              className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg border-2 border-blue-600">
              <div className="text-2xl font-bold text-blue-600">50% OFF</div>
              <div className="text-sm text-gray-600 font-medium">First-time clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
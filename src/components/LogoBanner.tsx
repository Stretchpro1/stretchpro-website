import React from 'react';
import { Card } from '@/components/ui/card';

const LogoBanner: React.FC = () => {
  const logos = [
    { name: 'Nike', src: 'https://logos-world.net/wp-content/uploads/2020/04/Nike-Logo.png' },
    { name: 'Adidas', src: 'https://logos-world.net/wp-content/uploads/2020/04/Adidas-Logo.png' },
    { name: 'Under Armour', src: 'https://logos-world.net/wp-content/uploads/2020/04/Under-Armour-Logo.png' },
    { name: 'Reebok', src: 'https://logos-world.net/wp-content/uploads/2020/04/Reebok-Logo.png' }
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-blue-50 to-purple-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Trusted by Leading Fitness Brands
        </h2>
        
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll space-x-8">
            {[...logos, ...logos].map((logo, index) => (
              <Card key={index} className="flex-shrink-0 p-6 bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 min-w-[200px]">
                <div className="flex flex-col items-center">
                  <img
                    src={logo.src}
                    alt={logo.name}
                    className="h-20 w-40 object-contain grayscale filter brightness-0 invert-0 opacity-60 hover:opacity-100 transition-all duration-300"
                    style={{
                      filter: 'grayscale(100%) brightness(0.5) contrast(1.2)'
                    }}
                  />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default LogoBanner;
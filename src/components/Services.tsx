import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, Users, Target, Zap } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      title: "One-on-One Sessions",
      description: "Personalized stretching sessions with certified practitioners tailored to your specific needs.",
      duration: "50 minutes",
      price: "$119"
    },
    {
      icon: <Target className="h-8 w-8 text-blue-600" />,
      title: "Targeted Therapy",
      description: "Focus on specific problem areas like back pain, neck tension, or tight hips.",
      duration: "25 minutes",
      price: "$69"
    },
    {
      icon: <Zap className="h-8 w-8 text-blue-600" />,
      title: "Athletic Performance",
      description: "Enhance your athletic performance with sport-specific stretching routines.",
      duration: "75 minutes",
      price: "$149"
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our <span className="text-blue-600">Stretch Therapy</span> Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional assisted stretching services designed to improve your flexibility, reduce pain, and enhance overall wellness
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-600">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-blue-50 rounded-full w-fit">
                  {service.icon}
                </div>
                <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                <CardDescription className="text-gray-600">{service.description}</CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <div className="flex justify-center items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium">{service.duration}</span>
                  </div>
                  <div className="text-2xl font-bold text-blue-600">{service.price}</div>
                </div>
                <Button 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
                  onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Book Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
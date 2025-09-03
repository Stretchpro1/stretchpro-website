import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Zap, Shield, Heart, Brain, Dumbbell, Smile, Move, TrendingUp } from 'lucide-react';

const Benefits = () => {
  const benefits = [
    {
      icon: <Move className="h-8 w-8 text-blue-600" />,
      title: "Increased Mobility",
      description: "Enhance your range of motion and joint flexibility for better daily movement and quality of life.",
      badge: "Mobility"
    },
    {
      icon: <Zap className="h-8 w-8 text-blue-600" />,
      title: "Increased Energy",
      description: "Feel more energized throughout the day with improved circulation and muscle function.",
      badge: "Energy"
    },
    {
      icon: <Shield className="h-8 w-8 text-blue-600" />,
      title: "Injury Prevention",
      description: "Reduce risk of injuries by maintaining optimal muscle length and joint mobility.",
      badge: "Safety"
    },
    {
      icon: <Heart className="h-8 w-8 text-blue-600" />,
      title: "Better Circulation",
      description: "Improve blood flow and cardiovascular health through targeted stretching techniques.",
      badge: "Health"
    },
    {
      icon: <Brain className="h-8 w-8 text-blue-600" />,
      title: "Stress Relief",
      description: "Release tension and promote relaxation through mindful stretching practices.",
      badge: "Mental"
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-blue-600" />,
      title: "Enhanced Performance",
      description: "Optimize athletic performance and daily movement with improved flexibility and mobility.",
      badge: "Performance"
    },
    {
      icon: <Smile className="h-8 w-8 text-blue-600" />,
      title: "Pain Relief",
      description: "Alleviate chronic pain and muscle tension through professional assisted stretching.",
      badge: "Wellness"
    }
  ];

  return (
    <section id="benefits" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Benefits of <span className="text-blue-600">Assisted Stretching</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover how professional one-on-one stretching can transform your health, wellness, and mobility
          </p>
        </div>
        
        {/* Spinal Decompression Section */}
        <div className="mb-16 bg-white rounded-lg p-8 shadow-lg">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Spinal <span className="text-blue-600">Decompression</span>
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                Our specialized spinal decompression techniques help relieve pressure on your spine, 
                reduce back pain, and improve overall spinal health through gentle, assisted stretching.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  Reduces disc pressure and nerve compression
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  Improves spinal alignment and posture
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  Alleviates chronic back and neck pain
                </li>
              </ul>
            </div>
            <div className="flex justify-center">
              <img 
                src="https://d64gsuwffb70l.cloudfront.net/682955c33a24f4a0a67c830b_1752107163166_cc3176ef.jpeg" 
                alt="Outdoor assisted stretching therapy session" 
                className="rounded-lg shadow-md max-w-full h-auto"
              />
            </div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow border-l-4 border-l-blue-600">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    {benefit.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">
                        {benefit.title}
                      </h3>
                      <Badge className="bg-blue-600 text-white">{benefit.badge}</Badge>
                    </div>
                    <p className="text-gray-600">{benefit.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
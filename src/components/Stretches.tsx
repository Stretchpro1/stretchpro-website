import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Stretches = () => {
  const stretches = [
    {
      title: "Neck & Shoulder Release",
      bodyPart: "Upper Body",
      description: "Targeted stretches to relieve tension in the neck, shoulders, and upper back area.",
      image: "https://d64gsuwffb70l.cloudfront.net/682955c33a24f4a0a67c830b_1751986489823_25f59da1.jpeg",
      benefits: ["Reduces headaches", "Improves posture", "Relieves desk tension"]
    },
    {
      title: "Hip Flexor Stretch",
      bodyPart: "Lower Body",
      description: "Deep stretches for hip flexors to improve mobility and reduce lower back pain.",
      image: "https://d64gsuwffb70l.cloudfront.net/682955c33a24f4a0a67c830b_1752307980909_e8dcd5ff.jpg",
      benefits: ["Improves hip mobility", "Reduces back pain", "Better walking gait"]
    },
    {
      title: "Hamstring Lengthening",
      bodyPart: "Lower Body",
      description: "Professional techniques to safely lengthen tight hamstring muscles.",
      image: "https://d64gsuwffb70l.cloudfront.net/682955c33a24f4a0a67c830b_1751986676775_ae94b39c.jpeg",
      benefits: ["Increased flexibility", "Better athletic performance", "Reduced injury risk"]
    },
    {
      title: "Spinal Decompression",
      bodyPart: "Core",
      description: "Gentle spinal stretches to decompress vertebrae and improve spine health.",
      image: "https://d64gsuwffb70l.cloudfront.net/682955c33a24f4a0a67c830b_1752308218294_d6f734bd.jpg",
      benefits: ["Relieves back pain", "Improves posture", "Increases spine mobility"]
    },
    {
      title: "Chest & Shoulder Opening",
      bodyPart: "Upper Body",
      description: "Counter-stretches for rounded shoulders and tight chest muscles.",
      image: "https://d64gsuwffb70l.cloudfront.net/682955c33a24f4a0a67c830b_1751987032566_0ad9ca79.jpeg",
      benefits: ["Opens chest", "Improves breathing", "Corrects posture"]
    },
    {
      title: "Calf & Ankle Mobility",
      bodyPart: "Lower Body",
      description: "Comprehensive stretches for calves, ankles, and feet to improve lower leg function.",
      image: "https://d64gsuwffb70l.cloudfront.net/682955c33a24f4a0a67c830b_1751986828227_a2fe6d6e.jpeg",
      benefits: ["Better balance", "Reduced foot pain", "Improved circulation"]
    }
  ];

  const getBodyPartColor = (bodyPart: string) => {
    switch (bodyPart) {
      case 'Upper Body': return 'bg-blue-100 text-blue-800';
      case 'Lower Body': return 'bg-green-100 text-green-800';
      case 'Core': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section id="stretches" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Targeted Stretch Techniques
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our specialized stretching techniques designed for different body parts and specific needs
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stretches.map((stretch, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative">
                <img 
                  src={stretch.image} 
                  alt={stretch.title}
                  className="w-full h-48 object-cover"
                />
                <Badge 
                  className={`absolute top-4 left-4 ${getBodyPartColor(stretch.bodyPart)}`}
                >
                  {stretch.bodyPart}
                </Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {stretch.title}
                </h3>
                <p className="text-gray-600 mb-4">{stretch.description}</p>
                <div className="space-y-2">
                  <h4 className="font-medium text-gray-900">Benefits:</h4>
                  <ul className="space-y-1">
                    {stretch.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stretches;
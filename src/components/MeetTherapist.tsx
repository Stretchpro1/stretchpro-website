import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const MeetTherapist: React.FC = () => {
  const therapist = {
    name: 'Keishan Elliott',
    title: 'Lead Stretch and Exercise Therapist',
    experience: '24+ years',
    specialties: ['Injury Prevention', 'Pain-Free Movement', 'Corrective Exercise', 'Post-Rehabilitation'],
    image: '/placeholder.svg',
    credentials: [
      'Swedish Institute College of Health Sciences',
      'Certified Personal Trainer',
      'Corrective Exercise Specialist',
      'Specialist in Strength and Conditioning',
      'Spartan SGX Coach',
      'Specialist in Exercise Therapy',
      'Certified Tactical Strength & Conditioning Facilitator',
      'Applied Stretching Theory and Practice',
      'Exercise is Medicine',
      'NSCA',
      'ACSM',
      'ISSA',
      'SPARTAN SGX'
    ],
    bio: 'Keishan Elliott is an anchored fitness professional with over 24 years of experience in the industry. Holding a degree in Exercise Science and Post-Rehabilitation Exercise Therapy. He has established himself as a leading instructor in the field. His educational background includes Diplomas in Advanced Exercise Testing and multiple certifications. Although he is trained in many modalities, his passion is in injury prevention and pain-free movement. Throughout his career, he has served as an instructor at top fitness brands in NY and NJ, imparting his wealth of knowledge to both clients and aspiring fitness professionals. Keishan\'s dedication to helping individuals achieve their fitness goals through personalized training programs tailored to their specific needs sets him apart as a sought-after instructor.'
  };

  return (
    <section id="meet-therapist" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Meet Your Stretch Therapist</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our certified professional is dedicated to helping you achieve increased mobility, 
            reduced pain, and enhanced quality of life through personalized stretching therapy.
          </p>
        </div>

        <div className="flex justify-center">
          <Card className="hover:shadow-lg transition-shadow max-w-2xl">
            <CardHeader className="text-center">
              <img
                src={therapist.image}
                alt={therapist.name}
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <CardTitle className="text-xl">{therapist.name}</CardTitle>
              <p className="text-blue-600 font-medium">{therapist.title}</p>
              <Badge variant="secondary">{therapist.experience}</Badge>
            </CardHeader>
            <CardContent>
              <div className="text-gray-600 mb-6 text-sm leading-relaxed">
                {therapist.bio}
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold text-sm">Credentials & Certifications:</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  {therapist.credentials.map((credential, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span className="font-bold">{credential}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="space-y-2 mt-6">
                <h4 className="font-semibold text-sm">Specialties:</h4>
                <div className="flex flex-wrap gap-2">
                  {therapist.specialties.map((specialty, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {specialty}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
            Book Your Session Today
          </Button>
        </div>
      </div>
    </section>
  );
};

export default MeetTherapist;
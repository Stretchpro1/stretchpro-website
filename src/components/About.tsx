import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Award, Users, Clock } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-gray-900">
              About Stretchprotherapy
            </h2>
            <div className="space-y-4 text-lg text-gray-600">
              <p>
                <strong>Our brand values at Stretchprotherapy are built upon a foundation of unwavering expert care</strong>, where every client receives professional, knowledgeable service tailored to their unique needs.
              </p>
              <p>
                <strong>We embrace a holistic wellness approach</strong>, recognizing that physical and mental well-being are intrinsically connected in the journey to better health. <strong>At the heart of our practice is personal connection</strong> – we believe in building trusted relationships through dedicated one-on-one attention, ensuring each client feels heard, valued, and supported.
              </p>
              <p>
                <strong>We are committed to delivering transformative results</strong>, creating meaningful improvements in mobility and comfort that enhance our clients' daily lives. <strong>Our practice is grounded in peaceful progress</strong>, where we cultivate a calm, therapeutic environment that promotes optimal healing and relaxation.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <Award className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">20+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">1000+</div>
                  <div className="text-sm text-gray-600">Happy Clients</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">10K+</div>
                  <div className="text-sm text-gray-600">Sessions</div>
                </CardContent>
              </Card>
            </div>
          </div>
          <div>
            <img 
              src="https://d64gsuwffb70l.cloudfront.net/682955c33a24f4a0a67c830b_1752313478781_d75a616a.jpg" 
              alt="Person studying anatomy on tablet"
              className="rounded-lg shadow-lg w-full h-[400px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
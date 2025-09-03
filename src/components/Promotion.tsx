import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Gift, Clock, Star } from 'lucide-react';

const Promotion = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="bg-white text-blue-600 mb-4 px-4 py-2 text-lg">
            <Gift className="h-5 w-5 mr-2" />
            Special Offer
          </Badge>
          <h2 className="text-4xl font-bold text-white mb-4">
            First-Time Client Special
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Experience the transformative power of professional assisted stretching
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="text-white space-y-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-bold">1</span>
                </div>
                <span className="text-lg">Complete health assessment</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-bold">2</span>
                </div>
                <span className="text-lg">Personalized stretching session</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-bold">3</span>
                </div>
                <span className="text-lg">Take-home stretching guide</span>
              </div>
            </div>
            
            <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="h-5 w-5" />
                <span className="font-semibold">Limited Time Offer</span>
              </div>
              <p className="text-blue-100">Valid for new clients only. Book within 30 days.</p>
            </div>
          </div>
          
          <Card className="bg-white shadow-2xl">
            <CardContent className="p-8 text-center">
              <div className="mb-6">
                <div className="text-6xl font-bold text-blue-600 mb-2">50%</div>
                <div className="text-2xl font-semibold text-gray-900">OFF</div>
                <div className="text-gray-600">Your First Session</div>
              </div>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Regular Price:</span>
                  <span className="text-gray-400 line-through">$89</span>
                </div>
                <div className="flex justify-between items-center text-xl font-bold">
                  <span className="text-gray-900">Your Price:</span>
                  <span className="text-blue-600">$44.50</span>
                </div>
              </div>
              
              <Button size="lg" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 text-lg">
                Claim Your 50% Discount
              </Button>
              
              <div className="flex items-center justify-center mt-4 space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
                <span className="text-sm text-gray-600 ml-2">4.9/5 from 500+ reviews</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Promotion;
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CreditCard, Shield, Clock } from 'lucide-react';

const Payment: React.FC = () => {
  const [selectedPackage, setSelectedPackage] = useState('');
  const [paymentData, setPaymentData] = useState({
    email: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
    name: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPackage) {
      alert('Please select a package first.');
      return;
    }
    alert('Payment processed successfully! You will receive a confirmation email shortly.');
  };

  const packages = [
    { id: 'single', name: 'Single 50 min Session', price: 119, description: 'One 50-minute session' },
    { id: 'package3', name: '3-Session Package', price: 300, description: 'Three 50-minute sessions', savings: 57 },
    { id: 'package5', name: '5-Session Package', price: 500, description: 'Five 50-minute sessions', savings: 95 },
    { id: 'monthly', name: 'Monthly Unlimited Package', price: 999, description: 'Unlimited 50-minute sessions for 30 days' }
  ];

  return (
    <section id="payment" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Make a Payment</h2>
          <p className="text-xl text-gray-600">Secure and convenient payment options</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-600" />
                Select Package
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {packages.map((pkg) => (
                <button
                  key={pkg.id}
                  className={`w-full p-4 border rounded-lg text-left transition-all ${
                    selectedPackage === pkg.id
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-600'
                  }`}
                  onClick={() => setSelectedPackage(pkg.id)}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-900">{pkg.name}</h3>
                      <p className="text-sm text-gray-600">{pkg.description}</p>
                      {pkg.savings && (
                        <p className="text-sm text-blue-600 font-medium">Save ${pkg.savings}!</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-blue-600">${pkg.price}</p>
                    </div>
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-blue-600" />
                Payment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    value={paymentData.email}
                    onChange={(e) => setPaymentData({...paymentData, email: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="card-number">Card Number</Label>
                  <Input 
                    id="card-number" 
                    value={paymentData.cardNumber}
                    onChange={(e) => setPaymentData({...paymentData, cardNumber: e.target.value})}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input 
                      id="expiry" 
                      placeholder="MM/YY"
                      value={paymentData.expiry}
                      onChange={(e) => setPaymentData({...paymentData, expiry: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvv">CVV</Label>
                    <Input 
                      id="cvv" 
                      value={paymentData.cvv}
                      onChange={(e) => setPaymentData({...paymentData, cvv: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="name">Cardholder Name</Label>
                  <Input 
                    id="name" 
                    value={paymentData.name}
                    onChange={(e) => setPaymentData({...paymentData, name: e.target.value})}
                    required
                  />
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 mt-4">
                  <Shield className="h-4 w-4 text-blue-600" />
                  <span>Your payment is secured with 256-bit SSL encryption</span>
                </div>
                <Button 
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3"
                >
                  Complete Payment
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Payment;
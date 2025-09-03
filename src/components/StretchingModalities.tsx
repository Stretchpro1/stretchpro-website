import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const StretchingModalities = () => {
  const modalities = [
    {
      name: "PNF Stretching",
      fullName: "Proprioceptive Neuromuscular Facilitation",
      description: "A advanced stretching technique that combines passive stretching and isometric contractions to achieve maximum flexibility gains.",
      benefits: ["Increases flexibility quickly", "Improves muscle strength", "Enhances neuromuscular control"],
      duration: "Hold-relax cycles of 10-30 seconds",
      bestFor: "Athletes and those seeking rapid flexibility improvements"
    },
    {
      name: "Myofascial Release",
      fullName: "Fascial Stretch Therapy",
      description: "Targets the fascial system to improve mobility, reduce pain, and restore optimal movement patterns throughout the body.",
      benefits: ["Reduces muscle tension", "Improves circulation", "Enhances recovery"],
      duration: "Sustained pressure for 30-90 seconds",
      bestFor: "Those with chronic pain or movement restrictions"
    },
    {
      name: "Active Isolated Stretching",
      fullName: "AIS Method",
      description: "Uses active muscle contractions to facilitate stretching of the opposing muscle groups, promoting better circulation and flexibility.",
      benefits: ["Improves blood flow", "Prevents muscle fatigue", "Enhances athletic performance"],
      duration: "2-second holds repeated 8-10 times",
      bestFor: "Active individuals and athletes"
    },
    {
      name: "Static Passive Stretching",
      fullName: "Traditional Assisted Stretching",
      description: "The practitioner moves your body into stretch positions while you remain relaxed, allowing for deep, sustained stretches.",
      benefits: ["Deeply relaxing", "Improves flexibility", "Reduces stress"],
      duration: "15-60 second holds",
      bestFor: "Beginners and those seeking relaxation"
    },
    {
      name: "Dynamic Stretching",
      fullName: "Movement-Based Stretching",
      description: "Involves controlled movements that take joints through their full range of motion, preparing the body for activity.",
      benefits: ["Warms up muscles", "Improves performance", "Reduces injury risk"],
      duration: "10-15 repetitions per movement",
      bestFor: "Pre-workout preparation and athletes"
    },
    {
      name: "Assisted Yoga Stretching",
      fullName: "Thai Massage Style Stretching",
      description: "Combines yoga poses with assisted stretching techniques, incorporating breathing and mindfulness for holistic wellness.",
      benefits: ["Promotes mindfulness", "Improves flexibility", "Reduces anxiety"],
      duration: "30-60 second holds with breathing",
      bestFor: "Those seeking mind-body connection"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Stretching Modalities
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the different types of stretching techniques we use to help you achieve optimal flexibility and wellness
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {modalities.map((modality, index) => (
            <Card key={index} className="h-full hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">{modality.name}</Badge>
                </div>
                <CardTitle className="text-xl">{modality.fullName}</CardTitle>
                <CardDescription className="text-sm">
                  {modality.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sm mb-2">Benefits:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {modality.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center">
                        <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-1">Duration:</h4>
                  <p className="text-sm text-gray-600">{modality.duration}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-1">Best For:</h4>
                  <p className="text-sm text-gray-600">{modality.bestFor}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StretchingModalities;
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "What is assisted stretching?",
      answer: "Assisted stretching is a form of passive stretching where a certified practitioner helps guide your body through various stretches. This allows for deeper, more effective stretches than you could achieve on your own."
    },
    {
      question: "How often should I get assisted stretching sessions?",
      answer: "For optimal results, we recommend 1-2 sessions per week. However, frequency can vary based on your individual needs, activity level, and goals."
    },
    {
      question: "What should I wear to my session?",
      answer: "Wear comfortable, stretchy clothing that allows for full range of motion. Athletic wear like yoga pants, shorts, and fitted t-shirts work best."
    },
    {
      question: "Is assisted stretching safe?",
      answer: "Yes, when performed by certified practitioners. Our team is trained to work within your comfort zone and will communicate with you throughout the session to ensure safety."
    },
    {
      question: "How long is each session?",
      answer: "Sessions typically last 25, 50, or 75 minutes depending on your package selection. We recommend starting with a 50-minute session for first-time clients."
    },
    {
      question: "Will I be sore after my session?",
      answer: "Some mild soreness is normal, especially after your first few sessions. This typically subsides within 24-48 hours as your body adapts to increased flexibility."
    },
    {
      question: "Can assisted stretching help with injury recovery?",
      answer: "Assisted stretching can be beneficial for injury recovery, but we recommend consulting with your healthcare provider first. Our practitioners can work with your physical therapist's recommendations."
    },
    {
      question: "Do I need to book in advance?",
      answer: "Yes, we recommend booking at least 24 hours in advance to ensure availability. Popular time slots fill up quickly, especially evenings and weekends."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get answers to common questions about our assisted stretching services
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Common Questions</CardTitle>
              <CardDescription>
                Find answers to the most frequently asked questions about our services
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
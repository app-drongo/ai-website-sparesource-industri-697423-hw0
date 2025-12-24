'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp, HelpCircle, Wrench, Truck, Shield } from 'lucide-react';

const DEFAULT_FAQ = {
  title: 'Frequently Asked Questions',
  subtitle: 'Get answers to common questions about our spare parts and services',
  categories: [
    {
      id: 'quality',
      name: 'Quality & Standards',
      icon: 'Shield',
      questions: [
        {
          question: 'Are your spare parts OEM-equivalent quality?',
          answer:
            'Yes, all our spare parts meet or exceed OEM specifications. We source from certified manufacturers and conduct rigorous quality inspections including dimensional verification, material testing, and performance validation before shipment.',
        },
        {
          question: 'Do you provide material certificates and documentation?',
          answer:
            'Absolutely. We provide complete documentation including material certificates, test reports, dimensional inspection sheets, and traceability records. All parts come with quality assurance documentation for your maintenance records.',
        },
      ],
    },
    {
      id: 'sourcing',
      name: 'Sourcing & Cross-Reference',
      icon: 'Wrench',
      questions: [
        {
          question: 'Can you cross-reference parts from different manufacturers?',
          answer:
            'Yes, our engineering team specializes in cross-referencing parts across multiple OEMs. We maintain extensive databases of part specifications, dimensions, and compatibility matrices to find exact matches or suitable alternatives.',
        },
        {
          question: 'What if I only have a part number or photo?',
          answer:
            "Our technical team can identify parts from partial information. Send us photos, dimensions, part numbers, or equipment details, and we'll provide identification and sourcing options within 24 hours.",
        },
      ],
    },
    {
      id: 'logistics',
      name: 'Shipping & Logistics',
      icon: 'Truck',
      questions: [
        {
          question: 'What are your typical delivery times?',
          answer:
            'Stock items ship within 24-48 hours. Custom or sourced parts typically take 2-6 weeks depending on complexity. We provide detailed delivery schedules and tracking for all shipments with regular updates.',
        },
        {
          question: 'Do you handle international shipping and customs?',
          answer:
            'Yes, we handle worldwide shipping with full export documentation, customs clearance support, and compliance with international trade regulations. We work with all major Incoterms and provide complete shipping solutions.',
        },
      ],
    },
  ],
  contactTitle: 'Still have questions?',
  contactSubtitle: 'Our technical team is ready to help with your specific requirements',
  contactCta: 'Contact Technical Support',
} as const;

type FaqProps = Partial<typeof DEFAULT_FAQ>;

export default function Faq(props: FaqProps) {
  const config = { ...DEFAULT_FAQ, ...props };
  const [openItems, setOpenItems] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState(config.categories[0]?.id || '');

  const toggleItem = (categoryId: string, questionIndex: number) => {
    const itemId = `${categoryId}-${questionIndex}`;
    setOpenItems(prev =>
      prev.includes(itemId) ? prev.filter(id => id !== itemId) : [...prev, itemId]
    );
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield':
        return <Shield className="w-5 h-5" />;
      case 'Wrench':
        return <Wrench className="w-5 h-5" />;
      case 'Truck':
        return <Truck className="w-5 h-5" />;
      default:
        return <HelpCircle className="w-5 h-5" />;
    }
  };

  const activeQuestions = config.categories.find(cat => cat.id === activeCategory)?.questions || [];

  return (
    <section id="faq" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Category Navigation */}
          <div className="lg:col-span-1">
            <div className="space-y-2">
              {config.categories.map((category, idx) => (
                <Button
                  key={category.id}
                  variant={activeCategory === category.id ? 'default' : 'ghost'}
                  className="w-full justify-start gap-3 h-auto p-4"
                  onClick={() => setActiveCategory(category.id)}
                >
                  {getIcon(category.icon)}
                  <span data-editable={`categories[${idx}].name`}>{category.name}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* FAQ Content */}
          <div className="lg:col-span-3">
            <div className="space-y-4">
              {activeQuestions.map((item, questionIdx) => {
                const categoryIdx = config.categories.findIndex(cat => cat.id === activeCategory);
                const itemId = `${activeCategory}-${questionIdx}`;
                const isOpen = openItems.includes(itemId);

                return (
                  <Card key={questionIdx} className="bg-card text-card-foreground border-border">
                    <CardContent className="p-0">
                      <Button
                        variant="ghost"
                        className="w-full justify-between p-6 h-auto text-left font-medium hover:bg-accent/50"
                        onClick={() => toggleItem(activeCategory, questionIdx)}
                      >
                        <span
                          className="text-base sm:text-lg pr-4"
                          data-editable={`categories[${categoryIdx}].questions[${questionIdx}].question`}
                        >
                          {item.question}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                        )}
                      </Button>

                      {isOpen && (
                        <div className="px-6 pb-6 pt-0">
                          <div className="text-muted-foreground leading-relaxed">
                            <span
                              data-editable={`categories[${categoryIdx}].questions[${questionIdx}].answer`}
                            >
                              {item.answer}
                            </span>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-16 text-center">
          <Card className="bg-primary text-primary-foreground max-w-2xl mx-auto">
            <CardContent className="p-8">
              <HelpCircle className="w-12 h-12 mx-auto mb-4 opacity-90" />
              <h3 className="text-xl sm:text-2xl font-bold mb-2">
                <span data-editable="contactTitle">{config.contactTitle}</span>
              </h3>
              <p className="text-primary-foreground/90 mb-6">
                <span data-editable="contactSubtitle">{config.contactSubtitle}</span>
              </p>
              <Button
                variant="secondary"
                size="lg"
                className="bg-background text-foreground hover:bg-background/90"
              >
                <span data-editable="contactCta">{config.contactCta}</span>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

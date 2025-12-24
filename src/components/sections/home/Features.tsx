'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Settings, Zap, Shield, Globe, Clock, CheckCircle } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  title: 'Engineering-Grade Solutions',
  subtitle: 'Precision spare parts and technical expertise for critical industrial operations',
  ctaText: 'Request Technical Quote',
  ctaHref: '/rfq',
  features: [
    {
      icon: 'Settings',
      title: 'OEM-Equivalent Quality',
      description:
        'Precision-engineered spare parts meeting or exceeding original equipment specifications with comprehensive cross-reference support',
      badge: 'Quality Assured',
    },
    {
      icon: 'Globe',
      title: 'Global Sourcing Network',
      description:
        'Worldwide procurement capabilities with established supplier relationships across cement, mining, and quarry equipment manufacturers',
      badge: 'Worldwide',
    },
    {
      icon: 'Zap',
      title: 'Fast Delivery & Logistics',
      description:
        'Expedited shipping solutions with export documentation, customs clearance, and tracking for critical downtime situations',
      badge: 'Express Available',
    },
    {
      icon: 'Shield',
      title: 'Technical Cross-Reference',
      description:
        'Advanced part identification and compatibility verification using OEM references, dimensions, and industry standards',
      badge: 'Expert Support',
    },
    {
      icon: 'Clock',
      title: '24/7 Emergency Support',
      description:
        'Round-the-clock technical consultation and emergency sourcing for critical equipment failures and urgent maintenance',
      badge: 'Always Available',
    },
    {
      icon: 'CheckCircle',
      title: 'Compliance & Certification',
      description:
        'Full traceability documentation, material certificates, and compliance with international quality standards and regulations',
      badge: 'Certified',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Settings,
      Globe,
      Zap,
      Shield,
      Clock,
      CheckCircle,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Settings;
    return <IconComponent className="h-8 w-8 text-primary" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <Button
            size="lg"
            onClick={handleCTAClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 transform hover:scale-105"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <CardContent className="p-8">
                {/* Icon and Badge */}
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                    {getIcon(feature.icon)}
                  </div>
                  <Badge
                    variant="secondary"
                    className="bg-secondary text-secondary-foreground text-xs font-medium"
                  >
                    <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                  </Badge>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-4 group-hover:text-primary transition-colors duration-300">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-muted text-muted-foreground rounded-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-semibold mb-4 text-foreground">
              Need Technical Specifications or Custom Solutions?
            </h3>
            <p className="text-lg mb-6">
              Our engineering team provides detailed technical consultation, custom machining, and
              specialized sourcing for unique industrial requirements.
            </p>
            <Button
              variant="outline"
              size="lg"
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="border-border hover:bg-accent hover:text-accent-foreground transition-all duration-300"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

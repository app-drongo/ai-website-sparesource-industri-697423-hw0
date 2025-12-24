'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Settings, Wrench, Truck, Shield, Clock, Globe } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_SERVICES = {
  title: 'Engineering Services & Support',
  subtitle: 'Comprehensive technical solutions for cement, mining, and quarry operations worldwide',
  description:
    'Beyond spare parts supply, we provide complete engineering support to optimize your operations, reduce downtime, and ensure peak performance across all industrial applications.',
  ctaText: 'Request Technical Consultation',
  ctaHref: '/contact',
  services: [
    {
      icon: 'Settings',
      title: 'Cross-Reference Engineering',
      description:
        'Expert identification and sourcing of equivalent parts using OEM specifications, dimensional analysis, and performance requirements.',
      features: [
        'OEM part number matching',
        'Dimensional cross-referencing',
        'Performance specification analysis',
      ],
    },
    {
      icon: 'Wrench',
      title: 'Technical Consultation',
      description:
        'On-site and remote engineering support for equipment optimization, maintenance planning, and spare parts inventory management.',
      features: ['Equipment assessment', 'Maintenance optimization', 'Inventory planning'],
    },
    {
      icon: 'Truck',
      title: 'Global Logistics Solutions',
      description:
        'Comprehensive export services including documentation, customs clearance, and specialized packaging for industrial equipment.',
      features: ['Export documentation', 'Customs clearance', 'Specialized packaging'],
    },
  ],
  capabilities: [
    'ISO 9001 Quality Management',
    '24/7 Technical Support',
    'Global Shipping Network',
    'OEM Certification Programs',
  ],
} as const;

type ServicesProps = Partial<typeof DEFAULT_SERVICES>;

export default function Services(props: ServicesProps) {
  const config = { ...DEFAULT_SERVICES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Settings: Settings,
      Wrench: Wrench,
      Truck: Truck,
      Shield: Shield,
      Clock: Clock,
      Globe: Globe,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Settings;
    return <IconComponent className="h-8 w-8" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="services" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-4">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.services.map((service, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 group"
            >
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit group-hover:bg-primary/20 transition-colors">
                  <div className="text-primary">{getIcon(service.icon)}</div>
                </div>
                <CardTitle className="text-xl font-semibold">
                  <span data-editable={`services[${idx}].title`}>{service.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`services[${idx}].description`}>{service.description}</span>
                </p>
                <div className="space-y-2">
                  {service.features.map((feature, featureIdx) => (
                    <div key={featureIdx} className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                      <span data-editable={`services[${idx}].features[${featureIdx}]`}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Capabilities Section */}
        <div className="bg-muted text-muted-foreground rounded-lg p-8 mb-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-foreground mb-4">Our Capabilities</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {config.capabilities.map((capability, idx) => (
                <Badge
                  key={idx}
                  variant="secondary"
                  className="bg-background text-foreground border-border px-4 py-2 text-sm font-medium"
                >
                  <span data-editable={`capabilities[${idx}]`}>{capability}</span>
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Button
            size="lg"
            onClick={handleCTAClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg font-semibold transition-all duration-300 hover:shadow-lg"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
          </Button>
        </div>
      </div>
    </section>
  );
}

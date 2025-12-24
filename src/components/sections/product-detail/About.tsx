'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, Globe, Shield, Users, Award, Wrench } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_ABOUT = {
  title: 'Engineering Excellence in Industrial Spare Parts',
  subtitle: 'Trusted Partner for Cement, Mining & Quarry Operations Worldwide',
  description:
    'With decades of combined engineering expertise, we specialize in sourcing and supplying OEM-equivalent spare parts for critical industrial operations. Our technical team understands the precision requirements of cement plants, mining facilities, and quarry operations.',
  missionTitle: 'Our Mission',
  missionText:
    'To provide engineering-grade spare parts with comprehensive cross-reference support, ensuring operational continuity for industrial facilities worldwide.',
  imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=600&fit=crop',
  imageAlt: 'Industrial engineering facility with precision machinery',
  ctaText: 'Request Technical Consultation',
  ctaHref: '/contact',
  capabilities: [
    'Cross-reference technical specifications',
    'Global sourcing network',
    'Export documentation expertise',
  ],
  stats: [
    { icon: 'Building2', value: '500+', label: 'Industrial Facilities Served' },
    { icon: 'Globe', value: '45+', label: 'Countries Worldwide' },
    { icon: 'Shield', value: '99.8%', label: 'Quality Compliance Rate' },
  ],
  values: [
    {
      icon: 'Award',
      title: 'OEM-Equivalent Quality',
      description:
        'Rigorous quality control ensures parts meet or exceed original equipment specifications.',
    },
    {
      icon: 'Wrench',
      title: 'Technical Expertise',
      description:
        'Engineering support beyond parts supply, including consultation and cross-referencing.',
    },
    {
      icon: 'Users',
      title: 'Global Logistics',
      description: 'Comprehensive export capabilities with proper documentation and compliance.',
    },
  ],
} as const;

type AboutProps = Partial<typeof DEFAULT_ABOUT>;

export default function About(props: AboutProps) {
  const config = { ...DEFAULT_ABOUT, ...props };
  const navigate = useSmartNavigation();

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  const getIcon = (iconName: string) => {
    const icons = {
      Building2: Building2,
      Globe: Globe,
      Shield: Shield,
      Award: Award,
      Wrench: Wrench,
      Users: Users,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Building2;
    return <IconComponent className="h-6 w-6" />;
  };

  return (
    <section id="about" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 mb-20">
          {/* Mission & Image */}
          <div className="space-y-8">
            <div className="bg-card text-card-foreground p-8 rounded-lg border border-border">
              <h2 className="text-2xl font-bold mb-4">
                <span data-editable="missionTitle">{config.missionTitle}</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                <span data-editable="missionText">{config.missionText}</span>
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Core Capabilities</h3>
              <ul className="space-y-3">
                {config.capabilities.map((capability, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="h-2 w-2 bg-primary rounded-full flex-shrink-0" />
                    <span data-editable={`capabilities[${idx}]`} className="text-muted-foreground">
                      {capability}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <Image
              src={config.imageUrl}
              alt={config.imageAlt}
              data-editable-src="imageUrl"
              width={800}
              height={600}
              className="rounded-lg object-cover w-full h-[400px] lg:h-[500px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent rounded-lg" />
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-8 sm:grid-cols-3 mb-20">
          {config.stats.map((stat, idx) => (
            <Card key={idx} className="bg-card text-card-foreground border-border">
              <CardContent className="p-8 text-center">
                <div className="flex justify-center mb-4 text-primary">{getIcon(stat.icon)}</div>
                <div className="text-3xl font-bold mb-2">
                  <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                </div>
                <div className="text-muted-foreground">
                  <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose Our Engineering Approach
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {config.values.map((value, idx) => (
              <Card
                key={idx}
                className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors"
              >
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary">
                      {getIcon(value.icon)}
                    </div>
                    <h3 className="text-xl font-semibold">
                      <span data-editable={`values[${idx}].title`}>{value.title}</span>
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`values[${idx}].description`}>{value.description}</span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            onClick={handleCTAClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
          </Button>
        </div>
      </div>
    </section>
  );
}

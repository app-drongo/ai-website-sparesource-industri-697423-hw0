'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, Globe, Users, Award, ArrowRight, CheckCircle } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_ABOUT = {
  title: 'Engineering Excellence in Industrial Spare Parts',
  subtitle: 'Trusted Global Partner for Cement, Mining & Quarry Operations',
  description:
    "With decades of engineering expertise and global sourcing capabilities, we deliver OEM-equivalent spare parts that keep your critical operations running. Our technical team provides comprehensive cross-reference support and precision-engineered solutions for the world's most demanding industrial environments.",
  ctaText: 'Request Technical Consultation',
  ctaHref: '/contact',
  secondaryCtaText: 'View Our Capabilities',
  secondaryCtaHref: '/catalog',
  imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=600&fit=crop',
  imageAlt: 'Industrial engineering facility with precision machinery',
  stats: [
    { icon: 'Building2', value: '25+', label: 'Years of Engineering Excellence' },
    { icon: 'Globe', value: '50+', label: 'Countries Served Worldwide' },
    { icon: 'Users', value: '500+', label: 'Industrial Partners' },
  ],
  capabilities: [
    'OEM-equivalent quality assurance and testing',
    'Comprehensive cross-reference database',
    'Global sourcing and logistics expertise',
  ],
  certifications: [
    { name: 'ISO 9001:2015', description: 'Quality Management Systems' },
    { name: 'Export Compliance', description: 'International Trade Standards' },
  ],
} as const;

type AboutProps = Partial<typeof DEFAULT_ABOUT>;

export default function About(props: AboutProps) {
  const config = { ...DEFAULT_ABOUT, ...props };
  const navigate = useSmartNavigation();

  const handlePrimaryCTA = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryCTA = () => {
    navigate(config.secondaryCtaHref);
  };

  const getIcon = (iconName: string) => {
    const icons = {
      Building2: Building2,
      Globe: Globe,
      Users: Users,
      Award: Award,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Building2;
    return <IconComponent className="h-8 w-8 text-primary" />;
  };

  return (
    <section id="about" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 items-center mb-20">
          {/* Content Column */}
          <div className="space-y-8">
            <p className="text-lg text-muted-foreground leading-relaxed">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* Capabilities List */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground mb-4">Core Capabilities</h3>
              <ul className="space-y-3">
                {config.capabilities.map((capability, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span data-editable={`capabilities[${idx}]`} className="text-muted-foreground">
                      {capability}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                onClick={handlePrimaryCTA}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
              >
                <span data-editable="ctaText">{config.ctaText}</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                onClick={handleSecondaryCTA}
                className="border-border hover:bg-accent hover:text-accent-foreground"
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>
          </div>

          {/* Image Column */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-lg bg-muted">
              <Image
                src={config.imageUrl}
                alt={config.imageAlt}
                width={800}
                height={600}
                className="object-cover w-full h-[400px] lg:h-[500px]"
                data-editable-src="imageUrl"
              />
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {config.stats.map((stat, idx) => (
            <Card key={idx} className="bg-card text-card-foreground border-border">
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">{getIcon(stat.icon)}</div>
                <div className="text-3xl font-bold text-primary mb-2">
                  <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                </div>
                <p className="text-muted-foreground">
                  <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Certifications */}
        <div className="bg-muted rounded-lg p-8">
          <h3 className="text-2xl font-semibold text-center mb-8">Quality Certifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {config.certifications.map((cert, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                  <Award className="h-4 w-4 mr-2" />
                  <span data-editable={`certifications[${idx}].name`}>{cert.name}</span>
                </Badge>
                <span className="text-sm text-muted-foreground">
                  <span data-editable={`certifications[${idx}].description`}>
                    {cert.description}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

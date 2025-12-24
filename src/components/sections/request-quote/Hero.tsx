'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Play, CheckCircle, Globe, Wrench, Clock } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  title: 'Engineering-Grade Spare Parts for Industrial Operations',
  subtitle: 'Cement, Mining & Quarry Spare Parts — Fast Sourcing, OEM-Equivalent Quality',
  description:
    'Precision-engineered components with comprehensive cross-reference support, global sourcing capabilities, and technical consultation for cement plants, mining operations, and quarry facilities worldwide.',
  primaryCtaText: 'Request a Quote',
  primaryCtaHref: '/request-quote',
  secondaryCtaText: 'Browse Catalog',
  secondaryCtaHref: '/catalog',
  videoCtaText: 'Watch Demo',
  videoCtaHref: '#',
  heroImageUrl:
    'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=600&fit=crop&crop=center',
  heroImageAlt: 'Industrial spare parts and machinery components',
  trustBadge: 'ISO 9001 Certified',
  features: ['OEM-Equivalent Quality', 'Global Sourcing Network', 'Technical Support'],
  stats: [
    { label: 'Parts Sourced', value: '10,000+', icon: 'wrench' },
    { label: 'Countries Served', value: '50+', icon: 'globe' },
    { label: 'Avg. Delivery', value: '7 Days', icon: 'clock' },
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);
  const [animatedStats, setAnimatedStats] = useState(config.stats.map(() => 0));

  useEffect(() => {
    setIsVisible(true);

    // Animate stats counters
    const timers = config.stats.map((stat, index) => {
      const targetValue = parseInt(stat.value.replace(/\D/g, ''));
      let currentValue = 0;
      const increment = targetValue / 50;

      return setInterval(() => {
        currentValue += increment;
        if (currentValue >= targetValue) {
          currentValue = targetValue;
          clearInterval(timers[index]);
        }
        setAnimatedStats(prev => {
          const newStats = [...prev];
          newStats[index] = Math.floor(currentValue);
          return newStats;
        });
      }, 30);
    });

    return () => timers.forEach(timer => clearInterval(timer));
  }, [config.stats]);

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const handleVideoClick = () => {
    navigate(config.videoCtaHref);
  };

  const getStatIcon = (iconName: string) => {
    switch (iconName) {
      case 'wrench':
        return <Wrench className="h-5 w-5" />;
      case 'globe':
        return <Globe className="h-5 w-5" />;
      case 'clock':
        return <Clock className="h-5 w-5" />;
      default:
        return <CheckCircle className="h-5 w-5" />;
    }
  };

  return (
    <section id="hero" className="bg-background text-foreground py-20 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Content Column */}
          <div
            className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Trust Badge */}
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                <CheckCircle className="h-3 w-3 mr-1" />
                <span data-editable="trustBadge">{config.trustBadge}</span>
              </Badge>
            </div>

            {/* Headlines */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                <span data-editable="title">{config.title}</span>
              </h1>
              <h2 className="text-xl sm:text-2xl text-muted-foreground font-medium">
                <span data-editable="subtitle">{config.subtitle}</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                <span data-editable="description">{config.description}</span>
              </p>
            </div>

            {/* Features List */}
            <div className="flex flex-wrap gap-4">
              {config.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 bg-accent/50 px-3 py-2 rounded-lg"
                >
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium" data-editable={`features[${idx}]`}>
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={handlePrimaryClick}
                data-editable-href="primaryCtaHref"
                data-href={config.primaryCtaHref}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 group"
              >
                <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={handleSecondaryClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="border-border hover:bg-accent hover:text-accent-foreground transition-all duration-300"
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>

              <Button
                variant="ghost"
                size="lg"
                onClick={handleVideoClick}
                data-editable-href="videoCtaHref"
                data-href={config.videoCtaHref}
                className="text-muted-foreground hover:text-foreground transition-all duration-300 group"
              >
                <Play className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                <span data-editable="videoCtaText">{config.videoCtaText}</span>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              {config.stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="flex items-center justify-center mb-2 text-primary">
                    {getStatIcon(stat.icon)}
                  </div>
                  <div className="text-2xl font-bold">
                    {animatedStats[idx]}
                    {stat.value.replace(/\d/g, '')}
                  </div>
                  <div
                    className="text-sm text-muted-foreground"
                    data-editable={`stats[${idx}].label`}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Column */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
          >
            <Card className="bg-card border-border overflow-hidden shadow-2xl">
              <CardContent className="p-0">
                <div className="relative aspect-[4/3] bg-gradient-to-br from-muted/50 to-muted">
                  <Image
                    src={config.heroImageUrl}
                    alt={config.heroImageAlt}
                    data-editable-src="heroImageUrl"
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
                </div>
              </CardContent>
            </Card>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground p-4 rounded-lg shadow-lg animate-bounce">
              <Wrench className="h-6 w-6" />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-accent text-accent-foreground p-3 rounded-lg shadow-lg animate-pulse">
              <Globe className="h-5 w-5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

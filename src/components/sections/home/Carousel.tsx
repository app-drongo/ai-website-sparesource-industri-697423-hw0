'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, ArrowRight, Wrench, Cog, Zap } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_CAROUSEL = {
  title: 'Featured Product Categories',
  subtitle: 'Engineering-grade spare parts for industrial operations worldwide',
  ctaText: 'Browse Full Catalog',
  ctaHref: '/catalog',
  autoPlay: true,
  autoPlayInterval: 5000,
  categories: [
    {
      id: 'bearings-sealing',
      name: 'Bearings & Sealing',
      description:
        'Precision bearings and sealing solutions for heavy-duty industrial applications',
      imageUrl: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop',
      imageAlt: 'Industrial bearings and sealing components',
      productCount: '2,400+',
      icon: 'cog',
      href: '/category/bearings-sealing',
    },
    {
      id: 'conveyor-systems',
      name: 'Conveyor Systems',
      description: 'Complete conveyor components including belts, rollers, and drive systems',
      imageUrl: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=400&h=300&fit=crop',
      imageAlt: 'Conveyor system components',
      productCount: '1,800+',
      icon: 'wrench',
      href: '/category/conveyor-systems',
    },
    {
      id: 'electrical-motors',
      name: 'Electrical Motors',
      description: 'High-performance motors and drives for cement, mining, and quarry operations',
      imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=300&fit=crop',
      imageAlt: 'Industrial electrical motors',
      productCount: '950+',
      icon: 'zap',
      href: '/category/electrical-motors',
    },
  ],
} as const;

type CarouselProps = Partial<typeof DEFAULT_CAROUSEL>;

export default function Carousel(props: CarouselProps) {
  const config = { ...DEFAULT_CAROUSEL, ...props };
  const navigate = useSmartNavigation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(config.autoPlay);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % config.categories.length);
    }, config.autoPlayInterval);

    return () => clearInterval(interval);
  }, [isAutoPlaying, config.autoPlayInterval, config.categories.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  const goToPrevious = () => {
    setCurrentIndex(prev => (prev - 1 + config.categories.length) % config.categories.length);
    setIsAutoPlaying(false);
  };

  const goToNext = () => {
    setCurrentIndex(prev => (prev + 1) % config.categories.length);
    setIsAutoPlaying(false);
  };

  const handleCategoryClick = (href: string) => {
    navigate(href);
  };

  const handleCtaClick = () => {
    navigate(config.ctaHref);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'cog':
        return <Cog className="w-8 h-8" />;
      case 'wrench':
        return <Wrench className="w-8 h-8" />;
      case 'zap':
        return <Zap className="w-8 h-8" />;
      default:
        return <Cog className="w-8 h-8" />;
    }
  };

  return (
    <section id="carousel" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <Button
            onClick={handleCtaClick}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-6xl mx-auto">
          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm border-border hover:bg-accent"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm border-border hover:bg-accent"
            aria-label="Next slide"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>

          {/* Slides */}
          <div className="overflow-hidden rounded-lg">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {config.categories.map((category, idx) => (
                <div key={category.id} className="w-full flex-shrink-0">
                  <Card
                    className="bg-card text-card-foreground border-border cursor-pointer group hover:shadow-lg transition-all duration-300"
                    onClick={() => handleCategoryClick(category.href)}
                    data-editable-href={`categories[${idx}].href`}
                    data-href={category.href}
                  >
                    <CardContent className="p-0">
                      <div className="grid lg:grid-cols-2 gap-0">
                        {/* Image Section */}
                        <div className="relative h-64 lg:h-80 overflow-hidden">
                          <Image
                            src={category.imageUrl}
                            alt={category.imageAlt}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                            data-editable-src={`categories[${idx}].imageUrl`}
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent" />
                        </div>

                        {/* Content Section */}
                        <div className="p-8 lg:p-12 flex flex-col justify-center">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="text-primary">{getIcon(category.icon)}</div>
                            <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                              <span data-editable={`categories[${idx}].productCount`}>
                                {category.productCount}
                              </span>{' '}
                              Parts
                            </span>
                          </div>

                          <h3 className="text-2xl lg:text-3xl font-bold mb-4">
                            <span data-editable={`categories[${idx}].name`}>{category.name}</span>
                          </h3>

                          <p className="text-muted-foreground text-lg mb-6">
                            <span data-editable={`categories[${idx}].description`}>
                              {category.description}
                            </span>
                          </p>

                          <div className="flex items-center text-primary font-medium group-hover:gap-3 transition-all duration-300">
                            <span>Explore Category</span>
                            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {config.categories.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  idx === currentIndex
                    ? 'bg-primary scale-110'
                    : 'bg-muted hover:bg-muted-foreground/50'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

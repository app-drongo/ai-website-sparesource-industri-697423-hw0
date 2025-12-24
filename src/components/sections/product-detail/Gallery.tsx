'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ZoomIn, Download, Eye, ChevronLeft, ChevronRight, X } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_GALLERY = {
  title: 'Product Gallery',
  subtitle: 'High-resolution images and technical documentation',
  images: [
    {
      id: '1',
      url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop',
      alt: 'Precision bearing assembly - OEM equivalent quality',
      title: 'Precision Bearing Assembly',
      category: 'Technical Drawing',
      downloadUrl: '/downloads/bearing-specs.pdf',
    },
    {
      id: '2',
      url: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=800&h=600&fit=crop',
      alt: 'Conveyor system components - engineering grade parts',
      title: 'Conveyor System Components',
      category: '3D Render',
      downloadUrl: '/downloads/conveyor-specs.pdf',
    },
    {
      id: '3',
      url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
      alt: 'Mill liner installation diagram',
      title: 'Mill Liner Installation',
      category: 'Installation Guide',
      downloadUrl: '/downloads/mill-liner-guide.pdf',
    },
  ],
  viewAllText: 'View All Images',
  downloadText: 'Download Specs',
  closeText: 'Close',
} as const;

type GalleryProps = Partial<typeof DEFAULT_GALLERY>;

export default function Gallery(props: GalleryProps) {
  const config = { ...DEFAULT_GALLERY, ...props };
  const navigate = useSmartNavigation();
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    setCurrentIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    setCurrentIndex(prev => (prev + 1) % config.images.length);
  };

  const prevImage = () => {
    setCurrentIndex(prev => (prev - 1 + config.images.length) % config.images.length);
  };

  const handleDownload = (downloadUrl: string) => {
    window.open(downloadUrl, '_blank');
  };

  return (
    <section id="gallery" className="bg-background text-foreground py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {config.images.map((image, idx) => (
            <Card
              key={image.id}
              className="group overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <CardContent className="p-0 relative">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={image.url}
                    alt={image.alt}
                    data-editable-src={`images[${idx}].url`}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => openLightbox(idx)}
                        className="bg-card text-card-foreground hover:bg-accent"
                      >
                        <ZoomIn className="h-4 w-4 mr-1" />
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleDownload(image.downloadUrl)}
                        data-editable-href={`images[${idx}].downloadUrl`}
                        data-href={image.downloadUrl}
                        className="bg-card text-card-foreground hover:bg-accent"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Image Info */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-sm">
                      <span data-editable={`images[${idx}].title`}>{image.title}</span>
                    </h3>
                    <Badge variant="secondary" className="text-xs">
                      <span data-editable={`images[${idx}].category`}>{image.category}</span>
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    <span data-editable={`images[${idx}].alt`}>{image.alt}</span>
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button variant="outline" className="bg-card text-card-foreground hover:bg-accent">
            <span data-editable="viewAllText">{config.viewAllText}</span>
          </Button>
        </div>

        {/* Lightbox Modal */}
        {selectedImage !== null && (
          <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="relative max-w-4xl w-full max-h-[90vh]">
              {/* Close Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={closeLightbox}
                className="absolute top-4 right-4 z-10 bg-card/80 text-card-foreground hover:bg-accent"
              >
                <X className="h-4 w-4" />
                <span className="sr-only" data-editable="closeText">
                  {config.closeText}
                </span>
              </Button>

              {/* Navigation Buttons */}
              <Button
                variant="ghost"
                size="sm"
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-card/80 text-card-foreground hover:bg-accent"
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-card/80 text-card-foreground hover:bg-accent"
              >
                <ChevronRight className="h-6 w-6" />
              </Button>

              {/* Image */}
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={config.images[currentIndex].url}
                  alt={config.images[currentIndex].alt}
                  fill
                  className="object-contain"
                />
              </div>

              {/* Image Info */}
              <div className="absolute bottom-4 left-4 right-4 bg-card/90 backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-card-foreground">
                      {config.images[currentIndex].title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {config.images[currentIndex].alt}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => handleDownload(config.images[currentIndex].downloadUrl)}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    <span data-editable="downloadText">{config.downloadText}</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

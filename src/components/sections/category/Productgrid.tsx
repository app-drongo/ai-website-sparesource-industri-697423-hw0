'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, Filter, ShoppingCart, Eye, MessageCircle } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PRODUCT_GRID = {
  title: 'Industrial Spare Parts Catalog',
  subtitle: 'Engineering-grade components for cement, mining & quarry operations',
  searchPlaceholder: 'Search by part number, description, or OEM reference...',
  filterLabel: 'Filter by Category',
  viewAllText: 'View All Categories',
  addToRfqText: 'Add to RFQ',
  viewDetailsText: 'View Details',
  contactText: 'Quick Contact',
  products: [
    {
      id: '1',
      name: 'Heavy-Duty Conveyor Bearing',
      category: 'Bearing and sealing',
      description:
        'High-capacity spherical roller bearing for cement plant conveyor systems. OEM-equivalent quality with extended service life.',
      imageUrl: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop',
      imageAlt: 'Industrial conveyor bearing',
      price: 'Contact for Quote',
      inStock: true,
      applications: ['Conveyor Systems', 'Cement Plants'],
      partNumber: 'SKF-22320-E',
    },
    {
      id: '2',
      name: 'Mill Liner Plates - Cr-Mo Steel',
      category: 'Mill parts',
      description:
        'Chromium-molybdenum steel mill liner plates engineered for maximum wear resistance in ball mills and SAG mills.',
      imageUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&h=300&fit=crop',
      imageAlt: 'Steel mill liner plates',
      price: 'Contact for Quote',
      inStock: false,
      applications: ['Ball Mills', 'SAG Mills'],
      partNumber: 'ML-CrMo-450',
    },
    {
      id: '3',
      name: 'Variable Frequency Drive 75kW',
      category: 'Electrical component',
      description:
        'Industrial VFD for motor speed control in crushing and milling applications. IP54 rated with advanced protection features.',
      imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      imageAlt: 'Variable frequency drive unit',
      price: 'Contact for Quote',
      inStock: true,
      applications: ['Motor Control', 'Crushers'],
      partNumber: 'VFD-75K-IP54',
    },
  ],
  categories: [
    'All Categories',
    'Bearing and sealing',
    'Conveyor system',
    'Mill parts',
    'Electrical component',
  ],
  rfqHref: '/rfq',
  productBaseHref: '/product',
  contactHref: '/contact',
} as const;

type ProductGridProps = Partial<typeof DEFAULT_PRODUCT_GRID>;

export default function Productgrid(props: ProductGridProps) {
  const config = { ...DEFAULT_PRODUCT_GRID, ...props };
  const navigate = useSmartNavigation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [rfqItems, setRfqItems] = useState<string[]>([]);

  const filteredProducts = config.products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.partNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All Categories' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToRfq = (productId: string) => {
    setRfqItems(prev => (prev.includes(productId) ? prev : [...prev, productId]));
  };

  const handleViewProduct = (productId: string) => {
    navigate(`${config.productBaseHref}/${productId}`);
  };

  return (
    <section id="product-grid" className="bg-background text-foreground py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-card text-card-foreground p-6 rounded-lg mb-8 border border-border">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="relative lg:col-span-2">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="text"
                placeholder={config.searchPlaceholder}
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="pl-10"
                data-editable="searchPlaceholder"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4 pointer-events-none" />
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="pl-10">
                  <SelectValue>
                    <span data-editable="filterLabel">{selectedCategory}</span>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {config.categories.map((category, idx) => (
                    <SelectItem key={idx} value={category}>
                      <span data-editable={`categories[${idx}]`}>{category}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, idx) => (
            <Card
              key={product.id}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-6">
                <div className="relative mb-4 overflow-hidden rounded-lg bg-muted">
                  <Image
                    src={product.imageUrl}
                    alt={product.imageAlt}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                    data-editable-src={`products[${idx}].imageUrl`}
                  />
                  <div className="absolute top-2 right-2">
                    <Badge variant={product.inStock ? 'default' : 'secondary'}>
                      {product.inStock ? 'In Stock' : 'Lead Time'}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <Badge variant="outline" className="mb-2">
                      <span data-editable={`products[${idx}].category`}>{product.category}</span>
                    </Badge>
                    <h3 className="font-semibold text-lg leading-tight">
                      <span data-editable={`products[${idx}].name`}>{product.name}</span>
                    </h3>
                    <p className="text-sm text-muted-foreground font-mono">
                      <span data-editable={`products[${idx}].partNumber`}>
                        {product.partNumber}
                      </span>
                    </p>
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-3">
                    <span data-editable={`products[${idx}].description`}>
                      {product.description}
                    </span>
                  </p>

                  <div className="flex flex-wrap gap-1">
                    {product.applications.map((app, appIdx) => (
                      <Badge key={appIdx} variant="secondary" className="text-xs">
                        <span data-editable={`products[${idx}].applications[${appIdx}]`}>
                          {app}
                        </span>
                      </Badge>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-semibold text-primary">
                        <span data-editable={`products[${idx}].price`}>{product.price}</span>
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleViewProduct(product.id)}
                        className="text-xs"
                        data-editable-href="productBaseHref"
                        data-href={`${config.productBaseHref}/${product.id}`}
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        <span data-editable="viewDetailsText">{config.viewDetailsText}</span>
                      </Button>

                      <Button
                        size="sm"
                        onClick={() => handleAddToRfq(product.id)}
                        className="text-xs"
                        variant={rfqItems.includes(product.id) ? 'secondary' : 'default'}
                      >
                        <ShoppingCart className="h-3 w-3 mr-1" />
                        <span data-editable="addToRfqText">
                          {rfqItems.includes(product.id) ? 'Added' : config.addToRfqText}
                        </span>
                      </Button>

                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => navigate(config.contactHref)}
                        className="text-xs"
                        data-editable-href="contactHref"
                        data-href={config.contactHref}
                      >
                        <MessageCircle className="h-3 w-3 mr-1" />
                        <span data-editable="contactText">{config.contactText}</span>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* RFQ Summary */}
        {rfqItems.length > 0 && (
          <div className="fixed bottom-6 right-6 bg-primary text-primary-foreground p-4 rounded-lg shadow-lg">
            <div className="flex items-center gap-3">
              <ShoppingCart className="h-5 w-5" />
              <span className="font-medium">{rfqItems.length} items in RFQ</span>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => navigate(config.rfqHref)}
                data-editable-href="rfqHref"
                data-href={config.rfqHref}
              >
                Review Quote
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

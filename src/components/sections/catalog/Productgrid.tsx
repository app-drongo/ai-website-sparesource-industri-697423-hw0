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
import { Search, Filter, ShoppingCart, Eye, Heart } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PRODUCT_GRID = {
  title: 'Industrial Spare Parts Catalog',
  subtitle: 'Engineering-grade components for cement, mining & quarry operations',
  searchPlaceholder: 'Search by part number, brand, or description...',
  filterLabel: 'Filter by Category',
  products: [
    {
      id: '1',
      name: 'High-Performance Ball Bearing SKF 6320',
      category: 'Bearing and sealing',
      brand: 'SKF Equivalent',
      price: 'Request Quote',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      description: 'Premium ball bearing for heavy-duty cement mill applications',
      inStock: true,
      applications: ['Cement Mills', 'Crushers', 'Conveyors'],
    },
    {
      id: '2',
      name: 'Conveyor Belt Roller Assembly',
      category: 'Conveyor system',
      brand: 'OEM Equivalent',
      price: 'Request Quote',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop',
      description: 'Heavy-duty roller assembly for mining conveyor systems',
      inStock: false,
      applications: ['Mining', 'Quarry', 'Material Handling'],
    },
    {
      id: '3',
      name: 'Industrial Motor 315kW IE3',
      category: 'Electrical motors',
      brand: 'Siemens Equivalent',
      price: 'Request Quote',
      image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400&h=300&fit=crop',
      description: 'High-efficiency motor for cement plant operations',
      inStock: true,
      applications: ['Cement Plants', 'Mills', 'Fans'],
    },
  ],
  categories: [
    'All Categories',
    'Bearing and sealing',
    'Conveyor system',
    'Electrical motors',
    'Mill parts',
  ],
  viewProductText: 'View Details',
  addToRfqText: 'Add to RFQ',
  requestQuoteText: 'Request Quote',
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
      product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All Categories' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToRfq = (productId: string) => {
    setRfqItems(prev => (prev.includes(productId) ? prev : [...prev, productId]));
  };

  const handleViewProduct = (productId: string) => {
    navigate(`/product/${productId}`);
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
                placeholder={config.searchPlaceholder}
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="pl-10"
                data-editable="searchPlaceholder"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue>
                  <span data-editable="filterLabel">{config.filterLabel}</span>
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

        {/* Products Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, idx) => (
            <Card
              key={product.id}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    data-editable-src={`products[${idx}].image`}
                  />
                  <div className="absolute top-3 right-3">
                    {product.inStock ? (
                      <Badge className="bg-accent text-accent-foreground">In Stock</Badge>
                    ) : (
                      <Badge variant="secondary">Lead Time</Badge>
                    )}
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="absolute top-3 left-3 bg-background/80 hover:bg-background"
                    onClick={() => {}}
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>

                <div className="p-6">
                  <div className="mb-3">
                    <Badge variant="outline" className="text-xs mb-2">
                      <span data-editable={`products[${idx}].category`}>{product.category}</span>
                    </Badge>
                    <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                      <span data-editable={`products[${idx}].name`}>{product.name}</span>
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      <span data-editable={`products[${idx}].brand`}>{product.brand}</span>
                    </p>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      <span data-editable={`products[${idx}].description`}>
                        {product.description}
                      </span>
                    </p>
                  </div>

                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {product.applications.map((app, appIdx) => (
                        <Badge key={appIdx} variant="secondary" className="text-xs">
                          <span data-editable={`products[${idx}].applications[${appIdx}]`}>
                            {app}
                          </span>
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => handleViewProduct(product.id)}
                      data-editable-href={`products[${idx}].viewHref`}
                      data-href={`/product/${product.id}`}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      <span data-editable="viewProductText">{config.viewProductText}</span>
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                      onClick={() => handleAddToRfq(product.id)}
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      <span data-editable="addToRfqText">{config.addToRfqText}</span>
                    </Button>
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
                onClick={() => navigate('/rfq')}
                data-editable-href="rfqHref"
                data-href="/rfq"
              >
                <span data-editable="requestQuoteText">{config.requestQuoteText}</span>
              </Button>
            </div>
          </div>
        )}

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No products found matching your criteria.
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All Categories');
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

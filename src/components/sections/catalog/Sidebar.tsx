'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import {
  Settings,
  Package,
  Wrench,
  Zap,
  Filter,
  Cog,
  HardHat,
  Truck,
  ChevronRight,
  Search,
  ShoppingCart,
  Phone,
} from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_SIDEBAR = {
  title: 'Product Categories',
  searchPlaceholder: 'Search parts...',
  categories: [
    { name: 'Bearing & Sealing', icon: 'Settings', count: 1247, href: '/catalog/bearing-sealing' },
    { name: 'Conveyor Systems', icon: 'Truck', count: 892, href: '/catalog/conveyor-systems' },
    { name: 'Mill Parts', icon: 'Cog', count: 634, href: '/catalog/mill-parts' },
    { name: 'Electrical Motors', icon: 'Zap', count: 445, href: '/catalog/electrical-motors' },
    {
      name: 'Filters & Separators',
      icon: 'Filter',
      count: 378,
      href: '/catalog/filters-separators',
    },
    { name: 'Hydraulic Parts', icon: 'Wrench', count: 289, href: '/catalog/hydraulic-parts' },
    { name: 'Safety Equipment', icon: 'HardHat', count: 156, href: '/catalog/safety-equipment' },
  ],
  quickActions: [
    { label: 'Request Quote', icon: 'Package', href: '/rfq', variant: 'primary' },
    { label: 'Contact Support', icon: 'Phone', href: '/contact', variant: 'secondary' },
  ],
  filterTitle: 'Quick Filters',
  filters: [
    { label: 'In Stock', count: 2847 },
    { label: 'OEM Equivalent', count: 1923 },
    { label: 'Fast Delivery', count: 1456 },
  ],
  cartTitle: 'Quote Cart',
  cartCount: 0,
  cartHref: '/cart',
} as const;

type SidebarProps = Partial<typeof DEFAULT_SIDEBAR>;

export default function Sidebar(props: SidebarProps) {
  const config = { ...DEFAULT_SIDEBAR, ...props };
  const navigate = useSmartNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  const handleCategoryClick = (href: string) => {
    navigate(href);
  };

  const handleQuickActionClick = (href: string) => {
    navigate(href);
  };

  const handleFilterToggle = (filterLabel: string) => {
    setSelectedFilters(prev =>
      prev.includes(filterLabel) ? prev.filter(f => f !== filterLabel) : [...prev, filterLabel]
    );
  };

  const getIconComponent = (iconName: string) => {
    const icons = {
      Settings,
      Package,
      Wrench,
      Zap,
      Filter,
      Cog,
      HardHat,
      Truck,
      Phone,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Package;
    return IconComponent;
  };

  return (
    <section
      id="sidebar"
      className="bg-sidebar text-sidebar-foreground border-r border-sidebar-border"
    >
      <div className="flex flex-col h-full w-80 p-6 space-y-6">
        {/* Header */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">
            <span data-editable="title">{config.title}</span>
          </h2>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder={config.searchPlaceholder}
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              data-editable="searchPlaceholder"
            />
          </div>
        </div>

        <Separator />

        {/* Categories */}
        <div className="space-y-3">
          <nav className="space-y-1">
            {config.categories.map((category, idx) => {
              const IconComponent = getIconComponent(category.icon);
              return (
                <Button
                  key={idx}
                  variant="ghost"
                  className="w-full justify-between p-3 h-auto hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                  onClick={() => handleCategoryClick(category.href)}
                  data-editable-href={`categories[${idx}].href`}
                  data-href={category.href}
                >
                  <div className="flex items-center space-x-3">
                    <IconComponent className="h-4 w-4" />
                    <span className="text-sm font-medium" data-editable={`categories[${idx}].name`}>
                      {category.name}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary" className="text-xs">
                      <span data-editable={`categories[${idx}].count`}>{category.count}</span>
                    </Badge>
                    <ChevronRight className="h-3 w-3" />
                  </div>
                </Button>
              );
            })}
          </nav>
        </div>

        <Separator />

        {/* Quick Filters */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-muted-foreground">
            <span data-editable="filterTitle">{config.filterTitle}</span>
          </h3>
          <div className="space-y-2">
            {config.filters.map((filter, idx) => (
              <label key={idx} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedFilters.includes(filter.label)}
                  onChange={() => handleFilterToggle(filter.label)}
                  className="rounded border-border text-primary focus:ring-ring"
                />
                <span className="text-sm flex-1" data-editable={`filters[${idx}].label`}>
                  {filter.label}
                </span>
                <span
                  className="text-xs text-muted-foreground"
                  data-editable={`filters[${idx}].count`}
                >
                  ({filter.count})
                </span>
              </label>
            ))}
          </div>
        </div>

        <Separator />

        {/* Quote Cart */}
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium">
                <span data-editable="cartTitle">{config.cartTitle}</span>
              </h3>
              <Badge variant="outline">
                <span data-editable="cartCount">{config.cartCount}</span>
              </Badge>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => navigate(config.cartHref)}
              data-editable-href="cartHref"
              data-href={config.cartHref}
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              View Cart
            </Button>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="space-y-2 mt-auto">
          {config.quickActions.map((action, idx) => {
            const IconComponent = getIconComponent(action.icon);
            return (
              <Button
                key={idx}
                variant={action.variant === 'primary' ? 'default' : 'outline'}
                className="w-full justify-start"
                onClick={() => handleQuickActionClick(action.href)}
                data-editable-href={`quickActions[${idx}].href`}
                data-href={action.href}
              >
                <IconComponent className="h-4 w-4 mr-2" />
                <span data-editable={`quickActions[${idx}].label`}>{action.label}</span>
              </Button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

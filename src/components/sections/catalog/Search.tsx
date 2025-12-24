'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search as SearchIcon, Filter, X, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_SEARCH = {
  title: 'Find Your Spare Parts',
  subtitle: 'Search our comprehensive catalog of cement, mining & quarry spare parts',
  placeholder: 'Enter part number, description, or OEM reference...',
  searchButtonText: 'Search Catalog',
  advancedFiltersText: 'Advanced Filters',
  clearFiltersText: 'Clear All',
  noResultsText: 'No parts found matching your criteria',
  suggestionsTitle: 'Popular Searches',
  suggestions: ['Bearing assemblies', 'Conveyor belts', 'Mill liners'],
  categoriesTitle: 'Browse by Category',
  categories: [
    { name: 'Bearings & Sealing', count: '2,400+ parts' },
    { name: 'Conveyor Systems', count: '1,800+ parts' },
    { name: 'Mill Parts', count: '950+ parts' },
  ],
  resultsTitle: 'Search Results',
  viewAllText: 'View All Results',
  viewAllHref: '/catalog',
} as const;

type SearchProps = Partial<typeof DEFAULT_SEARCH>;

export default function Search(props: SearchProps) {
  const config = { ...DEFAULT_SEARCH, ...props };
  const navigate = useSmartNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    // Simulate search delay
    setTimeout(() => {
      setIsSearching(false);
      navigate(`/catalog?q=${encodeURIComponent(searchQuery)}`);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion);
    navigate(`/catalog?q=${encodeURIComponent(suggestion)}`);
  };

  const handleCategoryClick = (categoryName: string) => {
    navigate(`/catalog?category=${encodeURIComponent(categoryName.toLowerCase())}`);
  };

  const toggleFilter = (filter: string) => {
    setSelectedFilters(prev =>
      prev.includes(filter) ? prev.filter(f => f !== filter) : [...prev, filter]
    );
  };

  const clearFilters = () => {
    setSelectedFilters([]);
    setShowFilters(false);
  };

  const handleViewAll = () => {
    navigate(config.viewAllHref);
  };

  return (
    <section id="search" className="bg-background text-foreground py-12 lg:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 lg:mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-4xl mx-auto mb-8">
          <Card className="bg-card border-border shadow-lg">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                  <Input
                    type="text"
                    placeholder={config.placeholder}
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="pl-10 h-12 text-base bg-background border-input"
                    data-editable="placeholder"
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={handleSearch}
                    disabled={!searchQuery.trim() || isSearching}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-6"
                  >
                    <span data-editable="searchButtonText">
                      {isSearching ? 'Searching...' : config.searchButtonText}
                    </span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowFilters(!showFilters)}
                    className="h-12 px-4 border-border"
                  >
                    <Filter className="h-4 w-4" />
                    <span className="hidden sm:inline ml-2" data-editable="advancedFiltersText">
                      {config.advancedFiltersText}
                    </span>
                  </Button>
                </div>
              </div>

              {/* Filters */}
              {showFilters && (
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {['In Stock', 'OEM Equivalent', 'Fast Delivery'].map(filter => (
                      <Badge
                        key={filter}
                        variant={selectedFilters.includes(filter) ? 'default' : 'outline'}
                        className="cursor-pointer hover:bg-accent hover:text-accent-foreground"
                        onClick={() => toggleFilter(filter)}
                      >
                        {filter}
                      </Badge>
                    ))}
                  </div>
                  {selectedFilters.length > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={clearFilters}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-4 w-4 mr-1" />
                      <span data-editable="clearFiltersText">{config.clearFiltersText}</span>
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Popular Searches */}
          <div>
            <h2 className="text-xl font-semibold mb-4">
              <span data-editable="suggestionsTitle">{config.suggestionsTitle}</span>
            </h2>
            <div className="space-y-2">
              {config.suggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="block w-full text-left p-3 rounded-lg bg-muted hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  <span data-editable={`suggestions[${idx}]`}>{suggestion}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h2 className="text-xl font-semibold mb-4">
              <span data-editable="categoriesTitle">{config.categoriesTitle}</span>
            </h2>
            <div className="space-y-2">
              {config.categories.map((category, idx) => (
                <Card
                  key={idx}
                  className="cursor-pointer hover:shadow-md transition-shadow bg-card border-border"
                  onClick={() => handleCategoryClick(category.name)}
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <span className="font-medium" data-editable={`categories[${idx}].name`}>
                        {category.name}
                      </span>
                      <span
                        className="text-sm text-muted-foreground"
                        data-editable={`categories[${idx}].count`}
                      >
                        {category.count}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Button
              variant="outline"
              onClick={handleViewAll}
              className="w-full mt-4 border-border hover:bg-accent hover:text-accent-foreground"
              data-editable-href="viewAllHref"
              data-href={config.viewAllHref}
            >
              <span data-editable="viewAllText">{config.viewAllText}</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

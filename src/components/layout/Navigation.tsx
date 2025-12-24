'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X, Phone, Mail, Search } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  logo: 'SpareParts Pro',
  tagline: 'Engineering-Grade Industrial Solutions',
  phoneNumber: '+1 (555) 123-4567',
  email: 'quotes@spareparts.com',
  searchPlaceholder: 'Search parts, categories...',
  menuItems: [
    { label: 'Home', href: '/' },
    { label: 'Catalog', href: '/catalog' },
    { label: 'Request Quote', href: '/rfq' },
  ],
  ctaText: 'Get Quote',
  ctaHref: '/rfq',
  mobileMenuText: 'Menu',
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const handleNavigation = (href: string) => {
    navigate(href);
    setIsMobileMenuOpen(false);
  };

  return (
    <section id="navigation">
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-sm'
            : 'bg-background'
        }`}
      >
        {/* Top Contact Bar - Hidden on mobile */}
        <div className="hidden lg:block bg-primary text-primary-foreground py-2">
          <div className="container mx-auto px-4 flex justify-between items-center text-sm">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span data-editable="phoneNumber">{config.phoneNumber}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span data-editable="email">{config.email}</span>
              </div>
            </div>
            <div>
              <span data-editable="tagline">{config.tagline}</span>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div
              className="flex items-center cursor-pointer"
              onClick={() => handleNavigation('/')}
              data-editable-href="/"
              data-href="/"
            >
              <div className="bg-primary text-primary-foreground p-2 rounded-lg mr-3">
                <div className="w-6 h-6 bg-accent rounded-sm"></div>
              </div>
              <div>
                <h1 className="text-xl lg:text-2xl font-bold text-foreground">
                  <span data-editable="logo">{config.logo}</span>
                </h1>
                <p className="text-xs text-muted-foreground hidden lg:block">
                  <span data-editable="tagline">{config.tagline}</span>
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {config.menuItems.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleNavigation(item.href)}
                  data-editable-href={`menuItems[${idx}].href`}
                  data-href={item.href}
                  className="text-foreground hover:text-primary transition-colors duration-200 font-medium"
                >
                  <span data-editable={`menuItems[${idx}].label`}>{item.label}</span>
                </button>
              ))}
            </div>

            {/* Search & CTA - Desktop */}
            <div className="hidden lg:flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder={config.searchPlaceholder}
                  data-editable="searchPlaceholder"
                  className="pl-10 pr-4 py-2 bg-muted text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent w-64"
                />
              </div>
              <Button
                onClick={() => handleNavigation(config.ctaHref)}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="bg-accent text-accent-foreground hover:bg-accent/90 transition-colors duration-200"
              >
                <span data-editable="ctaText">{config.ctaText}</span>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">
                    <span data-editable="mobileMenuText">{config.mobileMenuText}</span>
                  </span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-background">
                <div className="flex flex-col h-full">
                  {/* Mobile Header */}
                  <div className="flex items-center justify-between pb-6 border-b border-border">
                    <div>
                      <h2 className="text-lg font-bold text-foreground">
                        <span data-editable="logo">{config.logo}</span>
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        <span data-editable="tagline">{config.tagline}</span>
                      </p>
                    </div>
                  </div>

                  {/* Mobile Search */}
                  <div className="py-6 border-b border-border">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <input
                        type="text"
                        placeholder={config.searchPlaceholder}
                        data-editable="searchPlaceholder"
                        className="w-full pl-10 pr-4 py-3 bg-muted text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>

                  {/* Mobile Navigation */}
                  <div className="flex-1 py-6">
                    <nav className="space-y-4">
                      {config.menuItems.map((item, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleNavigation(item.href)}
                          data-editable-href={`menuItems[${idx}].href`}
                          data-href={item.href}
                          className="w-full text-left py-3 px-4 text-foreground hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors duration-200 font-medium"
                        >
                          <span data-editable={`menuItems[${idx}].label`}>{item.label}</span>
                        </button>
                      ))}
                    </nav>
                  </div>

                  {/* Mobile Contact & CTA */}
                  <div className="border-t border-border pt-6 space-y-4">
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <Phone className="h-4 w-4" />
                        <span data-editable="phoneNumber">{config.phoneNumber}</span>
                      </div>
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <Mail className="h-4 w-4" />
                        <span data-editable="email">{config.email}</span>
                      </div>
                    </div>
                    <Button
                      onClick={() => handleNavigation(config.ctaHref)}
                      data-editable-href="ctaHref"
                      data-href={config.ctaHref}
                      className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                    >
                      <span data-editable="ctaText">{config.ctaText}</span>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>

      {/* Spacer to prevent content overlap */}
      <div className="h-16 lg:h-28"></div>
    </section>
  );
}

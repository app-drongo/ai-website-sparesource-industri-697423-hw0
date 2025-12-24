'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useState } from 'react';

const DEFAULT_FOOTER = {
  companyName: 'SpareSource Industrial',
  tagline: 'Engineering-Grade Spare Parts for Cement, Mining & Quarry Operations Worldwide',
  copyright: '© 2024 SpareSource Industrial. All rights reserved.',

  // Quick Links
  quickLinksTitle: 'Quick Links',
  quickLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Quality Assurance', href: '/quality' },
    { label: 'Global Logistics', href: '/logistics' },
  ],

  // Product Categories
  categoriesTitle: 'Product Categories',
  categories: [
    { label: 'Bearing & Sealing', href: '/category/bearing-sealing' },
    { label: 'Conveyor Systems', href: '/category/conveyor-systems' },
    { label: 'Mill Parts', href: '/category/mill-parts' },
  ],

  // Industries
  industriesTitle: 'Industries',
  industries: [
    { label: 'Cement Plant Spares', href: '/industries/cement' },
    { label: 'Mining Operations', href: '/industries/mining' },
    { label: 'Quarry & Crushing', href: '/industries/quarry' },
  ],

  // Contact Information
  contactTitle: 'Contact Information',
  email: 'info@sparesource.com',
  phone: '+1 (555) 123-4567',
  address: 'Industrial District, Manufacturing Hub',

  // Newsletter
  newsletterTitle: 'Technical Updates',
  newsletterDescription: 'Get engineering insights and new product notifications',
  newsletterPlaceholder: 'Enter your email',
  newsletterButtonText: 'Subscribe',

  // CTA
  ctaText: 'Request Quote',
  ctaHref: '/quote',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement newsletter subscription
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  const handleQuickLinkClick = (href: string) => {
    navigate(href);
  };

  const handleCategoryClick = (href: string) => {
    navigate(href);
  };

  const handleIndustryClick = (href: string) => {
    navigate(href);
  };

  const handleCtaClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <footer id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid gap-12 lg:grid-cols-5 md:grid-cols-2">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4">
              <span data-editable="companyName">{config.companyName}</span>
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              <span data-editable="tagline">{config.tagline}</span>
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <span data-editable="email">{config.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span data-editable="phone">{config.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                <span data-editable="address">{config.address}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">
              <span data-editable="quickLinksTitle">{config.quickLinksTitle}</span>
            </h4>
            <ul className="space-y-3">
              {config.quickLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleQuickLinkClick(link.href)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-editable-href={`quickLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`quickLinks[${idx}].label`}>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="font-semibold mb-4">
              <span data-editable="categoriesTitle">{config.categoriesTitle}</span>
            </h4>
            <ul className="space-y-3">
              {config.categories.map((category, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleCategoryClick(category.href)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-editable-href={`categories[${idx}].href`}
                    data-href={category.href}
                  >
                    <span data-editable={`categories[${idx}].label`}>{category.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="font-semibold mb-4">
              <span data-editable="industriesTitle">{config.industriesTitle}</span>
            </h4>
            <ul className="space-y-3 mb-6">
              {config.industries.map((industry, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleIndustryClick(industry.href)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-editable-href={`industries[${idx}].href`}
                    data-href={industry.href}
                  >
                    <span data-editable={`industries[${idx}].label`}>{industry.label}</span>
                  </button>
                </li>
              ))}
            </ul>

            {/* Newsletter Signup */}
            <div>
              <h5 className="font-medium mb-2">
                <span data-editable="newsletterTitle">{config.newsletterTitle}</span>
              </h5>
              <p className="text-xs text-muted-foreground mb-3">
                <span data-editable="newsletterDescription">{config.newsletterDescription}</span>
              </p>
              <form
                onSubmit={handleNewsletterSubmit}
                className="space-y-2"
                data-form-id="694c75c8d953376d241d222b"
              >
                <Input
                  type="email"
                  placeholder={config.newsletterPlaceholder}
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="h-8 text-xs"
                  required
                />
                <Button type="submit" size="sm" className="w-full h-8 text-xs">
                  <span data-editable="newsletterButtonText">{config.newsletterButtonText}</span>
                  <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </form>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            <span data-editable="copyright">{config.copyright}</span>
          </p>

          <Button
            onClick={handleCtaClick}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </footer>
  );
}

'use client';

import { Button } from '@/components/ui/button';
import { ChevronRight, Home } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_BREADCRUMBS = {
  homeText: 'Home',
  homeHref: '/',
  separator: 'chevron',
  showHome: true,
  items: [
    {
      label: 'Catalog',
      href: '/catalog',
      isActive: false,
    },
    {
      label: 'Bearing and Sealing',
      href: '/catalog/bearing-sealing',
      isActive: false,
    },
    {
      label: 'Industrial Ball Bearings',
      href: '',
      isActive: true,
    },
  ],
} as const;

type BreadcrumbsProps = Partial<typeof DEFAULT_BREADCRUMBS>;

export default function Breadcrumbs(props: BreadcrumbsProps) {
  const config = { ...DEFAULT_BREADCRUMBS, ...props };
  const navigate = useSmartNavigation();

  const handleNavigation = (href: string) => {
    if (href) {
      navigate(href);
    }
  };

  const renderSeparator = () => {
    if (config.separator === 'chevron') {
      return <ChevronRight className="h-4 w-4 text-muted-foreground" />;
    }
    return <span className="text-muted-foreground">/</span>;
  };

  return (
    <section id="breadcrumbs" className="bg-background text-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb navigation" className="py-3 sm:py-4">
          <ol className="flex flex-wrap items-center gap-2 text-sm">
            {config.showHome && (
              <>
                <li>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleNavigation(config.homeHref)}
                    className="h-auto p-1 text-muted-foreground hover:text-foreground transition-colors"
                    data-editable-href="homeHref"
                    data-href={config.homeHref}
                  >
                    <Home className="h-4 w-4 mr-1" />
                    <span data-editable="homeText">{config.homeText}</span>
                  </Button>
                </li>
                {config.items.length > 0 && <li aria-hidden="true">{renderSeparator()}</li>}
              </>
            )}

            {config.items.map((item, idx) => (
              <li key={idx} className="flex items-center gap-2">
                {item.isActive ? (
                  <span
                    className="text-foreground font-medium px-2 py-1 rounded-md bg-muted/50"
                    aria-current="page"
                    data-editable={`items[${idx}].label`}
                  >
                    {item.label}
                  </span>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleNavigation(item.href)}
                    className="h-auto px-2 py-1 text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                    data-editable-href={`items[${idx}].href`}
                    data-href={item.href}
                  >
                    <span data-editable={`items[${idx}].label`}>{item.label}</span>
                  </Button>
                )}

                {idx < config.items.length - 1 && (
                  <span aria-hidden="true">{renderSeparator()}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}

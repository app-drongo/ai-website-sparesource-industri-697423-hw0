'use client';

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
      href: '/catalog/bearing-and-sealing',
      isActive: false,
    },
    {
      label: 'SKF Deep Groove Ball Bearing 6308-2RS1',
      href: '/product/skf-deep-groove-ball-bearing-6308-2rs1',
      isActive: true,
    },
  ],
} as const;

type BreadcrumbsProps = Partial<typeof DEFAULT_BREADCRUMBS>;

export default function Breadcrumbs(props: BreadcrumbsProps) {
  const config = { ...DEFAULT_BREADCRUMBS, ...props };
  const navigate = useSmartNavigation();

  const handleNavigation = (href: string) => {
    navigate(href);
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
                <li className="flex items-center">
                  <button
                    onClick={() => handleNavigation(config.homeHref)}
                    className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-sm"
                    data-editable-href="homeHref"
                    data-href={config.homeHref}
                    aria-label="Navigate to home page"
                  >
                    <Home className="h-4 w-4" />
                    <span data-editable="homeText" className="hidden sm:inline">
                      {config.homeText}
                    </span>
                  </button>
                </li>
                {config.items.length > 0 && (
                  <li className="flex items-center" aria-hidden="true">
                    {renderSeparator()}
                  </li>
                )}
              </>
            )}

            {config.items.map((item, idx) => (
              <li key={idx} className="flex items-center">
                {item.isActive ? (
                  <span
                    className="text-foreground font-medium max-w-[200px] sm:max-w-[300px] md:max-w-none truncate"
                    aria-current="page"
                    data-editable={`items[${idx}].label`}
                  >
                    {item.label}
                  </span>
                ) : (
                  <button
                    onClick={() => handleNavigation(item.href)}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-sm max-w-[150px] sm:max-w-[200px] md:max-w-none truncate"
                    data-editable-href={`items[${idx}].href`}
                    data-href={item.href}
                    aria-label={`Navigate to ${item.label}`}
                  >
                    <span data-editable={`items[${idx}].label`}>{item.label}</span>
                  </button>
                )}

                {idx < config.items.length - 1 && (
                  <span className="ml-2 flex items-center" aria-hidden="true">
                    {renderSeparator()}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}

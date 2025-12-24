'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Download as DownloadIcon,
  FileText,
  FileSpreadsheet,
  Image,
  CheckCircle,
} from 'lucide-react';
import { useState } from 'react';

const DEFAULT_DOWNLOAD = {
  title: 'Technical Documentation & Resources',
  subtitle:
    'Access comprehensive datasheets, specifications, and technical resources for all spare parts',
  description:
    'Download detailed product documentation, installation guides, and technical specifications to ensure proper part selection and installation.',
  downloads: [
    {
      id: '1',
      title: 'Complete Parts Catalog',
      description:
        'Comprehensive catalog with specifications, cross-references, and technical drawings',
      fileType: 'PDF',
      fileSize: '12.5 MB',
      downloadCount: '2,847',
      category: 'Catalog',
    },
    {
      id: '2',
      title: 'RFQ Template',
      description:
        'Structured template for requesting quotes with all required technical specifications',
      fileType: 'Excel',
      fileSize: '245 KB',
      downloadCount: '1,923',
      category: 'Forms',
    },
    {
      id: '3',
      title: 'Installation Guidelines',
      description:
        'Step-by-step installation procedures and safety protocols for industrial equipment',
      fileType: 'PDF',
      fileSize: '8.2 MB',
      downloadCount: '1,456',
      category: 'Technical',
    },
  ],
  ctaText: 'Browse All Resources',
  ctaHref: '/resources',
} as const;

type DownloadProps = Partial<typeof DEFAULT_DOWNLOAD>;

export default function Download(props: DownloadProps) {
  const config = { ...DEFAULT_DOWNLOAD, ...props };
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleDownload = (downloadId: string, fileName: string) => {
    setDownloadingId(downloadId);

    // Simulate download process
    setTimeout(() => {
      // In production, this would trigger actual file download
      console.log(`Downloading: ${fileName}`);
      setDownloadingId(null);
    }, 1500);
  };

  const getFileIcon = (fileType: string) => {
    switch (fileType.toLowerCase()) {
      case 'pdf':
        return <FileText className="h-5 w-5" />;
      case 'excel':
        return <FileSpreadsheet className="h-5 w-5" />;
      default:
        return <Image className="h-5 w-5" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'catalog':
        return 'bg-primary text-primary-foreground';
      case 'forms':
        return 'bg-secondary text-secondary-foreground';
      case 'technical':
        return 'bg-accent text-accent-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <section id="download" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              <span data-editable="title">{config.title}</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-6">
              <span data-editable="subtitle">{config.subtitle}</span>
            </p>
            <p className="text-lg text-foreground max-w-2xl mx-auto">
              <span data-editable="description">{config.description}</span>
            </p>
          </div>

          {/* Downloads Grid */}
          <div className="grid gap-6 md:gap-8 mb-12">
            {config.downloads.map((download, idx) => (
              <Card
                key={download.id}
                className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300"
              >
                <CardContent className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="flex-shrink-0 p-3 bg-primary/10 text-primary rounded-lg">
                          {getFileIcon(download.fileType)}
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <h3 className="text-xl font-semibold">
                              <span data-editable={`downloads[${idx}].title`}>
                                {download.title}
                              </span>
                            </h3>
                            <Badge className={getCategoryColor(download.category)}>
                              <span data-editable={`downloads[${idx}].category`}>
                                {download.category}
                              </span>
                            </Badge>
                          </div>
                          <p className="text-muted-foreground mb-3">
                            <span data-editable={`downloads[${idx}].description`}>
                              {download.description}
                            </span>
                          </p>
                          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <span className="font-medium">
                                <span data-editable={`downloads[${idx}].fileType`}>
                                  {download.fileType}
                                </span>
                              </span>
                              <span>•</span>
                              <span data-editable={`downloads[${idx}].fileSize`}>
                                {download.fileSize}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <CheckCircle className="h-4 w-4 text-primary" />
                              <span data-editable={`downloads[${idx}].downloadCount`}>
                                {download.downloadCount}
                              </span>
                              <span>downloads</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex-shrink-0">
                      <Button
                        onClick={() => handleDownload(download.id, download.title)}
                        disabled={downloadingId === download.id}
                        className="bg-primary text-primary-foreground hover:bg-primary/90 min-w-[140px]"
                      >
                        {downloadingId === download.id ? (
                          <div className="flex items-center gap-2">
                            <div className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                            <span>Downloading...</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <DownloadIcon className="h-4 w-4" />
                            <span>Download</span>
                          </div>
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <div className="bg-muted/50 rounded-lg p-8">
              <h3 className="text-2xl font-semibold mb-4">Need More Resources?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Access our complete technical library with installation guides, maintenance
                schedules, and engineering specifications.
              </p>
              <Button
                onClick={() => window.open(config.ctaHref, '_blank')}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
              >
                <span data-editable="ctaText">{config.ctaText}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

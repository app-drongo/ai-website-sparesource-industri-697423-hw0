'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, Upload } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_CONTACT = {
  title: 'Request a Quote',
  subtitle:
    'Get engineering-grade spare parts sourced globally with OEM-equivalent quality and comprehensive cross-reference support.',
  formTitle: 'Submit Your Requirements',
  formDescription:
    'Upload your BOM, drawings, or part specifications. Our technical team will provide detailed quotations with cross-reference options.',
  contactInfo: [
    {
      icon: 'MapPin',
      label: 'Global Operations',
      value: 'Worldwide shipping with export documentation',
    },
    {
      icon: 'Phone',
      label: 'Technical Support',
      value: '+1 (555) 123-4567',
    },
    {
      icon: 'Mail',
      label: 'Engineering Team',
      value: 'quotes@sparesengineering.com',
    },
  ],
  businessHours: '24/7 Technical Support • Same-day RFQ Response',
  whatsappNumber: '+1234567890',
  whatsappText: 'WhatsApp Quote',
  submitText: 'Submit RFQ',
  uploadText: 'Upload Files',
  urgentLabel: 'Urgent Request (48hr delivery needed)',
} as const;

type ContactProps = Partial<typeof DEFAULT_CONTACT>;

export default function Contact(props: ContactProps) {
  const config = { ...DEFAULT_CONTACT, ...props };
  const navigate = useSmartNavigation();
  const [formData, setFormData] = useState({
    company: '',
    contact: '',
    email: '',
    phone: '',
    country: '',
    category: '',
    description: '',
    urgent: false,
  });
  const [files, setFiles] = useState<FileList | null>(null);

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFiles(e.target.files);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    console.log('Form submitted:', formData, files);
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hello, I need a quote for spare parts. Company: ${formData.company}`
    );
    window.open(`https://wa.me/${config.whatsappNumber}?text=${message}`, '_blank');
  };

  const renderIcon = (iconName: string) => {
    const icons = {
      MapPin: <MapPin className="h-5 w-5" />,
      Phone: <Phone className="h-5 w-5" />,
      Mail: <Mail className="h-5 w-5" />,
    };
    return icons[iconName as keyof typeof icons] || <MapPin className="h-5 w-5" />;
  };

  return (
    <section id="contact" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span data-editable="title">{config.title}</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              <span data-editable="subtitle">{config.subtitle}</span>
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-3">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <Card className="bg-card text-card-foreground">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6">Contact Information</h3>

                  <div className="space-y-6 mb-8">
                    {config.contactInfo.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-4">
                        <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                          {renderIcon(item.icon)}
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1">
                            <span data-editable={`contactInfo[${idx}].label`}>{item.label}</span>
                          </h4>
                          <p className="text-muted-foreground">
                            <span data-editable={`contactInfo[${idx}].value`}>{item.value}</span>
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-accent text-accent-foreground p-4 rounded-lg mb-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="h-4 w-4" />
                      <span className="font-semibold">Business Hours</span>
                    </div>
                    <p className="text-sm">
                      <span data-editable="businessHours">{config.businessHours}</span>
                    </p>
                  </div>

                  <Button
                    onClick={handleWhatsApp}
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                    data-editable-href="whatsappNumber"
                    data-href={config.whatsappNumber}
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    <span data-editable="whatsappText">{config.whatsappText}</span>
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Quote Request Form */}
            <div className="lg:col-span-2">
              <Card className="bg-card text-card-foreground">
                <CardContent className="p-8">
                  <div className="mb-8">
                    <h2 className="text-3xl font-bold mb-4">
                      <span data-editable="formTitle">{config.formTitle}</span>
                    </h2>
                    <p className="text-muted-foreground">
                      <span data-editable="formDescription">{config.formDescription}</span>
                    </p>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    data-form-id="694c7646d953376d241d222e"
                  >
                    <div className="grid gap-6 md:grid-cols-2">
                      <div>
                        <Label htmlFor="company">Company Name *</Label>
                        <Input
                          id="company"
                          value={formData.company}
                          onChange={e => handleInputChange('company', e.target.value)}
                          placeholder="Your company name"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="contact">Contact Person *</Label>
                        <Input
                          id="contact"
                          value={formData.contact}
                          onChange={e => handleInputChange('contact', e.target.value)}
                          placeholder="Your full name"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={e => handleInputChange('email', e.target.value)}
                          placeholder="your.email@company.com"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={e => handleInputChange('phone', e.target.value)}
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                      <div>
                        <Label htmlFor="country">Country *</Label>
                        <Input
                          id="country"
                          value={formData.country}
                          onChange={e => handleInputChange('country', e.target.value)}
                          placeholder="Your country"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="category">Part Category</Label>
                        <Select onValueChange={value => handleInputChange('category', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="bearings">Bearings & Sealing</SelectItem>
                            <SelectItem value="conveyor">Conveyor Systems</SelectItem>
                            <SelectItem value="electrical">Electrical Components</SelectItem>
                            <SelectItem value="filters">Filters & Separators</SelectItem>
                            <SelectItem value="mill">Mill Parts</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="description">Part Requirements *</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={e => handleInputChange('description', e.target.value)}
                        placeholder="Describe your spare parts requirements, include part numbers, quantities, specifications..."
                        rows={4}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="files">Upload Files (BOM, Drawings, Photos)</Label>
                      <div className="mt-2">
                        <label className="flex items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-accent/50 transition-colors">
                          <div className="text-center">
                            <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                            <p className="text-sm text-muted-foreground">
                              <span data-editable="uploadText">{config.uploadText}</span>
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              PDF, Excel, Images (Max 10MB)
                            </p>
                          </div>
                          <input
                            id="files"
                            type="file"
                            multiple
                            accept=".pdf,.xlsx,.xls,.jpg,.jpeg,.png,.dwg"
                            onChange={handleFileUpload}
                            className="hidden"
                          />
                        </label>
                      </div>
                      {files && files.length > 0 && (
                        <p className="text-sm text-muted-foreground mt-2">
                          {files.length} file(s) selected
                        </p>
                      )}
                    </div>

                    <div className="flex items-center space-x-2">
                      <input
                        id="urgent"
                        type="checkbox"
                        checked={formData.urgent}
                        onChange={e => handleInputChange('urgent', e.target.checked)}
                        className="rounded border-border"
                      />
                      <Label htmlFor="urgent" className="text-sm">
                        <span data-editable="urgentLabel">{config.urgentLabel}</span>
                      </Label>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      <Send className="h-4 w-4 mr-2" />
                      <span data-editable="submitText">{config.submitText}</span>
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

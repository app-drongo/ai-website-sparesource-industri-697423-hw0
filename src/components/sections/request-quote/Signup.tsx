'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { FileText, Upload, CheckCircle, ArrowRight, Building2, Mail, Phone } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_SIGNUP = {
  title: 'Request Technical Quote',
  subtitle: 'Get OEM-equivalent spare parts with engineering support and global logistics',
  formTitle: 'Project Requirements',
  formDescription: 'Provide your specifications for accurate sourcing and cross-reference support',
  companyLabel: 'Company Name',
  companyPlaceholder: 'Your company name',
  contactLabel: 'Contact Person',
  contactPlaceholder: 'Full name',
  emailLabel: 'Email Address',
  emailPlaceholder: 'engineering@company.com',
  phoneLabel: 'Phone Number',
  phonePlaceholder: '+1 (555) 000-0000',
  countryLabel: 'Country',
  countryPlaceholder: 'Select country',
  industryLabel: 'Primary Industry',
  industryOptions: ['Cement Plant', 'Mining Operations', 'Quarry & Crushing'],
  requirementsLabel: 'Technical Requirements',
  requirementsPlaceholder:
    'Describe your spare parts requirements, OEM references, specifications, or upload technical drawings...',
  urgencyLabel: 'Project Urgency',
  urgencyOptions: ['Standard (2-3 weeks)', 'Urgent (1 week)', 'Emergency (48-72 hours)'],
  uploadLabel: 'Technical Documents',
  uploadDescription: 'Upload BOMs, drawings, photos, or specifications (PDF, Excel, Images)',
  newsletterLabel: 'Engineering Updates',
  newsletterDescription: 'Receive technical bulletins and new product notifications',
  submitText: 'Submit Quote Request',
  processingText: 'Processing Request...',
  benefits: ['Cross-reference verification', 'Engineering consultation', 'Global sourcing network'],
  successHref: '/quote-submitted',
  catalogHref: '/catalog',
} as const;

type SignupProps = Partial<typeof DEFAULT_SIGNUP>;

export default function Signup(props: SignupProps) {
  const config = { ...DEFAULT_SIGNUP, ...props };
  const navigate = useSmartNavigation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedUrgency, setSelectedUrgency] = useState('');
  const [acceptNewsletter, setAcceptNewsletter] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      navigate(config.successHref);
    }, 2000);
  };

  const handleBrowseCatalog = () => {
    navigate(config.catalogHref);
  };

  return (
    <section id="signup" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          {/* Benefits */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {config.benefits.map((benefit, idx) => (
              <Badge key={idx} variant="secondary" className="px-4 py-2">
                <CheckCircle className="w-4 h-4 mr-2 text-primary" />
                <span data-editable={`benefits[${idx}]`}>{benefit}</span>
              </Badge>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <Card className="bg-card text-card-foreground">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-primary" />
                  <span data-editable="formTitle">{config.formTitle}</span>
                </CardTitle>
                <p className="text-muted-foreground">
                  <span data-editable="formDescription">{config.formDescription}</span>
                </p>
              </CardHeader>
              <CardContent>
                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  data-form-id="694c7649d953376d241d2231"
                >
                  {/* Company & Contact Info */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="company">
                        <span data-editable="companyLabel">{config.companyLabel}</span>
                      </Label>
                      <Input
                        id="company"
                        placeholder={config.companyPlaceholder}
                        required
                        className="bg-background"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact">
                        <span data-editable="contactLabel">{config.contactLabel}</span>
                      </Label>
                      <Input
                        id="contact"
                        placeholder={config.contactPlaceholder}
                        required
                        className="bg-background"
                      />
                    </div>
                  </div>

                  {/* Email & Phone */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">
                        <span data-editable="emailLabel">{config.emailLabel}</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder={config.emailPlaceholder}
                        required
                        className="bg-background"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">
                        <span data-editable="phoneLabel">{config.phoneLabel}</span>
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder={config.phonePlaceholder}
                        className="bg-background"
                      />
                    </div>
                  </div>

                  {/* Country & Industry */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>
                        <span data-editable="countryLabel">{config.countryLabel}</span>
                      </Label>
                      <Input placeholder={config.countryPlaceholder} className="bg-background" />
                    </div>
                    <div className="space-y-2">
                      <Label>
                        <span data-editable="industryLabel">{config.industryLabel}</span>
                      </Label>
                      <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
                        <SelectTrigger className="bg-background">
                          <SelectValue placeholder="Select industry" />
                        </SelectTrigger>
                        <SelectContent>
                          {config.industryOptions.map((option, idx) => (
                            <SelectItem key={idx} value={option}>
                              <span data-editable={`industryOptions[${idx}]`}>{option}</span>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Requirements */}
                  <div className="space-y-2">
                    <Label htmlFor="requirements">
                      <span data-editable="requirementsLabel">{config.requirementsLabel}</span>
                    </Label>
                    <Textarea
                      id="requirements"
                      placeholder={config.requirementsPlaceholder}
                      rows={4}
                      className="bg-background resize-none"
                    />
                  </div>

                  {/* Urgency */}
                  <div className="space-y-2">
                    <Label>
                      <span data-editable="urgencyLabel">{config.urgencyLabel}</span>
                    </Label>
                    <Select value={selectedUrgency} onValueChange={setSelectedUrgency}>
                      <SelectTrigger className="bg-background">
                        <SelectValue placeholder="Select urgency" />
                      </SelectTrigger>
                      <SelectContent>
                        {config.urgencyOptions.map((option, idx) => (
                          <SelectItem key={idx} value={option}>
                            <span data-editable={`urgencyOptions[${idx}]`}>{option}</span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* File Upload */}
                  <div className="space-y-2">
                    <Label>
                      <span data-editable="uploadLabel">{config.uploadLabel}</span>
                    </Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center bg-muted/20 hover:bg-muted/30 transition-colors">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">
                        <span data-editable="uploadDescription">{config.uploadDescription}</span>
                      </p>
                      <Button type="button" variant="outline" size="sm" className="mt-2">
                        Choose Files
                      </Button>
                    </div>
                  </div>

                  {/* Newsletter */}
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="newsletter"
                      checked={acceptNewsletter}
                      onCheckedChange={setAcceptNewsletter}
                    />
                    <div className="space-y-1 leading-none">
                      <Label htmlFor="newsletter" className="text-sm font-medium">
                        <span data-editable="newsletterLabel">{config.newsletterLabel}</span>
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        <span data-editable="newsletterDescription">
                          {config.newsletterDescription}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span data-editable="processingText">{config.processingText}</span>
                    ) : (
                      <>
                        <span data-editable="submitText">{config.submitText}</span>
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Info */}
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Need Immediate Assistance?</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4" />
                    <span className="text-sm">quotes@company.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4" />
                    <span className="text-sm">+1 (555) 123-4567</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Browse Catalog */}
            <Card className="bg-card text-card-foreground">
              <CardContent className="p-6">
                <div className="flex items-start gap-3 mb-4">
                  <FileText className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <h3 className="font-semibold mb-2">Browse Our Catalog</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Explore our comprehensive range of engineering-grade spare parts
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleBrowseCatalog}
                  data-editable-href="catalogHref"
                  data-href={config.catalogHref}
                >
                  View Catalog
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

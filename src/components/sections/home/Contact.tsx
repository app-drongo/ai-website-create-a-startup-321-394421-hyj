'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  Users,
  Headphones,
  Zap,
  Bot,
  Workflow,
} from 'lucide-react';

export default function Contact() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  // ACTION_PLACEHOLDER_START
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Process form and redirect to success
    console.log('Streamline contact form submitted:', formData);
    router.push('/');
  };

  const handleLiveChat = () => {
    router.push('/');
  };

  const handleEmailContact = () => {
    window.location.href = 'mailto:hello@streamline.com';
  };
  // ACTION_PLACEHOLDER_END

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Get workflow automation help',
      contact: 'hello@streamline.com',
      action: 'Send Email',
      handler: handleEmailContact,
    },
    {
      icon: Phone,
      title: 'Schedule Demo',
      description: 'See Streamline in action',
      contact: 'Book a 15-min demo',
      action: 'Book Demo',
      handler: () => router.push('/'),
    },
    {
      icon: MessageSquare,
      title: 'Live Chat',
      description: 'Instant automation support',
      contact: 'Available 9 AM - 6 PM EST',
      action: 'Start Chat',
      handler: handleLiveChat,
    },
  ];

  const offices = [
    {
      city: 'San Francisco',
      address: '456 Automation Hub, Suite 200',
      timezone: 'PST (UTC-8)',
      focus: 'Product Development',
    },
    {
      city: 'Austin',
      address: '789 Workflow Center, Floor 12',
      timezone: 'CST (UTC-6)',
      focus: 'Customer Success',
    },
    {
      city: 'Remote',
      address: 'Distributed Team Worldwide',
      timezone: 'All Timezones',
      focus: '24/7 Support',
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge
            variant="outline"
            className="mb-4 px-4 py-2 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20"
          >
            <Bot className="size-3 mr-2" />
            Get Streamline Support
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Automate
            <span className="block bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Your Workflows?
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Join 25,000+ businesses already automating with Streamline. Our team is here to help you
            build powerful no-code workflows in minutes, not months.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Contact Form */}
          <Card className="border-border/50 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Send className="size-6 text-primary" />
                Start Building Today
              </CardTitle>
              <CardDescription>
                Tell us about your automation needs and we'll help you get started with Streamline's
                no-code platform.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="Sarah Johnson"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="sarah@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                    placeholder="TechFlow Solutions"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    What workflows do you want to automate? *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
                    placeholder="I want to automate customer onboarding, invoice processing, and team notifications. Currently spending 10+ hours weekly on manual tasks..."
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full text-base py-6 group bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
                >
                  Start Building Free
                  <Zap className="ml-2 size-4 transition-transform group-hover:scale-110" />
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Quick Contact Methods */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <Headphones className="size-5 text-primary" />
                Get Automation Help
              </h3>
              <div className="grid gap-4">
                {contactMethods.map((method, index) => {
                  const Icon = method.icon;
                  return (
                    <Card
                      key={index}
                      className="border-border/50 hover:border-primary/30 transition-all cursor-pointer group bg-gradient-to-r from-card to-card/80"
                      onClick={method.handler}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="size-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center group-hover:from-primary/20 group-hover:to-accent/20 transition-all">
                            <Icon className="size-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{method.title}</h4>
                            <p className="text-sm text-muted-foreground mb-2">
                              {method.description}
                            </p>
                            <p className="font-medium text-primary">{method.contact}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* Office Locations */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <MapPin className="size-5 text-primary" />
                Streamline Locations
              </h3>
              <div className="space-y-3">
                {offices.map((office, index) => (
                  <div
                    key={index}
                    className="p-4 border border-border/50 rounded-lg bg-gradient-to-r from-card to-card/50"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold">{office.city}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{office.address}</p>
                      </div>
                      <Badge variant="secondary" className="text-xs bg-primary/10 text-primary">
                        {office.timezone}
                      </Badge>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      <Workflow className="size-3 mr-1" />
                      {office.focus}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Business Hours */}
            <Card className="border-border/50 bg-gradient-to-br from-card to-card/50">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                  <Clock className="size-5 text-primary" />
                  Support Hours
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monday - Friday</span>
                    <span>9:00 AM - 6:00 PM EST</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Saturday</span>
                    <span>10:00 AM - 2:00 PM EST</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sunday</span>
                    <span className="text-muted-foreground">Community Support</span>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg border border-primary/20">
                  <p className="text-sm text-primary font-medium flex items-center gap-2">
                    <Users className="size-4" />
                    24/7 automation monitoring for Scale & Enterprise plans
                  </p>
                </div>
                <div className="mt-3 p-3 bg-gradient-to-r from-secondary/10 to-accent/10 rounded-lg border border-secondary/20">
                  <p className="text-sm text-secondary font-medium flex items-center gap-2">
                    <Bot className="size-4" />
                    AI-powered help center available anytime
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

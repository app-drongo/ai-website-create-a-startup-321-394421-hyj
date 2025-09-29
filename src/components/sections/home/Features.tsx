'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Zap,
  Blocks,
  Workflow,
  Database,
  Smartphone,
  Users,
  Timer,
  Puzzle,
  Rocket,
} from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Blocks,
      title: 'Visual Workflow Builder',
      description:
        'Drag-and-drop interface to create complex automations without writing a single line of code.',
      badge: 'No-Code',
    },
    {
      icon: Zap,
      title: 'Instant Deployment',
      description: 'Launch your workflows in seconds with one-click deployment to the cloud.',
      badge: 'Speed',
    },
    {
      icon: Workflow,
      title: 'Smart Automation',
      description: 'AI-powered suggestions help you build more efficient workflows automatically.',
      badge: 'AI-Powered',
    },
    {
      icon: Database,
      title: 'Universal Integrations',
      description:
        'Connect to 500+ apps and services including Slack, Google Workspace, and Salesforce.',
      badge: 'Integrations',
    },
    {
      icon: Smartphone,
      title: 'Mobile Workflow Management',
      description: 'Monitor and manage your automations on-the-go with our native mobile app.',
      badge: 'Mobile',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description:
        'Share workflows, assign tasks, and collaborate seamlessly with your entire team.',
      badge: 'Collaboration',
    },
    {
      icon: Timer,
      title: 'Real-Time Monitoring',
      description:
        'Track workflow performance with live dashboards and instant error notifications.',
      badge: 'Monitoring',
    },
    {
      icon: Puzzle,
      title: 'Template Library',
      description:
        'Start fast with 200+ pre-built workflow templates for common business processes.',
      badge: 'Templates',
    },
    {
      icon: Rocket,
      title: 'Enterprise Scaling',
      description: 'Handle millions of workflow executions with auto-scaling infrastructure.',
      badge: 'Enterprise',
    },
  ];

  const handleStartTrial = () => {
    window.location.href = '/signup';
  };

  const handleViewFeatures = () => {
    window.location.href = '/features';
  };

  return (
    <section className="py-24 bg-gradient-to-b from-background via-accent/10 to-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge
            variant="outline"
            className="mb-4 px-4 py-2 bg-primary/10 text-primary border-primary/20"
          >
            Platform Features
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Build Powerful Workflows
            <span className="block bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Without Code Complexity
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Streamline empowers teams to automate repetitive tasks, integrate systems, and scale
            operations using our intuitive no-code platform.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/40 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 bg-card/80 backdrop-blur-sm"
              >
                {/* Fresh gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-accent/5 to-secondary/8 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 flex items-center justify-center group-hover:from-primary/25 group-hover:to-accent/25 transition-all duration-300 shadow-sm">
                      <Icon className="size-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <Badge
                      variant="secondary"
                      className="text-xs bg-accent/20 text-accent-foreground border-accent/30"
                    >
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed text-muted-foreground">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Fresh hover effect border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-gradient-to-r group-hover:from-primary/30 group-hover:to-accent/30 transition-all duration-300" />
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA with fresh styling */}
        <div className="text-center mt-16">
          <div className="inline-flex flex-col items-center p-8 rounded-2xl bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5 border border-primary/10">
            <p className="text-muted-foreground mb-6 text-lg">
              Ready to automate your workflows in minutes?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleStartTrial}
                className="px-8 py-3 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground rounded-lg font-medium hover:from-primary/90 hover:to-primary/80 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-primary/20 transform hover:-translate-y-0.5"
              >
                Start Building Free
              </button>
              <button
                onClick={handleViewFeatures}
                className="px-8 py-3 border border-primary/20 bg-background/80 backdrop-blur-sm rounded-lg font-medium hover:bg-accent/50 hover:border-primary/30 transition-all duration-300"
              >
                Explore All Features
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

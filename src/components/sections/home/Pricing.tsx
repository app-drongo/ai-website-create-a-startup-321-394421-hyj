'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Zap, Rocket, Building2, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Pricing() {
  const router = useRouter();
  const [billingCycle, setBillingCycle] = useState('monthly');

  // ACTION_PLACEHOLDER_START
  const handleStarterPlan = () => {
    router.push('/');
  };
  const handleProfessionalPlan = () => {
    router.push('/');
  };
  const handleEnterprisePlan = () => {
    router.push('/');
  };
  const handleScheduleDemo = () => {
    router.push('/');
  };
  // ACTION_PLACEHOLDER_END

  const plans = [
    {
      name: 'Launch',
      description: 'Perfect for solo entrepreneurs and side projects',
      price: billingCycle === 'monthly' ? 'Free' : 'Free',
      period: '',
      badge: null,
      icon: <Rocket className="size-5" />,
      features: [
        '5 automation workflows',
        'Pre-built app templates',
        'Community support forum',
        '10GB cloud storage',
        'Basic workflow analytics',
        'Mobile app builder',
      ],
      cta: 'Start Building Now',
      popular: false,
      action: handleStarterPlan,
    },
    {
      name: 'Scale',
      description: 'Ideal for growing startups and small teams',
      price: billingCycle === 'monthly' ? '$49' : '$39',
      period: '/month',
      badge: 'Most Popular',
      icon: <Users className="size-5" />,
      features: [
        'Unlimited workflows',
        'Advanced app templates',
        'Priority chat support',
        '500GB cloud storage',
        'Advanced analytics dashboard',
        'Custom domain integration',
        'Team collaboration tools',
        'API & webhook access',
        'White-label options',
      ],
      cta: 'Start 14-Day Trial',
      popular: true,
      action: handleProfessionalPlan,
    },
    {
      name: 'Enterprise',
      description: 'For established companies with complex needs',
      price: 'Custom',
      period: '',
      badge: 'Talk to Sales',
      icon: <Building2 className="size-5" />,
      features: [
        'Everything in Scale plan',
        'Unlimited cloud storage',
        '24/7 dedicated support',
        'Custom integrations',
        'Enterprise-grade security',
        '99.9% uptime SLA',
        'Dedicated success manager',
        'On-premise deployment',
        'Custom training sessions',
      ],
      cta: 'Book Consultation',
      popular: false,
      action: handleEnterprisePlan,
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge
            variant="outline"
            className="mb-4 px-4 py-2 bg-accent/20 text-accent border-accent/30"
          >
            <Zap className="size-3 mr-2" />
            Pricing Plans
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Build Without Limits,
            <span className="block bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Pay As You Grow
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            From prototype to production, Streamline scales with your vision. No coding required, no
            hidden costs, no compromises.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center p-1 bg-muted/50 rounded-lg border border-muted">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-md transition-all',
                billingCycle === 'monthly'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-2',
                billingCycle === 'annual'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              Annual
              <Badge variant="secondary" className="text-xs bg-accent/20 text-accent">
                Save 20%
              </Badge>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={cn(
                'relative overflow-hidden transition-all duration-300 hover:shadow-xl group',
                plan.popular
                  ? 'border-primary/50 shadow-lg shadow-primary/10 scale-105 bg-gradient-to-br from-primary/5 via-background to-accent/5'
                  : 'border-border/50 hover:border-primary/30 bg-card'
              )}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <Badge className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-4 py-1 shadow-lg">
                    <Star className="size-3 mr-1 fill-current" />
                    {plan.badge}
                  </Badge>
                </div>
              )}

              {/* Glow Effect */}
              {plan.popular && (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-50" />
              )}

              <CardHeader className="relative text-center pb-8">
                {plan.badge && !plan.popular && (
                  <Badge
                    variant="outline"
                    className="mb-4 mx-auto w-fit bg-secondary/20 text-secondary border-secondary/30"
                  >
                    {plan.badge}
                  </Badge>
                )}

                <div className="flex items-center justify-center gap-3 mb-4">
                  <div
                    className={cn(
                      'p-2 rounded-lg',
                      plan.popular ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'
                    )}
                  >
                    {plan.icon}
                  </div>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                </div>

                <CardDescription className="text-base mb-6 text-muted-foreground">
                  {plan.description}
                </CardDescription>

                <div className="flex items-end justify-center gap-1">
                  <span className="text-4xl font-bold bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                    {plan.price}
                  </span>
                  {plan.period && <span className="text-muted-foreground mb-1">{plan.period}</span>}
                </div>
              </CardHeader>

              <CardContent className="relative space-y-6">
                {/* Features List */}
                <ul className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <div
                        className={cn(
                          'size-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5',
                          plan.popular ? 'bg-primary/20 text-primary' : 'bg-accent/20 text-accent'
                        )}
                      >
                        <Check className="size-3" />
                      </div>
                      <span className="text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  onClick={plan.action}
                  className={cn(
                    'w-full text-base py-6 transition-all duration-300 group-hover:shadow-lg',
                    plan.popular
                      ? 'bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg'
                      : 'border-primary/20 hover:bg-primary/5'
                  )}
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  {plan.popular && <Zap className="size-4 mr-2" />}
                  {plan.cta}
                </Button>

                {plan.name === 'Scale' && (
                  <p className="text-center text-sm text-muted-foreground">
                    14-day free trial • No credit card required • Cancel anytime
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="text-center mt-20 max-w-2xl mx-auto">
          <div className="bg-gradient-to-r from-muted/50 to-accent/10 rounded-2xl p-8 border border-muted">
            <h3 className="text-xl font-semibold mb-4">Ready to revolutionize your workflow?</h3>
            <p className="text-muted-foreground mb-6">
              Join thousands of entrepreneurs who've already built their dream applications without
              writing a single line of code. Let's explore what's possible together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleScheduleDemo}
                variant="outline"
                size="lg"
                className="bg-background hover:bg-accent/10 border-accent/30"
              >
                Schedule Live Demo
              </Button>
              <Button
                onClick={handleStarterPlan}
                size="lg"
                className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
              >
                Start Building Free
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

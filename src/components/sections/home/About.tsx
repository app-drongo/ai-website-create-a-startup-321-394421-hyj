'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Target,
  Users,
  Award,
  Globe,
  ArrowRight,
  Quote,
  Star,
  TrendingUp,
  Heart,
  Lightbulb,
} from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Target,
      title: 'Democratize Automation',
      description:
        "We're committed to making powerful workflow automation accessible to every business, regardless of technical expertise or budget.",
    },
    {
      icon: Lightbulb,
      title: 'No-Code Innovation',
      description:
        'We constantly push the boundaries of visual development, bringing enterprise-grade automation to your fingertips without coding.',
    },
    {
      icon: Heart,
      title: 'Customer Success First',
      description:
        "Your workflow optimization is our obsession. We build every automation feature with our users' productivity goals at the center.",
    },
    {
      icon: Globe,
      title: 'Global Process Impact',
      description:
        "From solo entrepreneurs to Fortune 500 companies, we're helping 25,000+ businesses worldwide streamline their operations.",
    },
  ];

  const stats = [
    { value: '2020', label: 'Founded', icon: Award },
    { value: '25K+', label: 'Automated Businesses', icon: Users },
    { value: '99.9%', label: 'Platform Uptime', icon: TrendingUp },
    { value: '40+', label: 'Countries Served', icon: Globe },
  ];

  const team = [
    {
      name: 'Alex Rivera',
      role: 'CEO & Co-Founder',
      image: 'AR',
      bio: 'Former VP of Operations at ProcessCorp. 12+ years optimizing business workflows at scale.',
    },
    {
      name: 'Sam Chen',
      role: 'CTO & Co-Founder',
      image: 'SC',
      bio: 'Ex-Microsoft engineer. Expert in visual programming languages and automation platforms.',
    },
    {
      name: 'Maya Patel',
      role: 'Head of Product',
      image: 'MP',
      bio: 'Award-winning UX designer specializing in no-code interfaces and workflow visualization.',
    },
    {
      name: 'Jordan Kim',
      role: 'VP of Customer Success',
      image: 'JK',
      bio: 'Former Zapier team lead. Passionate about helping businesses achieve automation success.',
    },
  ];

  const handleReadStory = () => {
    window.location.href = '/';
  };

  const handleViewTeam = () => {
    window.location.href = '/';
  };

  return (
    <section className="py-24 bg-gradient-to-b from-background via-primary/5 to-accent/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/30">
            About Streamline
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Revolutionizing Business
            <span className="block bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Process Automation
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We're a passionate team of automation experts, no-code pioneers, and workflow innovators
            on a mission to eliminate manual busywork and unlock human potential through intelligent
            process automation.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Our Automation Journey</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded in 2020 by a team of frustrated business operators, we set out to solve a
                critical problem: why were teams still drowning in repetitive manual tasks when
                automation technology existed?
              </p>
              <p>
                After years of watching brilliant people waste hours on data entry, approval
                routing, and status updates, we knew there had to be a visual, no-code way to
                automate these workflows. So we built Streamline.
              </p>
              <p>
                Today, we're proud to power 25,000+ automated businesses worldwide, helping them
                reclaim millions of hours and focus on what truly matters: growth, innovation, and
                customer success.
              </p>
            </div>
            <Button
              onClick={handleReadStory}
              className="group bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
            >
              Explore Our Impact Story
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <div className="relative">
            <Card className="border-primary/20 overflow-hidden bg-gradient-to-br from-card to-primary/5">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="size-16 mx-auto rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                      <Quote className="size-8 text-primary-foreground" />
                    </div>
                    <blockquote className="text-lg font-medium max-w-sm">
                      "Every business deserves the power of automation, not just those with
                      dedicated IT teams."
                    </blockquote>
                    <cite className="text-sm text-muted-foreground">- Alex Rivera, CEO</cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={index}
                className="text-center border-primary/20 hover:border-accent/40 transition-all duration-300 bg-gradient-to-br from-card to-primary/5"
              >
                <CardContent className="p-6">
                  <div className="size-12 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 flex items-center justify-center">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Automation Values</h3>
            <p className="text-muted-foreground">
              The core principles that drive our no-code platform development and customer success
              philosophy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card
                  key={index}
                  className="border-primary/20 hover:border-accent/30 transition-all duration-300 group bg-gradient-to-br from-card to-primary/5"
                >
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-xl bg-gradient-to-r from-primary/20 to-accent/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition-all">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3">{value.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Team */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Meet the Streamline Team</h3>
            <p className="text-muted-foreground">
              The automation experts and no-code visionaries building the future of business process
              optimization.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {team.map((member, index) => (
              <Card
                key={index}
                className="border-primary/20 hover:border-accent/30 transition-all duration-300 group bg-gradient-to-br from-card to-primary/5"
              >
                <CardContent className="p-6 text-center">
                  <div className="size-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary via-accent to-secondary flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {member.image}
                  </div>
                  <h4 className="font-semibold mb-1">{member.name}</h4>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Button
              onClick={handleViewTeam}
              variant="outline"
              className="group border-primary/30 hover:border-accent/50"
            >
              View Complete Team
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-20">
          <Card className="border-primary/30 bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-5 text-accent fill-current" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl font-medium mb-6 max-w-3xl mx-auto">
                "Streamline transformed our entire operations workflow. What used to take our team
                20 hours per week now runs automatically in the background. It's like having a
                digital operations manager that never sleeps."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-secondary-foreground font-bold">
                  MR
                </div>
                <div className="text-left">
                  <div className="font-semibold">Maria Rodriguez</div>
                  <div className="text-sm text-muted-foreground">
                    Operations Director, GrowthTech Solutions
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

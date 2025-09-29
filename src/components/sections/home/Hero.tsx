'use client';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play, Star, Users, Zap } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Hero() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ACTION_PLACEHOLDER_START
  const handlePrimaryAction = () => {
    router.push('/'); // Start free trial for no-code platform
  };

  const handleSecondaryAction = () => {
    setIsModalOpen(true); // Open product demo video
  };

  const handleBadgeAction = () => {
    router.push('/'); // View latest AI automation features
  };
  // ACTION_PLACEHOLDER_END

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-muted/10 to-accent/5">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-20 left-20 size-72 bg-primary/15 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 size-96 bg-accent/15 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-32 lg:pb-28">
          {/* Badge */}
          <div className="flex justify-center mb-8">
            <button
              onClick={handleBadgeAction}
              className="inline-flex items-center px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary hover:bg-primary/20 transition-colors cursor-pointer"
              data-action-type="badge-link"
            >
              <Zap className="size-4 mr-2" />
              New: AI-Powered Workflow Automation
              <ArrowRight className="ml-2 size-4" />
            </button>
          </div>

          {/* Main Content */}
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
              Build Powerful Apps
              <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Without Code
              </span>
              In Minutes
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
              Streamline empowers teams to create custom workflows, automate processes, and build
              professional applications using our intuitive drag-and-drop interface.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button
                size="lg"
                className="group text-base px-8 bg-primary hover:bg-primary/90"
                onClick={handlePrimaryAction}
                data-action-type="primary-cta"
              >
                Start Building Free
                <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="group text-base px-8 border-primary/30 text-primary hover:bg-primary/10"
                onClick={handleSecondaryAction}
                data-action-type="secondary-cta"
              >
                <Play className="mr-2 size-5 transition-transform group-hover:scale-110" />
                Watch Platform Demo
              </Button>
            </div>

            {/* Social Proof */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="size-8 rounded-full bg-gradient-to-br from-primary to-primary/70 border-2 border-background" />
                  <div className="size-8 rounded-full bg-gradient-to-br from-accent to-accent/70 border-2 border-background" />
                  <div className="size-8 rounded-full bg-gradient-to-br from-secondary to-secondary/70 border-2 border-background" />
                </div>
                <span className="ml-2">
                  <Users className="inline size-4 mr-1" />
                  25,000+ businesses automated
                </span>
              </div>

              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-4 fill-primary text-primary" />
                ))}
                <span className="ml-2">4.8/5 from 2,000+ reviews</span>
              </div>
            </div>
          </div>

          {/* Hero Image/Mockup */}
          <div className="mt-16 relative">
            <div className="relative mx-auto max-w-4xl">
              <div className="rounded-2xl border border-primary/20 bg-card p-2 shadow-2xl">
                <div className="rounded-xl bg-gradient-to-br from-muted/30 to-accent/10 aspect-video flex items-center justify-center relative overflow-hidden">
                  {/* Mock Interface Elements */}
                  <div className="absolute inset-4 grid grid-cols-3 gap-4">
                    <div className="bg-primary/20 rounded-lg p-3">
                      <div className="h-2 bg-primary/40 rounded mb-2"></div>
                      <div className="h-1 bg-primary/30 rounded mb-1"></div>
                      <div className="h-1 bg-primary/30 rounded w-2/3"></div>
                    </div>
                    <div className="bg-accent/20 rounded-lg p-3">
                      <div className="h-2 bg-accent/40 rounded mb-2"></div>
                      <div className="h-1 bg-accent/30 rounded mb-1"></div>
                      <div className="h-1 bg-accent/30 rounded w-3/4"></div>
                    </div>
                    <div className="bg-secondary/20 rounded-lg p-3">
                      <div className="h-2 bg-secondary/40 rounded mb-2"></div>
                      <div className="h-1 bg-secondary/30 rounded mb-1"></div>
                      <div className="h-1 bg-secondary/30 rounded w-1/2"></div>
                    </div>
                  </div>

                  <div className="text-center z-10">
                    <div className="size-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center backdrop-blur-sm">
                      <Play className="size-8 text-primary ml-1" />
                    </div>
                    <p className="text-muted-foreground font-medium">See Streamline in Action</p>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 size-8 bg-primary rounded-full animate-pulse shadow-lg" />
              <div className="absolute -bottom-4 -right-4 size-6 bg-accent rounded-full animate-pulse delay-1000 shadow-lg" />
              <div className="absolute top-1/2 -right-8 size-4 bg-secondary rounded-full animate-pulse delay-500 shadow-lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

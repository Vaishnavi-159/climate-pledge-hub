import { Button } from '@/components/ui/button';
import { Leaf, ChevronDown } from 'lucide-react';

const Hero = () => {
  const scrollToPledge = () => {
    document.getElementById('pledge-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-hero">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary-foreground/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      {/* Floating leaves decoration */}
      <div className="absolute top-32 right-20 text-primary-foreground/20 animate-float" style={{ animationDelay: '1s' }}>
        <Leaf className="w-16 h-16" />
      </div>
      <div className="absolute bottom-40 left-20 text-primary-foreground/15 animate-float" style={{ animationDelay: '3s' }}>
        <Leaf className="w-12 h-12 rotate-45" />
      </div>

      <div className="container relative z-10 px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 mb-8 animate-fade-in-up">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <span className="text-primary-foreground/90 text-sm font-medium">Join the Movement for a Greener Tomorrow</span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-primary-foreground mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Take Your
            <span className="block mt-2 text-accent drop-shadow-lg">Climate Action Pledge</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-primary-foreground/85 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Every action counts. Join thousands of individuals committed to protecting our planet. 
            Together, we can create a sustainable future for generations to come.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Button variant="hero" size="xl" onClick={scrollToPledge}>
              <Leaf className="w-5 h-5" />
              Take the Pledge Now
            </Button>
            <Button variant="hero-outline" size="xl" onClick={() => document.getElementById('why-action')?.scrollIntoView({ behavior: 'smooth' })}>
              Learn More
            </Button>
          </div>

          {/* Stats preview */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary-foreground">1M+</div>
              <div className="text-sm text-primary-foreground/70">Target Pledges</div>
            </div>
            <div className="text-center border-x border-primary-foreground/20">
              <div className="text-2xl md:text-3xl font-bold text-accent">100+</div>
              <div className="text-sm text-primary-foreground/70">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary-foreground">8</div>
              <div className="text-sm text-primary-foreground/70">Action Themes</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-primary-foreground/50" />
      </div>
    </section>
  );
};

export default Hero;
